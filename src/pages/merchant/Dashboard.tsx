import { useEffect, useState, useMemo } from "react";
import {
  Store,
  TrendingUp,
  Package,
  Users,
  AlertCircle,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/db/database";
import { getSupabaseConfigStatus, supabase } from "@/lib/supabase";
import {
  loadCompletedMerchantSales,
  loadMerchantOutlets,
} from "@/lib/merchantAnalytics";
import Header from "@/components/layout/Header";
import { StatCard } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  formatCurrency,
  formatDateShort,
  getTodayLocalDate,
  getTodayStart,
} from "@/utils/helpers";
import type { Outlet, Sale } from "@/types";
import { TIER_LIMITS } from "@/types";
import LocalizedText from "@/components/ui/LocalizedText";
import { translateText } from "@/contexts/LanguageContext";

function sameOutletSummaries(current: Outlet[], next: Outlet[]) {
  return (
    current.length === next.length &&
    current.every((outlet, index) => {
      const candidate = next[index];
      return (
        outlet.id === candidate.id &&
        outlet.name === candidate.name &&
        outlet.address === candidate.address &&
        outlet.isActive === candidate.isActive &&
        outlet.currency === candidate.currency
      );
    })
  );
}

function sameRecentSales(current: Sale[], next: Sale[]) {
  return (
    current.length === next.length &&
    current.every((sale, index) => {
      const candidate = next[index];
      return (
        sale.id === candidate.id &&
        sale.receiptNumber === candidate.receiptNumber &&
        sale.total === candidate.total &&
        sale.createdAt === candidate.createdAt &&
        sale.status === candidate.status &&
        sale.outletId === candidate.outletId &&
        sale.staffName === candidate.staffName &&
        sale.items?.length === candidate.items?.length
      );
    })
  );
}

/**
 * MerchantDashboard Component
 * Serves as the main overview screen for merchants, displaying key business metrics,
 * recent sales activity across outlets, subscription warnings, and outlet statuses.
 */
