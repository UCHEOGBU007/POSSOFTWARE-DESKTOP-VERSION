import {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { db } from "../db/database";
import { supabase, getSupabaseConfigStatus } from "../lib/supabase";
import type {
  Merchant,
  Outlet,
  Staff,
  BillingCycle,
  PlanCode,
} from "../types";
import {
  syncPendingData,
  syncPendingDataForOutlet,
  syncRecord,
} from "../lib/sync";
import { generateId } from "@/utils/helpers";

interface MerchantSession {
  merchant: Merchant;
}

interface OutletSession {
  outlet: Outlet;
  staff: Staff | null;
}

interface AdminSession {
  email: string;
  password?: string;
}

interface AuthContextType {
  merchantSession: MerchantSession | null;
  outletSession: OutletSession | null;
  adminSession: AdminSession | null;
  loginMerchant: (email: string, password: string) => Promise<void>;
  loginAdmin: (email: string, password: string) => Promise<void>;
  logoutAdmin: () => void;
  logoutMerchant: () => void;
  loginStaff: (email: string, pinInput: string) => Promise<OutletSession>;
  logoutOutlet: () => void;
  registerMerchant: (data: RegisterMerchantData) => Promise<void>;
  createStaff: (
    outletId: string,
    name: string,
    email: string,
    phone: string,
    role: Staff["role"],
    pin: string,
  ) => Promise<Staff>;
  updateMerchant: (data: Partial<Merchant>) => Promise<void>;
  refreshMerchantSubscription: () => Promise<void>;
  isLoading: boolean;
}

interface RegisterMerchantData {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  password: string;
  tier: Merchant["tier"];
  billingCycle?: BillingCycle;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MERCHANT_SESSION_KEY = "pos_merchant_session";
const OUTLET_SESSION_KEY = "pos_outlet_session";
const OFFLINE_STAFF_LEASE_PREFIX = "pos_offline_staff_lease_";
const OFFLINE_STAFF_LEASE_MS = 48 * 60 * 60 * 1000;
const MERCHANT_SELECT_COLUMNS =
  "id, business_name, owner_name, email, phone, tier, subscription_status, subscription_expiry, approval_status, requested_tier, billing_cycle, approved_at, deletion_scheduled_at, suspended_at, suspension_reason, address, logo, currency, tax_rate, created_at, updated_at";
const STAFF_SELECT_COLUMNS =
  "id, outlet_id, name, email, phone, role, is_active, created_at, updated_at";

const { isConfigured } = getSupabaseConfigStatus();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [merchantSession, setMerchantSession] =
    useState<MerchantSession | null>(null);
  const [outletSession, setOutletSession] = useState<OutletSession | null>(
    null,
  );
  const [adminSession, setAdminSession] = useState<AdminSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const restoreSessions = async () => {
      try {
        // 1. Try restoring Outlet Session (Terminal Cashier Login) from storage
        const oRaw = sessionStorage.getItem(OUTLET_SESSION_KEY);

        // A browser storage value is not an authentication credential. Never
        // restore an outlet session from it while Supabase is configured.
        if (oRaw && !isConfigured) {
          const { outletId, staffId } = JSON.parse(oRaw);
          const outlet = await db.outlets.get(outletId);
          const staff = staffId
            ? ((await db.staff.get(staffId)) ?? null)
            : null;

          if (outlet && outlet.isActive) {
            if (!outlet.currency && outlet.merchantId) {
              const merchant = await db.merchants.get(outlet.merchantId);
              if (merchant) outlet.currency = merchant.currency;
            }
            setOutletSession({ outlet, staff });
          }
        }

        // 2. Try Supabase session for Merchant Auth
        if (isConfigured) {
          const {
            data: { session },
          } = await supabase.auth.getSession();

          if (session?.user) {
            const uid = session.user.id;
            const { data: admin } = await supabase
              .from("platform_admins")
              .select("id, email")
              .eq("id", uid)
              .maybeSingle();
            if (admin) {
              setAdminSession({ email: admin.email });
              setIsLoading(false);
              return;
            }
            const { data: cloudStaff } = await supabase
              .from("staff")
              .select(STAFF_SELECT_COLUMNS)
              .eq("id", uid)
              .eq("is_active", true)
              .maybeSingle();
            if (cloudStaff) {
              const staff = mapSupabaseStaff(cloudStaff);
              const { data: cloudOutlet } = await supabase
                .from("outlets")
                .select("id, merchant_id, name, address, phone, outlet_code, logo, currency, tax_rate, is_active, tax_enabled, receipt_footer, created_at, updated_at")
                .eq("id", staff.outletId)
                .eq("is_active", true)
                .maybeSingle();
              if (cloudOutlet) {
                const outlet = mapSupabaseOutlet(cloudOutlet);
                await db.transaction("rw", db.staff, db.outlets, async () => {
                  await db.staff.put(staff);
                  await db.outlets.put(outlet);
                });
                await hydrateOutletData(outlet.id);
                setOutletSession({ outlet, staff });
                setIsLoading(false);
                localStorage.setItem(
                  `${OFFLINE_STAFF_LEASE_PREFIX}${staff.id}`,
                  new Date().toISOString(),
                );
                await syncPendingDataForOutlet(outlet.id);
                return;
              }
            }

            // An already-authenticated terminal may resume its cached outlet
            // for up to 48 hours without connectivity. The cached staff ID
            // must match the persisted Supabase session subject; no stored
            // password or PIN is used as an offline credential.
            if (!navigator.onLine) {
              const cachedStaff = await db.staff.get(uid);
              const leaseRaw = localStorage.getItem(
                `${OFFLINE_STAFF_LEASE_PREFIX}${uid}`,
              );
              const leaseAt = leaseRaw ? Date.parse(leaseRaw) : Number.NaN;
              const cachedOutlet = cachedStaff
                ? await db.outlets.get(cachedStaff.outletId)
                : null;
              if (
                cachedStaff?.isActive &&
                cachedOutlet?.isActive &&
                Number.isFinite(leaseAt) &&
                Date.now() - leaseAt >= 0 &&
                Date.now() - leaseAt <= OFFLINE_STAFF_LEASE_MS
              ) {
                setOutletSession({ outlet: cachedOutlet, staff: cachedStaff });
                setIsLoading(false);
                await syncPendingDataForOutlet(cachedOutlet.id);
                return;
              }
            }
            let merchant = await db.merchants.where("id").equals(uid).first();
            if (!merchant) {
              const { data: cloudMerchant } = await supabase
                .from("merchants")
                .select(MERCHANT_SELECT_COLUMNS)
                .eq("id", uid)
                .maybeSingle();
              if (cloudMerchant) {
                merchant = mapSupabaseMerchant(cloudMerchant);
                await db.merchants.put(merchant);
              }
            }

            if (merchant) {
              try {
                assertMerchantAccess(merchant);
                merchant = await loadEffectiveSubscription(merchant);
              } catch {
                await supabase.auth.signOut().catch(() => {});
                await db.clearCachedData();
                return;
              }
              setMerchantSession({ merchant });
              sessionStorage.setItem(
                MERCHANT_SESSION_KEY,
                JSON.stringify({ merchantId: merchant.id }),
              );
              setIsLoading(false);
              await syncPendingData();
              return;
            }
          }
        }

        // 3. Fallback: Restore Merchant session from sessionStorage
        const mRaw = sessionStorage.getItem(MERCHANT_SESSION_KEY);
        if (mRaw && !isConfigured) {
          const { merchantId } = JSON.parse(mRaw);
          const merchant = await db.merchants.get(merchantId);
          if (merchant) {
            setMerchantSession({ merchant });
          }
        }
      } catch (err) {
        console.warn("Error restoring auth sessions:", err);
      } finally {
        await syncPendingData();
        setIsLoading(false);
      }
    };

    restoreSessions();
  }, []);

  useEffect(() => {
    const activeOutlet = outletSession?.outlet;
    if (!isConfigured || !activeOutlet) return;
    const outletId = activeOutlet.id;

    let active = true;
    let requestInFlight = false;
    let lastCurrency = activeOutlet.currency;
    let lastTaxRate = activeOutlet.taxRate;
    let hasLoggedError = false;

    const refreshOutletSettings = async () => {
      if (!active || requestInFlight || !navigator.onLine) return;
      requestInFlight = true;
      try {
        const { data, error } = await supabase
          .from("outlets")
          .select("currency, tax_rate, updated_at")
          .eq("id", outletId)
          .maybeSingle();
        if (error) throw error;
        if (!data || !active) return;
        hasLoggedError = false;

        const currency = data.currency ?? "IDR";
        const taxRate = Number(data.tax_rate ?? 7.5);
        if (lastCurrency === currency && lastTaxRate === taxRate) return;

        lastCurrency = currency;
        lastTaxRate = taxRate;
        setOutletSession((current) =>
          current?.outlet.id === outletId
            ? {
                ...current,
                outlet: {
                  ...current.outlet,
                  currency,
                  taxRate,
                  updatedAt: data.updated_at ?? current.outlet.updatedAt,
                },
              }
            : current,
        );
        void db.outlets
          .update(outletId, {
            currency,
            taxRate,
            updatedAt: data.updated_at ?? new Date().toISOString(),
            syncStatus: "synced",
          })
          .catch((cacheError) =>
            console.error("Unable to refresh cached outlet settings:", cacheError),
          );
      } catch (error) {
        if (!hasLoggedError) {
          console.error("Unable to refresh outlet currency and tax settings:", error);
          hasLoggedError = true;
        }
      } finally {
        requestInFlight = false;
      }
    };

    void refreshOutletSettings();
    const timer = window.setInterval(refreshOutletSettings, 15_000);
    window.addEventListener("focus", refreshOutletSettings);
    window.addEventListener("online", refreshOutletSettings);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshOutletSettings);
      window.removeEventListener("online", refreshOutletSettings);
    };
  }, [outletSession?.outlet.id]);

  // ============================================================
  // MERCHANT AUTH
  // ============================================================

  const loginMerchant = async (email: string, password: string) => {
    const normalizedEmail = email.toLowerCase();

    if (!isConfigured) {
      const merchant = await db.merchants
        .where("email")
        .equals(normalizedEmail)
        .first();
      if (!merchant) throw new Error("No account found with this email.");
      setMerchantSession({ merchant });
      sessionStorage.setItem(
        MERCHANT_SESSION_KEY,
        JSON.stringify({ merchantId: merchant.id }),
      );
      return;
    }

    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });

    if (authError || !authData.user) {
      throw new Error(authError?.message || "Invalid email or password.");
    }

    let merchant: Merchant | undefined;
    if (isConfigured) {
      const { data: cloudMerchant } = await supabase
        .from("merchants")
        .select(MERCHANT_SELECT_COLUMNS)
        .eq("id", authData.user.id)
        .maybeSingle();

      if (cloudMerchant) {
        merchant = mapSupabaseMerchant(cloudMerchant);
        await db.merchants.put(merchant);
      }
    }

    if (!merchant) {
      merchant = await db.merchants.get(authData.user.id);
    }

    if (!merchant) throw new Error("Account not found. Please register first.");

    try {
      assertMerchantAccess(merchant);
      merchant = await loadEffectiveSubscription(merchant);
    } catch (error) {
      await supabase.auth.signOut().catch(() => {});
      throw error;
    }

    setMerchantSession({ merchant });
    sessionStorage.setItem(
      MERCHANT_SESSION_KEY,
      JSON.stringify({ merchantId: merchant.id }),
    );
  };

  // const loginAdmin = async (email: string, password: string) => {
  //   if (!isConfigured)
  //     throw new Error("Supabase must be configured for administrator login.");
  //   const { data, error } = await supabase.auth.signInWithPassword({
  //     email: email.trim().toLowerCase(),
  //     password,
  //   });
  //   if (error || !data.user)
  //     throw new Error("Invalid administrator credentials.");
  //   const { data: admin, error: adminError } = await supabase
  //     .from("platform_admins")
  //     .select("id, email")
  //     .eq("id", data.user.id)
  //     .maybeSingle();
  //   if (adminError || !admin) {
  //     await supabase.auth.signOut().catch(() => {});
  //     throw new Error("This account is not authorised for the admin portal.");
  //   }
  //   setAdminSession({ email: admin.email });
  // };

  const loginAdmin = async (email: string, password: string) => {
    if (!isConfigured) {
      throw new Error("Supabase must be configured for administrator login.");
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error || !data.user || !data.session?.access_token) {
      throw new Error(error?.message || "Invalid administrator credentials.");
    }

    const { data: admin, error: adminError } = await supabase
      .from("platform_admins")
      .select("id, email")
      .eq("id", data.user.id)
      .maybeSingle();

    if (adminError || !admin) {
      await supabase.auth.signOut().catch(() => {});
      throw new Error("This account is not authorised for the admin portal.");
    }

    setAdminSession({ email: admin.email });
  };

  const logoutAdmin = async () => {
    await supabase.auth.signOut().catch(() => {});
    setAdminSession(null);
    await db.clearCachedData();
  };

  const logoutMerchant = async () => {
    if (isConfigured) {
      await supabase.auth.signOut().catch(() => {});
    }
    setMerchantSession(null);
    sessionStorage.removeItem(MERCHANT_SESSION_KEY);
    await db.clearCachedData();
  };

  const registerMerchant = async (data: RegisterMerchantData) => {
    const normalizedEmail = data.email.toLowerCase();

    const existing = await db.merchants
      .where("email")
      .equals(normalizedEmail)
      .count();
    if (existing > 0)
      throw new Error("An account with this email already exists.");

    if (isConfigured) {
      const { error: authError } = await supabase.auth.signUp({
        email: normalizedEmail,
        password: data.password,
        options: {
          data: {
            business_name: data.businessName.trim(),
            owner_name: data.ownerName.trim(),
            phone: data.phone.trim(),
            tier: data.tier,
            billing_cycle: data.billingCycle ?? "monthly",
          },
        },
      });
      if (authError)
        throw new Error(authError.message || "Unable to create your account.");
      await supabase.auth.signOut().catch(() => {});
      await db.clearCachedData();
      return;
    }

    const now = new Date().toISOString();
    const expiry = new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000,
    ).toISOString();
    const merchantId = generateId();

    const merchant: Merchant = {
      id: merchantId,
      businessName: data.businessName,
      ownerName: data.ownerName,
      email: normalizedEmail,
      phone: data.phone,
      passwordHash: "",
      tier: data.tier,
      subscriptionStatus: "trial",
      subscriptionExpiry: expiry,
      approvalStatus: "pending",
      requestedTier: data.tier,
      billingCycle: data.billingCycle,
      currency: "IDR",
      taxRate: 7.5,
      createdAt: now,
      updatedAt: now,
      syncStatus: "pending",
    };

    await db.merchants.put(merchant);
    // In Supabase mode the auth.users trigger creates the tenant record. Do
    // not race it with a browser upsert, especially when email confirmation
    // means signUp returns no session yet.
    if (!isConfigured) await syncRecord("merchants", merchant);

    return;
  };

  const updateMerchant = async (data: Partial<Merchant>) => {
    if (!merchantSession) return;
    const updated: Merchant = {
      ...merchantSession.merchant,
      ...data,
      updatedAt: new Date().toISOString(),
      syncStatus: isConfigured ? "synced" : "pending",
    };

    if (isConfigured) {
      const { error } = await supabase.rpc("save_merchant_settings", {
        p_business_name: updated.businessName.trim(),
        p_owner_name: updated.ownerName.trim(),
        p_email: updated.email.trim().toLowerCase(),
        p_phone: updated.phone.trim(),
        p_address: updated.address ?? null,
        p_currency: updated.currency,
        p_tax_rate: updated.taxRate,
      });
      if (error) {
        throw new Error(`Unable to save merchant settings: ${error.message}`);
      }
    }

    if (typeof data.taxRate === "number" || typeof data.currency === "string") {
      const outlets = await db.outlets
        .where("merchantId")
        .equals(updated.id)
        .toArray();
      await Promise.all(
        outlets.map((outlet) =>
          db.outlets.update(outlet.id, {
            ...(typeof data.taxRate === "number"
              ? { taxRate: data.taxRate }
              : {}),
            ...(typeof data.currency === "string"
              ? { currency: data.currency }
              : {}),
            updatedAt: updated.updatedAt,
            syncStatus: isConfigured ? "synced" : "pending",
          }),
        ),
      );
    }

    await db.merchants.put(updated);
    setMerchantSession({ merchant: updated });
    sessionStorage.setItem(
      MERCHANT_SESSION_KEY,
      JSON.stringify({ merchantId: updated.id }),
    );
  };

  const refreshMerchantSubscription = useCallback(async () => {
    if (!merchantSession || !isConfigured) return;
    const merchant = await loadEffectiveSubscription(merchantSession.merchant);
    await db.merchants.put(merchant);
    setMerchantSession({ merchant });
  }, [merchantSession]);

  // ============================================================
  // STAFF AUTH (PIN-based Terminal Login)
  // ============================================================

  const createStaff = async (
    outletId: string,
    name: string,
    email: string,
    phone: string,
    role: Staff["role"],
    pin: string,
  ): Promise<Staff> => {
    const normalizedEmail = email.toLowerCase();
    const now = new Date().toISOString();
    let staffId = generateId();

    if (isConfigured) {
      if (pin.length < 12) {
        throw new Error("Staff password must be at least 12 characters.");
      }
      const { data, error } = await supabase.functions.invoke(
        "provision-staff",
        {
          body: {
            outletId,
            name,
            email: normalizedEmail,
            phone,
            role,
            initialPassword: pin,
          },
        },
      );
      if (error || !data?.id) {
        const message = error?.message || "Failed to create staff account.";
        if (/failed to send a request|fetch/i.test(message)) {
          throw new Error(
            "Staff provisioning is unavailable. Deploy the 'provision-staff' Supabase Edge Function, then try again.",
          );
        }
        throw new Error(message);
      }
      staffId = data.id;
    }

    const staff: Staff = {
      id: staffId,
      outletId,
      name,
      email: normalizedEmail,
      phone,
      role,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      syncStatus: "pending",
    };

    await db.staff.add(staff);
    // The Edge Function has already created the cloud profile atomically.
    if (!isConfigured) await syncRecord("staff", staff);
    return staff;
  };

  const loginStaff = async (
    email: string,
    pinInput: string,
  ): Promise<OutletSession> => {
    const normalizedEmail = email.toLowerCase();

    let authUserId: string | null = null;

    if (isConfigured) {
      // Try regular Supabase auth first
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password: pinInput,
        });

      if (!authError && authData.user) authUserId = authData.user.id;
      else throw new Error("Invalid email or password.");
    }

    let staff = await db.staff.where("email").equals(normalizedEmail).first();

    if (isConfigured) {
      // Prefer fetching staff by authenticated user id, fallback to email
      let cloudStaff: any = null;

      if (authUserId) {
        const { data } = await supabase
          .from("staff")
          .select(STAFF_SELECT_COLUMNS)
          .eq("id", authUserId)
          .maybeSingle();
        cloudStaff = data;
      }
      if (!cloudStaff) {
        const { data } = await supabase
          .from("staff")
          .select(STAFF_SELECT_COLUMNS)
          .eq("email", normalizedEmail)
          .maybeSingle();
        cloudStaff = data;
      }

      if (cloudStaff) {
        staff = mapSupabaseStaff(cloudStaff);
        await db.staff.put(staff);
      }
    }

    if (!staff) {
      throw new Error("Staff profile not found.");
    }

    if (!staff.isActive) {
      throw new Error("This staff profile has been deactivated.");
    }

    if (!isConfigured)
      throw new Error("Supabase must be configured for staff login.");

    // The authenticated staff assignment is the only trusted outlet binding.
    const boundOutletId = staff.outletId;

    let outlet = await db.outlets.get(boundOutletId);

    if (!outlet && isConfigured) {
      const { data: cloudOutlet } = await supabase
        .from("outlets")
        .select("id, merchant_id, name, address, phone, outlet_code, logo, currency, tax_rate, is_active, tax_enabled, receipt_footer, created_at, updated_at")
        .eq("id", boundOutletId)
        .maybeSingle();

      if (cloudOutlet) {
        outlet = {
          id: cloudOutlet.id,
          merchantId: cloudOutlet.merchant_id,
          outletCode: cloudOutlet.outlet_code,
          name: cloudOutlet.name,
          address: cloudOutlet.address,
          phone: cloudOutlet.phone ?? "",
          logo: cloudOutlet.logo ?? undefined,
          pin: "",
          currency: cloudOutlet.currency || undefined,
          taxRate: Number(cloudOutlet.tax_rate ?? 7.5),
          isActive: cloudOutlet.is_active ?? true,
          taxEnabled: cloudOutlet.tax_enabled ?? true,
          receiptFooter: cloudOutlet.receipt_footer ?? "",
          createdAt: cloudOutlet.created_at,
          updatedAt: cloudOutlet.updated_at,
          syncStatus: "synced",
        } as Outlet;
        await db.outlets.put(outlet);
      }
    }

    if (!outlet || !outlet.isActive) {
      throw new Error("Assigned outlet is not active or missing.");
    }

    await hydrateOutletData(outlet.id);

    if (isConfigured) {
      const { data: cloudOutlet } = await supabase
        .from("outlets")
        .select("currency, tax_rate, logo")
        .eq("id", outlet.id)
        .maybeSingle();
      if (cloudOutlet) {
        outlet.currency = cloudOutlet.currency ?? undefined;
        outlet.taxRate = Number(cloudOutlet.tax_rate ?? 7.5);
        outlet.logo = cloudOutlet.logo ?? undefined;
        await db.outlets.put(outlet);
      }
    }

    if (!outlet.currency && outlet.merchantId) {
      const merchant = await db.merchants.get(outlet.merchantId);
      if (merchant) outlet.currency = merchant.currency;
      if (merchant) outlet.taxRate = merchant.taxRate;
    }

    const session: OutletSession = { outlet, staff };
    const sessionPayload = JSON.stringify({
      outletId: outlet.id,
      staffId: staff.id,
    });

    sessionStorage.setItem(OUTLET_SESSION_KEY, sessionPayload);
    localStorage.setItem(
      `${OFFLINE_STAFF_LEASE_PREFIX}${staff.id}`,
      new Date().toISOString(),
    );
    setOutletSession(session);
    void syncPendingDataForOutlet(outlet.id);

    return session;
  };

  const logoutOutlet = async () => {
    const staffId = outletSession?.staff?.id;
    if (isConfigured) {
      await supabase.auth.signOut().catch(() => {});
    }
    setOutletSession(null);
    sessionStorage.removeItem(OUTLET_SESSION_KEY);
    if (staffId)
      localStorage.removeItem(`${OFFLINE_STAFF_LEASE_PREFIX}${staffId}`);
    await db.clearCachedData();
  };

  return (
    <AuthContext.Provider
      value={{
        merchantSession,
        outletSession,
        adminSession,
        loginMerchant,
        loginAdmin,
        logoutAdmin,
        logoutMerchant,
        loginStaff,
        logoutOutlet,
        registerMerchant,
        createStaff,
        updateMerchant,
        refreshMerchantSubscription,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

// ============================================================
// Supabase row → our type mappers
// ============================================================

function mapSupabaseMerchant(row: Record<string, any>): Merchant {
  return {
    id: row.id,
    businessName: row.business_name,
    ownerName: row.owner_name,
    email: row.email,
    phone: row.phone,
    // Authentication secrets are never copied into Dexie.
    passwordHash: "",
    tier: row.tier,
    subscriptionStatus: row.subscription_status,
    subscriptionExpiry: row.subscription_expiry,
    approvalStatus: row.approval_status ?? "pending",
    requestedTier: row.requested_tier ?? undefined,
    billingCycle: row.billing_cycle ?? undefined,
    approvedAt: row.approved_at ?? undefined,
    deletionScheduledAt: row.deletion_scheduled_at ?? undefined,
    suspendedAt: row.suspended_at ?? undefined,
    suspensionReason: row.suspension_reason ?? undefined,
    address: row.address,
    logo: row.logo ?? undefined,
    currency: row.currency ?? "IDR",
    taxRate: row.tax_rate ?? 7.5,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    syncStatus: "synced",
  };
}

function assertMerchantAccess(merchant: Merchant) {
  if (merchant.approvalStatus !== "approved") {
    throw new Error(
      "Your merchant account is awaiting administrator approval.",
    );
  }
}

async function loadEffectiveSubscription(merchant: Merchant): Promise<Merchant> {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("plan_code, billing_cycle, status, expires_at")
    .eq("tenant_id", merchant.id)
    .in("status", ["active", "trial"])
    .lte("starts_at", new Date().toISOString())
    .gt("expires_at", new Date().toISOString())
    .order("starts_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    return { ...merchant, subscriptionStatus: "expired" };
  }

  return {
    ...merchant,
    tier: data.plan_code as PlanCode,
    billingCycle: data.billing_cycle as BillingCycle,
    subscriptionStatus: data.status as Merchant["subscriptionStatus"],
    subscriptionExpiry: data.expires_at,
  };
}

function mapSupabaseStaff(row: Record<string, any>): Staff {
  return {
    id: row.id,
    outletId: row.outlet_id || row.outletId,
    name: row.name,
    email: row.email,
    phone: row.phone,
    role: row.role,
    isActive: row.is_active ?? row.isActive ?? true,
    createdAt: row.created_at || row.createdAt,
    updatedAt: row.updated_at || row.updatedAt || new Date().toISOString(),
    syncStatus: "synced",
  };
}

function mapSupabaseOutlet(row: Record<string, any>): Outlet {
  return {
    id: row.id,
    merchantId: row.merchant_id,
    outletCode: row.outlet_code,
    name: row.name,
    address: row.address,
    phone: row.phone ?? "",
    logo: row.logo ?? undefined,
    // Pairing secrets are deliberately never returned to the browser.
    pin: "",
    currency: row.currency ?? undefined,
    taxRate: Number(row.tax_rate ?? 7.5),
    isActive: row.is_active ?? true,
    taxEnabled: row.tax_enabled ?? true,
    receiptFooter: row.receipt_footer ?? "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    syncStatus: "synced",
  };
}

/** Load the outlet-scoped offline cache after an authenticated staff login. */
async function hydrateOutletData(outletId: string) {
  const [categories, products, customers, sales, expenses, movements] =
    await Promise.all([
      supabase.from("categories").select("*").eq("outlet_id", outletId),
      supabase.from("products").select("*").eq("outlet_id", outletId),
      supabase.from("customers").select("*").eq("outlet_id", outletId),
      supabase.from("sales").select("*").eq("outlet_id", outletId),
      supabase.from("expenses").select("*").eq("outlet_id", outletId),
      supabase.from("stock_movements").select("*").eq("outlet_id", outletId),
    ]);
  const failure = [
    categories,
    products,
    customers,
    sales,
    expenses,
    movements,
  ].find((result) => result.error)?.error;
  if (failure)
    throw new Error(`Unable to load assigned outlet data: ${failure.message}`);

  await db.transaction(
    "rw",
    [
      db.categories,
      db.products,
      db.customers,
      db.sales,
      db.expenses,
      db.stockMovements,
    ],
    async () => {
      const cachedProducts = await db.products
        .where("outletId")
        .equals(outletId)
        .toArray();
      await db.categories.bulkPut(
        [
          ...(categories.data ?? []).map((row: any) => ({
          id: row.id,
          outletId: row.outlet_id,
          name: row.name,
          color: row.color,
          createdAt: row.created_at,
          syncStatus: "synced" as const,
          })),
          ...(await db.categories
            .where("outletId")
            .equals(outletId)
            .filter((record) => record.syncStatus === "pending")
            .toArray()),
        ],
      );
      const cloudProductIds = new Set((products.data ?? []).map((row: any) => row.id));
      await db.products.bulkPut([
        ...(products.data ?? []).map((row: any) => ({
          id: row.id,
          outletId: row.outlet_id,
          categoryId: row.category_id ?? undefined,
          name: row.name,
          sku: row.sku,
          barcode: row.barcode ?? undefined,
          description: row.description ?? undefined,
          price: Number(row.price),
          costPrice: Number(row.cost_price),
          stock: Number(row.stock),
          lowStockAlert: Number(row.low_stock_alert),
          unit: row.unit,
          image: row.image ?? undefined,
          isActive: row.is_active,
          trackStock: row.track_stock,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
          syncStatus: "synced" as const,
        })),
        ...cachedProducts.filter((product) => product.syncStatus === "pending"),
      ]);
      await db.products.bulkDelete(
        cachedProducts
          .filter(
            (product) =>
              !cloudProductIds.has(product.id) && product.syncStatus !== "pending",
          )
          .map((product) => product.id),
      );
      await db.customers.bulkPut(
        [
          ...(customers.data ?? []).map((row: any) => ({
          id: row.id,
          outletId: row.outlet_id,
          name: row.name,
          phone: row.phone,
          email: row.email ?? undefined,
          address: row.address ?? undefined,
          loyaltyPoints: Number(row.loyalty_points),
          totalSpent: Number(row.total_spent),
          visitCount: Number(row.visit_count),
          createdAt: row.created_at,
          updatedAt: row.updated_at,
          syncStatus: "synced" as const,
          })),
          ...(await db.customers
            .where("outletId")
            .equals(outletId)
            .filter((record) => record.syncStatus === "pending")
            .toArray()),
        ],
      );
      const cachedSales = await db.sales
        .where("outletId")
        .equals(outletId)
        .toArray();
      const cloudSaleIds = new Set((sales.data ?? []).map((row: any) => row.id));
      await db.sales.bulkPut(
        [
          ...(sales.data ?? []).map((row: any) => ({
          id: row.id,
          outletId: row.outlet_id,
          receiptNumber: row.receipt_number,
          items: row.items,
          subtotal: Number(row.subtotal),
          taxAmount: Number(row.tax_amount),
          discountAmount: Number(row.discount_amount),
          total: Number(row.total),
          amountPaid: Number(row.amount_paid),
          change: Number(row.change),
          paymentMethod: row.payment_method,
          status: row.status,
          customerId: row.customer_id ?? undefined,
          customerName: row.customer_name ?? undefined,
          staffId: row.staff_id ?? undefined,
          staffName: row.staff_name ?? undefined,
          note: row.note ?? undefined,
          createdAt: row.created_at,
          wasOffline: Boolean(row.was_offline),
          syncError: cachedSales.find((sale) => sale.id === row.id)?.syncError,
          syncStatus: "synced" as const,
          })),
          ...cachedSales.filter(
            (sale) =>
              sale.syncStatus === "pending" && !cloudSaleIds.has(sale.id),
          ),
        ],
      );
      await db.expenses.bulkPut(
        [
          ...(expenses.data ?? []).map((row: any) => ({
          id: row.id,
          outletId: row.outlet_id,
          category: row.category,
          amount: Number(row.amount),
          description: row.description,
          date: row.expense_date,
          staffId: row.staff_id ?? undefined,
          createdAt: row.created_at,
          syncStatus: "synced" as const,
          })),
          ...(await db.expenses
            .where("outletId")
            .equals(outletId)
            .filter((record) => record.syncStatus === "pending")
            .toArray()),
        ],
      );
      await db.stockMovements.bulkPut(
        [
          ...(movements.data ?? []).map((row: any) => ({
          id: row.id,
          outletId: row.outlet_id,
          productId: row.product_id,
          productName: row.product_name,
          type: row.type,
          qty: Number(row.qty),
          prevStock: Number(row.prev_stock),
          newStock: Number(row.new_stock),
          note: row.note ?? undefined,
          saleId: row.sale_id ?? undefined,
          createdAt: row.created_at,
          syncStatus: "synced" as const,
          })),
          ...(await db.stockMovements
            .where("outletId")
            .equals(outletId)
            .filter((record) => record.syncStatus === "pending")
            .toArray()),
        ],
      );
    },
  );
}
