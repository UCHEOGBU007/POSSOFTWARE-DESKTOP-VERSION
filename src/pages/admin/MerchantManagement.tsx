import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LogOut,
  RefreshCw,
  Users,
  Clock,
  UserX,
  Layers,
  Search,
  Calendar,
  Filter,
  X,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import type { PlanCode } from "@/types";
import {
  MerchantList,
  type AdminSubscriptionStatus,
  type MerchantRow,
} from "./MerchantList";
import LocalizedText from "@/components/ui/LocalizedText";
import { translateText } from "@/contexts/LanguageContext";
import LanguageSelector from "@/components/ui/LanguageSelector";

export default function MerchantManagement() {
  const { logoutAdmin, adminSession } = useAuth();
  const { success, error: showError } = useToast();
  const [merchants, setMerchants] = useState<MerchantRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [approvalFilter, setApprovalFilter] = useState<string>("all");

  const load = async () => {
    setLoading(true);
    try {
      const [
        { data: merchantRows, error: merchantError },
        { data: outletRows, error: outletError },
        { data: subscriptionRows, error: subscriptionError },
      ] = await Promise.all([
        supabase
          .from("merchants")
          .select(
            "id, business_name, owner_name, email, phone, tier, subscription_status, subscription_expiry, approval_status, requested_tier, billing_cycle, approved_at, deletion_scheduled_at, suspended_at, suspension_reason, currency, tax_rate, created_at, updated_at",
          )
          .order("created_at", { ascending: false }),
        supabase.from("outlets").select("merchant_id"),
        supabase
          .from("subscriptions")
          .select("tenant_id, plan_code, expires_at")
          .in("status", ["active", "trial"])
          .lte("starts_at", new Date().toISOString())
          .gt("expires_at", new Date().toISOString())
          .order("starts_at", { ascending: false }),
      ]);

      if (merchantError || outletError || subscriptionError) {
        throw merchantError || outletError || subscriptionError;
      }

      const counts = new Map<string, number>();
      (outletRows ?? []).forEach((outlet: { merchant_id: string }) =>
        counts.set(
          outlet.merchant_id,
          (counts.get(outlet.merchant_id) ?? 0) + 1,
        ),
      );

      const currentSubscriptions = new Map<
        string,
        { planCode: PlanCode; expiresAt: string }
      >();
      (subscriptionRows ?? []).forEach(
        (subscription: {
          tenant_id: string;
          plan_code: PlanCode;
          expires_at: string;
        }) => {
          if (!currentSubscriptions.has(subscription.tenant_id)) {
            currentSubscriptions.set(subscription.tenant_id, {
              planCode: subscription.plan_code,
              expiresAt: subscription.expires_at,
            });
          }
        },
      );

      setMerchants(
        (merchantRows ?? []).map((row: any) => {
          const currentSubscription = currentSubscriptions.get(row.id);
          const approvalStatus = row.approval_status;
          const subscriptionStatus: AdminSubscriptionStatus =
            approvalStatus === "rejected"
              ? "rejected"
              : row.suspended_at
                ? "suspended"
                : !currentSubscription
                  ? "expired"
                  : approvalStatus === "approved"
                    ? "active"
                    : "pending";

          return {
            id: row.id,
            businessName: row.business_name,
            ownerName: row.owner_name,
            email: row.email,
            phone: row.phone,
            passwordHash: "",
            tier: currentSubscription?.planCode ?? row.tier,
            subscriptionStatus,
            subscriptionExpiry:
              currentSubscription?.expiresAt ?? row.subscription_expiry,
            approvalStatus,
            requestedTier: row.requested_tier ?? undefined,
            billingCycle: row.billing_cycle ?? undefined,
            approvedAt: row.approved_at ?? undefined,
            deletionScheduledAt: row.deletion_scheduled_at ?? undefined,
            suspendedAt: row.suspended_at ?? undefined,
            suspensionReason: row.suspension_reason ?? undefined,
            currency: row.currency,
            taxRate: Number(row.tax_rate),
            createdAt: row.created_at,
            updatedAt: row.updated_at,
            syncStatus: "synced",
            outletCount: counts.get(row.id) ?? 0,
          };
        }),
      );
    } catch (error: any) {
      showError(error.message || "Unable to load merchant accounts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const expiring = useMemo(
    () =>
      merchants.filter((m) => {
        const days =
          (new Date(m.subscriptionExpiry).getTime() - Date.now()) / 86_400_000;
        return m.approvalStatus === "approved" && days >= 0 && days <= 14;
      }),
    [merchants],
  );

  const stats = useMemo(() => {
    let pending = 0;
    let active = 0;
    let rejected = 0;
    const plans: Record<PlanCode, number> = {
      starter: 0,
      business: 0,
      growth: 0,
      enterprise: 0,
    };

    merchants.forEach((m) => {
      if (m.subscriptionStatus === "active") {
        active++;
        if (plans[m.tier] !== undefined) plans[m.tier]++;
      } else if (m.approvalStatus === "rejected") {
        rejected++;
      } else {
        pending++;
      }
    });

    return { pending, active, rejected, plans };
  }, [merchants]);

  const filteredMerchants = useMemo(() => {
    return merchants.filter((m) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        m.businessName.toLowerCase().includes(q) ||
        m.ownerName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q);

      const matchesStatus =
        approvalFilter === "all" || m.approvalStatus === approvalFilter;

      let matchesDate = true;
      if (startDate) {
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        matchesDate = matchesDate && new Date(m.createdAt) >= start;
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        matchesDate = matchesDate && new Date(m.createdAt) <= end;
      }

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [merchants, searchQuery, startDate, endDate, approvalFilter]);

  const hasActiveFilters =
    searchQuery || startDate || endDate || approvalFilter !== "all";

  const clearFilters = () => {
    setSearchQuery("");
    setStartDate("");
    setEndDate("");
    setApprovalFilter("all");
  };

  const update = async (
    merchant: MerchantRow,
    approval?: "approved" | "rejected",
    tier?: PlanCode,
  ) => {
    setSavingId(merchant.id);
    try {
      const { error } = await supabase.functions.invoke("admin-merchant", {
        body: {
          merchantId: merchant.id,
          approvalStatus: approval ?? null,
          tier: tier ?? null,
          expiry:
            approval === "approved"
              ? new Date(Date.now() + 30 * 86_400_000).toISOString()
              : null,
        },
      });
      if (error) {
        let message = error.message;
        if (error.context instanceof Response) {
          const response = await error.context.json();
          if (typeof response?.error === "string") {
            message = response.error;
          }
        }
        throw new Error(message);
      }
      success("Merchant account updated.");
      await load();
    } catch (error: any) {
      showError(error.message || "Merchant update failed or not found.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-pos-bg p-3 sm:p-6 space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-pos-text"><LocalizedText source={"Merchant Management"} /></h1>
          <p className="text-xs sm:text-sm text-pos-muted"><LocalizedText source={"Signed in as"} />{adminSession?.email}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <Link
            to="/admin/dashboard"
            className="rounded-lg border border-pos-border px-4 py-2 text-sm text-pos-text hover:bg-pos-hover"
          ><LocalizedText source={"Billing dashboard"} /></Link>
          <Button
            variant="outline"
            icon={<RefreshCw size={15} />}
            onClick={load}
            className="w-full sm:w-auto"
          ><LocalizedText source={"Refresh"} /></Button>
          <Button
            variant="danger"
            icon={<LogOut size={15} />}
            onClick={logoutAdmin}
            className="w-full sm:w-auto"
          ><LocalizedText source={"Sign out"} /></Button>
        </div>
      </header>

      {/* Above the fold metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-pos-border bg-pos-card p-4 space-y-2">
          <div className="flex items-center justify-between text-pos-muted">
            <span className="text-xs font-medium uppercase tracking-wider"><LocalizedText source={"Active Accounts"} /></span>
            <Users size={18} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-pos-text">
            {stats.active}
          </div>
          <div className="flex items-center gap-2 pt-1 border-t border-pos-border/40 text-xs text-pos-muted">
            <span><LocalizedText source={"Starter:"} /><strong>{stats.plans.starter}</strong>
            </span>
            <span>·</span>
            <span><LocalizedText source={"Business:"} /><strong>{stats.plans.business}</strong>
            </span>
            <span>·</span>
            <span><LocalizedText source={"Growth:"} /><strong>{stats.plans.growth}</strong>
            </span>
            <span>·</span>
            <span><LocalizedText source={"Enterprise:"} /><strong>{stats.plans.enterprise}</strong>
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-pos-border bg-pos-card p-4 space-y-2">
          <div className="flex items-center justify-between text-pos-muted">
            <span className="text-xs font-medium uppercase tracking-wider"><LocalizedText source={"Pending Approvals"} /></span>
            <Clock size={18} className="text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-pos-text">
            {stats.pending}
          </div>
          <p className="text-xs text-pos-muted pt-1 border-t border-pos-border/40"><LocalizedText source={"Requires admin action"} /></p>
        </div>

        <div className="rounded-xl border border-pos-border bg-pos-card p-4 space-y-2">
          <div className="flex items-center justify-between text-pos-muted">
            <span className="text-xs font-medium uppercase tracking-wider"><LocalizedText source={"Rejected Users"} /></span>
            <UserX size={18} className="text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-pos-text">
            {stats.rejected}
          </div>
          <p className="text-xs text-pos-muted pt-1 border-t border-pos-border/40"><LocalizedText source={"Access denied accounts"} /></p>
        </div>

        <div className="rounded-xl border border-pos-border bg-pos-card p-4 space-y-2">
          <div className="flex items-center justify-between text-pos-muted">
            <span className="text-xs font-medium uppercase tracking-wider"><LocalizedText source={"Total Merchants"} /></span>
            <Layers size={18} className="text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-pos-text">
            {merchants.length}
          </div>
          <p className="text-xs text-pos-muted pt-1 border-t border-pos-border/40"><LocalizedText source={"All registered records"} /></p>
        </div>
      </section>

      {expiring.length > 0 && (
        <section className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200">
          {expiring.length}<LocalizedText source={"approved merchant account(s) expire within 14 days."} /></section>
      )}

      {/* Filter bar */}
      <section className="rounded-xl border border-pos-border bg-pos-card p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-pos-muted h-4 w-4" />
            <input
              type="text"
              placeholder={translateText("Search name or email...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-pos-input border border-pos-border rounded-lg text-pos-text focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-pos-muted h-4 w-4" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-pos-input border border-pos-border rounded-lg text-pos-text focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-pos-muted h-4 w-4" />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-pos-input border border-pos-border rounded-lg text-pos-text focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-pos-muted h-4 w-4" />
            <select
              value={approvalFilter}
              onChange={(e) => setApprovalFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-pos-input border border-pos-border rounded-lg text-pos-text focus:outline-none focus:ring-1 focus:ring-amber-500 capitalize"
            >
              <option value="all">{translateText("All Approvals")}</option>
              <option value="pending">{translateText("Pending")}</option>
              <option value="approved">{translateText("Approved")}</option>
              <option value="rejected">{translateText("Rejected")}</option>
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-2 border-t border-pos-border/40 text-xs">
            <span className="text-pos-muted"><LocalizedText source={"Showing"} />{filteredMerchants.length}<LocalizedText source={" of "} />{merchants.length}<LocalizedText source={"merchants"} /></span>
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-medium"
            >
              <X size={14} /><LocalizedText source={"Clear filters"} /></button>
          </div>
        )}
      </section>

      {/* List Component */}
      <MerchantList
        merchants={filteredMerchants}
        loading={loading}
        savingId={savingId}
        onUpdate={update}
      />
    </main>
  );
}