export default function MerchantDashboard() {
  // Retrieve current active merchant session from authentication context
  const { merchantSession } = useAuth();
  const merchant = merchantSession?.merchant;

  // Local state for dashboard metrics and queries
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [recentSales, setRecentSales] = useState<Sale[]>([]);
  const [todayRevenue, setTodayRevenue] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [todayExpenses, setTodayExpenses] = useState(0);
  const [refundBurst, setRefundBurst] = useState(0);
  const [productDeleteBurst, setProductDeleteBurst] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  // Fetch metrics and operational data from IndexedDB when merchant ID changes
  useEffect(() => {
    if (!merchant?.id) return;

    let isMounted = true;
    let requestInFlight = false;

    const loadDashboardData = async () => {
      if (requestInFlight || !isMounted) return;
      requestInFlight = true;
      try {
        // Cloud data is authoritative so a merchant sees sales, inventory and
        // expenses entered by every outlet/device, not just this browser cache.
        const { isConfigured } = getSupabaseConfigStatus();
        const outs = await loadMerchantOutlets(
          merchant.id,
          merchant.currency,
          merchant.taxRate,
        );

        if (!isMounted) return;
        setOutlets((current) =>
          sameOutletSummaries(current, outs) ? current : outs,
        );

        const outletIds = outs.map((o) => o.id);

        // If no outlets exist, reset counts to zero and skip further querying
        if (outletIds.length === 0) {
          setRecentSales((current) => (current.length === 0 ? current : []));
          setTodayRevenue(0);
          setTotalProducts(0);
          setTotalCustomers(0);
          setTodayExpenses(0);
          setRefundBurst(0);
          setProductDeleteBurst(0);
          setLoadError(false);
          setLoading(false);
          return;
        }

        const todayStart = getTodayStart();
        const todayDate = getTodayLocalDate();
        const tenMinutesAgo = new Date(
          Date.now() - 10 * 60 * 1000,
        ).toISOString();
        if (isConfigured) {
          const { data: activityLogs, error: activityError } = await supabase
            .from("audit_logs")
            .select("id, action")
            .in("outlet_id", outletIds)
            .in("action", ["sale_refunded", "product_deleted"])
            .gte("created_at", tenMinutesAgo);
          if (!activityError && isMounted) {
            setRefundBurst(
              activityLogs?.filter((log) => log.action === "sale_refunded")
                .length ?? 0,
            );
            setProductDeleteBurst(
              activityLogs?.filter((log) => log.action === "product_deleted")
                .length ?? 0,
            );
          }
        } else {
          const recentRefunds = await db.auditLogs
            .where("outletId")
            .anyOf(outletIds)
            .filter(
              (log) =>
                log.action === "sale_refunded" &&
                log.createdAt >= tenMinutesAgo,
            )
            .count();
          if (isMounted) setRefundBurst(recentRefunds);
          const recentProductDeletes = await db.auditLogs
            .where("outletId")
            .anyOf(outletIds)
            .filter(
              (log) =>
                log.action === "product_deleted" &&
                log.createdAt >= tenMinutesAgo,
            )
            .count();
          if (isMounted) setProductDeleteBurst(recentProductDeletes);
        }

        let todaySales: Sale[];
        let prodsCount: number;
        let custsCount: number;
        let expenseTotal: number;
        if (isConfigured) {
          const [sales, productsResult, customersResult, expensesResult] =
            await Promise.all([
              loadCompletedMerchantSales(outletIds, todayStart),
              supabase
                .from("products")
                .select("id", { count: "exact", head: true })
                .in("outlet_id", outletIds),
              supabase
                .from("customers")
                .select("id", { count: "exact", head: true })
                .in("outlet_id", outletIds),
              supabase
                .from("expenses")
                .select("amount")
                .in("outlet_id", outletIds)
                .gte("expense_date", todayDate),
            ]);
          if (
            productsResult.error ||
            customersResult.error ||
            expensesResult.error
          )
            throw (
              productsResult.error ||
              customersResult.error ||
              expensesResult.error
            );
          todaySales = sales;
          prodsCount = productsResult.count ?? 0;
          custsCount = customersResult.count ?? 0;
          expenseTotal = (expensesResult.data ?? []).reduce(
            (sum, expense: { amount: number | string }) =>
              sum + Number(expense.amount),
            0,
          );
        } else {
          todaySales = await loadCompletedMerchantSales(outletIds, todayStart);
          [prodsCount, custsCount] = await Promise.all([
            db.products.where("outletId").anyOf(outletIds).count(),
            db.customers.where("outletId").anyOf(outletIds).count(),
          ]);
          expenseTotal = (
            await db.expenses
              .where("outletId")
              .anyOf(outletIds)
              .filter((expense) => expense.date >= todayDate)
              .toArray()
          ).reduce((sum, expense) => sum + expense.amount, 0);
        }

        // Calculate total revenue generated today
        const revenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);

        // Sort sales chronologically (newest first)
        const sortedSales = [...todaySales].sort((a, b) =>
          b.createdAt.localeCompare(a.createdAt),
        );

        if (!isMounted) return;

        // Update dashboard state with aggregated database query results
        setTodayRevenue(revenue);
        const nextRecentSales = sortedSales.slice(0, 5);
        setRecentSales((current) =>
          sameRecentSales(current, nextRecentSales) ? current : nextRecentSales,
        );
        setTotalProducts(prodsCount);
        setTotalCustomers(custsCount);
        setTodayExpenses(expenseTotal);
        setLoadError(false);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
        if (isMounted) setLoadError(true);
      } finally {
        requestInFlight = false;
        if (isMounted) setLoading(false);
      }
    };

    loadDashboardData();
    const refreshTimer = window.setInterval(loadDashboardData, 60_000);

    // Cleanup flag to prevent updating state on unmounted component
    return () => {
      isMounted = false;
      window.clearInterval(refreshTimer);
    };
  }, [merchant?.id, merchant?.currency, merchant?.taxRate]);

  // Compute whether subscription is expiring within a 7-day window
  const isExpiringSoon = useMemo(() => {
    if (!merchant?.subscriptionExpiry) return false;
    const expiryDate = new Date(merchant.subscriptionExpiry).getTime();
    const warningThreshold = Date.now() + 7 * 24 * 60 * 60 * 1000;
    return expiryDate < warningThreshold;
  }, [merchant?.subscriptionExpiry]);

  // Render loading state while waiting for session initialization
  if (!merchant) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-pos-muted text-sm gap-2">
        <LoaderCircle size={18} className="stockura-inline-loader text-blue-500" />
        <LocalizedText source={"Loading merchant session..."} />
      </div>
    );
  }

  // Fallback defaults for subscription tier limits
  const tierLimit = TIER_LIMITS[merchant.tier] || {
    name: merchant.tier || "Basic",
    maxOutlets: 1,
  };

  // Count currently active outlets
  const activeOutletsCount = outlets.filter((o) => o.isActive).length;
  const currencyMismatch = outlets.some(
    (outlet) =>
      outlet.currency && outlet.currency !== merchant.currency,
  );

  return (
    <div>
      {/* Header section displaying personalized merchant welcome greeting */}
      <Header
        title={`Welcome back, ${merchant.ownerName?.split(" ")[0] || "Merchant"}`}
        subtitle={`${merchant.businessName} — ${tierLimit.name} Plan`}
      />

      <div className="p-4 sm:p-6 space-y-6">
        {loadError && (
          <div
            role="status"
            className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-300"
          >
            <LocalizedText source={"Dashboard data could not be refreshed. Showing the most recent available figures."} />
          </div>
        )}
        {currencyMismatch && (
          <div
            role="status"
            className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-300"
          >
            <LocalizedText source={"Outlet currency settings differ from your merchant currency. Totals are shown in"} />
            {translateText(" ")}
            <strong>{merchant.currency}</strong>
            {translateText(". ")}
            <LocalizedText source={"No currency conversion is applied. Save merchant settings to synchronize all outlets."} />
          </div>
        )}
        {/* Subscription Renewal Alert Banner */}
        {isExpiringSoon && (
          <div className="flex items-start sm:items-center gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm">
            <AlertCircle size={18} className="shrink-0 mt-0.5 sm:mt-0" />
            <p><LocalizedText source={"Your subscription expires on"} />{translateText(" ")}
              <strong>{formatDateShort(merchant.subscriptionExpiry)}</strong>.{translateText(" ")}
              <Link
                to="/merchant/billing"
                className="underline font-medium hover:text-amber-300"
              ><LocalizedText source={"Renew now"} /></Link>{translateText(" ")}<LocalizedText source={"to avoid service interruption."} /></p>
          </div>
        )}

        {refundBurst > 10 && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            <p>
              <strong><LocalizedText source={"Refund activity alert:"} /></strong><LocalizedText source={" outlet managers processed"} />{translateText(" ")}
              {refundBurst}<LocalizedText source={" refunds in the last 10 minutes."} />{translateText(" ")}
              <Link to="/merchant/activity" className="underline font-medium"><LocalizedText source={"Review activity log"} /></Link>
              .
            </p>
          </div>
        )}

        {productDeleteBurst >= 5 && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            <p>
              <strong><LocalizedText source={"Mass product deletion alert:"} /></strong><LocalizedText source={"outlet managers deleted"} />{productDeleteBurst}<LocalizedText source={" products in the last 10 minutes."} />{translateText(" ")}
              <Link to="/merchant/activity" className="underline font-medium"><LocalizedText source={"Review activity log"} /></Link>
              .
            </p>
          </div>
        )}

        {/* ==================================================================== */}
        {/* KEY PERFORMANCE METRICS GRID                                         */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard
            label={translateText("Today's Revenue")}
            value={
              loading ? "..." : formatCurrency(todayRevenue, merchant.currency)
            }
            icon={<TrendingUp size={20} />}
            iconColor="text-emerald-400"
          />
          <StatCard
            label={translateText("Active Outlets")}
            value={
              loading
                ? "..."
                : `${activeOutletsCount} / ${tierLimit.maxOutlets}`
            }
            icon={<Store size={20} />}
            iconColor="text-blue-400"
          />
          <StatCard
            label={translateText("Total Products")}
            value={loading ? "..." : totalProducts.toLocaleString()}
            icon={<Package size={20} />}
            iconColor="text-violet-400"
          />
          <StatCard
            label={translateText("Total Customers")}
            value={loading ? "..." : totalCustomers.toLocaleString()}
            icon={<Users size={20} />}
            iconColor="text-amber-400"
          />
          <StatCard
            label={translateText("Today's Expenses")}
            value={
              loading ? "..." : formatCurrency(todayExpenses, merchant.currency)
            }
            icon={<AlertCircle size={20} />}
            iconColor="text-red-400"
          />
        </div>

        {/* ==================================================================== */}
        {/* MAIN CONTENT GRID: TRANSACTIONS & OUTLETS OVERVIEW                   */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Sales Activity List */}
          <div className="lg:col-span-2 bg-pos-card border border-pos-border rounded-xl">
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-pos-border">
              <h3 className="font-semibold text-pos-text text-sm sm:text-base"><LocalizedText source={"Recent Transactions"} /></h3>
              <Link
                to="/merchant/reports"
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
              ><LocalizedText source={"View all"} /><ArrowRight size={12} />
              </Link>
            </div>

            {loading ? (
              <div className="py-12 text-center text-pos-muted text-sm flex items-center justify-center gap-2">
                <LoaderCircle size={16} className="stockura-inline-loader text-blue-400" />
                <LocalizedText source={"Loading transactions..."} />
              </div>
            ) : recentSales.length === 0 ? (
              <div className="py-12 text-center text-pos-muted text-sm"><LocalizedText source={"No sales recorded today."} /></div>
            ) : (
              <div className="divide-y divide-pos-border">
                {recentSales.map((sale) => (
                  <div
                    key={sale.id}
                    className="px-4 sm:px-6 py-3.5 flex items-center justify-between hover:bg-pos-hover/50 transition-colors gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-pos-text truncate">
                        {sale.receiptNumber}
                      </p>
                      <p className="text-xs text-pos-muted">
                        {sale.items?.length || 0}<LocalizedText source={"item"} />{sale.items?.length !== 1 ? "s" : ""} ·{translateText(" ")}
                        {formatDateShort(sale.createdAt)} ·{translateText(" ")}
                        {outlets.find((outlet) => outlet.id === sale.outletId)
                          ?.name ?? "Outlet"}
                        {sale.staffName ? ` · ${sale.staffName}` : ""}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold text-pos-text">
                        {formatCurrency(sale.total, merchant.currency)}
                      </p>
                      <Badge
                        variant={
                          sale.status === "completed" ? "success" : "danger"
                        }
                      >
                        {sale.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Outlets Overview & Status Card */}
          <div className="bg-pos-card border border-pos-border rounded-xl flex flex-col justify-between">
            <div>
              <div className="px-4 sm:px-6 py-4 border-b border-pos-border">
                <h3 className="font-semibold text-pos-text text-sm sm:text-base"><LocalizedText source={"Your Outlets"} /></h3>
              </div>
              <div className="divide-y divide-pos-border">
                {loading ? (
                  <div className="py-8 text-center text-pos-muted text-sm"><LocalizedText source={"Loading outlets..."} /></div>
                ) : outlets.length === 0 ? (
                  /* Empty State: Prompt user to add their first outlet */
                  <div className="py-8 text-center px-4">
                    <p className="text-pos-muted text-sm mb-3"><LocalizedText source={"No outlets created yet."} /></p>
                    <Link
                      to="/merchant/outlets"
                      className="text-blue-400 text-sm hover:text-blue-300 font-medium"
                    ><LocalizedText source={"+ Create outlet"} /></Link>
                  </div>
                ) : (
                  outlets.map((outlet) => (
                    <div
                      key={outlet.id}
                      className="px-4 sm:px-6 py-3.5 flex items-center justify-between hover:bg-pos-hover/50 transition-colors gap-2"
                    >
                      <div className="min-w-0 pr-2">
                        <p className="text-sm font-medium text-pos-text truncate">
                          {outlet.name}
                        </p>
                        <p className="text-xs text-pos-muted truncate">
                          {outlet.address}
                        </p>
                      </div>
                      <div className="shrink-0">
                        <Badge
                          variant={outlet.isActive ? "success" : "muted"}
                          dot
                        >
                          {outlet.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Outlets Management Quick Link */}
            <div className="px-4 sm:px-6 py-3 border-t border-pos-border bg-pos-card/50 rounded-b-xl">
              <Link
                to="/merchant/outlets"
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
              ><LocalizedText source={"Manage outlets"} /><ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
