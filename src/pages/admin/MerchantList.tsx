import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { BILLING_PLANS, type Merchant, type PlanCode } from "@/types";
import LocalizedText from "@/components/ui/LocalizedText";
import { translateText } from "@/contexts/LanguageContext";

export type AdminSubscriptionStatus =
  | "active"
  | "expired"
  | "rejected"
  | "suspended"
  | "pending";
export type MerchantRow = Omit<Merchant, "subscriptionStatus"> & {
  subscriptionStatus: AdminSubscriptionStatus;
  outletCount: number;
};
const TIER_OPTIONS: PlanCode[] = [
  "starter",
  "business",
  "growth",
  "enterprise",
];

interface MerchantListProps {
  merchants: MerchantRow[];
  loading: boolean;
  savingId: string | null;
  onUpdate: (
    merchant: MerchantRow,
    approval?: "approved" | "rejected",
    tier?: PlanCode,
  ) => void;
}

export function MerchantList({
  merchants,
  loading,
  savingId,
  onUpdate,
}: MerchantListProps) {
  if (loading) {
    return (
      <div className="p-8 text-center text-pos-muted bg-pos-card rounded-xl border border-pos-border"><LocalizedText source={"Loading merchants…"} /></div>
    );
  }

  if (merchants.length === 0) {
    return (
      <div className="p-8 text-center text-pos-muted bg-pos-card rounded-xl border border-pos-border"><LocalizedText source={"No merchants found matching the filter criteria."} /></div>
    );
  }

  return (
    <>
      {/* Desktop View */}
      <div className="hidden lg:block overflow-x-auto rounded-xl border border-pos-border bg-pos-card">
        <table className="w-full text-sm">
          <thead className="text-left text-pos-muted border-b border-pos-border">
            <tr>
              <th className="p-3"><LocalizedText source={"Merchant"} /></th>
              <th className="p-3"><LocalizedText source={"Requested / active plan"} /></th>
              <th className="p-3"><LocalizedText source={"Outlets"} /></th>
              <th className="p-3"><LocalizedText source={"Approval"} /></th>
              <th className="p-3"><LocalizedText source={"Subscription status"} /></th>
              <th className="p-3"><LocalizedText source={"Expiry"} /></th>
              <th className="p-3"><LocalizedText source={"Actions"} /></th>
            </tr>
          </thead>
          <tbody>
            {merchants.map((merchant) => (
              <tr
                key={merchant.id}
                className={`border-b border-pos-border/60 hover:bg-pos-input/40 transition-colors ${
                  merchant.subscriptionStatus === "expired" ||
                  merchant.subscriptionStatus === "suspended"
                    ? "bg-red-500/5"
                    : ""
                }`}
              >
                <td className="p-3">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-pos-muted">
                    <LocalizedText source={"Business Name"} />
                  </p>
                  <p className="font-medium text-pos-text">
                    {merchant.businessName}
                  </p>
                  <p className="text-xs text-pos-muted">
                    <LocalizedText source={"Owner Name"} />: {merchant.ownerName}
                  </p>
                  <p className="text-xs text-pos-muted">{merchant.email}</p>
                </td>
                <td className="p-3 capitalize">
                  {BILLING_PLANS[merchant.requestedTier ?? merchant.tier].name}
                  {translateText(" / ")}
                  <strong>{BILLING_PLANS[merchant.tier].name}</strong>
                </td>
                <td className="p-3">{merchant.outletCount}</td>
                <td className="p-3">
                  <Badge
                    variant={
                      merchant.approvalStatus === "approved"
                        ? "success"
                        : merchant.approvalStatus === "rejected"
                          ? "danger"
                          : "warning"
                    }
                  >
                    {merchant.approvalStatus}
                  </Badge>
                </td>
                <td className="p-3">
                  <Badge
                    variant={
                      merchant.subscriptionStatus === "expired" ||
                      merchant.subscriptionStatus === "rejected" ||
                      merchant.subscriptionStatus === "suspended"
                        ? "danger"
                        : merchant.subscriptionStatus === "active"
                          ? "success"
                          : "warning"
                    }
                    dot={
                      merchant.subscriptionStatus === "expired" ||
                      merchant.subscriptionStatus === "rejected" ||
                      merchant.subscriptionStatus === "suspended"
                    }
                  >
                    {merchant.subscriptionStatus}
                  </Badge>
                </td>
                <td className="p-3">
                  {new Date(merchant.subscriptionExpiry).toLocaleDateString()}
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <select
                      className="bg-pos-input border border-pos-border rounded px-2 py-1 text-xs"
                      value={merchant.tier}
                      onChange={(e) =>
                        onUpdate(
                          merchant,
                          undefined,
                          e.target.value as PlanCode,
                        )
                      }
                      disabled={
                        savingId === merchant.id ||
                        merchant.approvalStatus === "approved"
                      }
                    >
                      {TIER_OPTIONS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier.charAt(0).toUpperCase() + tier.slice(1)}
                        </option>
                      ))}
                    </select>
                    {merchant.approvalStatus !== "approved" && (
                      <Button
                        size="xs"
                        variant="success"
                        loading={savingId === merchant.id}
                        onClick={() =>
                          onUpdate(
                            merchant,
                            "approved",
                            merchant.requestedTier ?? merchant.tier,
                          )
                        }
                      ><LocalizedText source={"Approve"} /></Button>
                    )}
                    <Button
                      size="xs"
                      variant="danger"
                      loading={savingId === merchant.id}
                      onClick={() => onUpdate(merchant, "rejected")}
                    ><LocalizedText source={"Reject"} /></Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
        {merchants.map((merchant) => (
          <div
            key={merchant.id}
            className="bg-pos-card border border-pos-border rounded-xl p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wide text-pos-muted">
                  <LocalizedText source={"Business Name"} />
                </p>
                <h3 className="font-semibold text-pos-text">
                  {merchant.businessName}
                </h3>
                <p className="text-xs text-pos-muted">
                  <LocalizedText source={"Owner Name"} />: {merchant.ownerName}
                </p>
                <p className="text-xs text-pos-muted">{merchant.email}</p>
              </div>
              <Badge
                variant={
                  merchant.approvalStatus === "approved"
                    ? "success"
                    : merchant.approvalStatus === "rejected"
                      ? "danger"
                      : "warning"
                }
              >
                {merchant.approvalStatus}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-pos-border/40">
              <div>
                <span className="text-pos-muted block"><LocalizedText source={"Plan (Req / Active):"} /></span>
                <span className="font-medium text-pos-text capitalize">
                  {BILLING_PLANS[merchant.requestedTier ?? merchant.tier].name}
                  {translateText(" / ")}
                  {BILLING_PLANS[merchant.tier].name}
                </span>
              </div>
              <div>
                <span className="text-pos-muted block"><LocalizedText source={"Outlets:"} /></span>
                <span className="font-medium text-pos-text">
                  {merchant.outletCount}
                </span>
              </div>
              <div>
                <span className="text-pos-muted block"><LocalizedText source={"Expiry:"} /></span>
                <span className="font-medium text-pos-text">
                  {new Date(merchant.subscriptionExpiry).toLocaleDateString()}
                </span>
              </div>
              <div>
                <span className="text-pos-muted block"><LocalizedText source={"Status:"} /></span>
                <Badge
                  variant={
                    merchant.subscriptionStatus === "expired" ||
                    merchant.subscriptionStatus === "rejected" ||
                    merchant.subscriptionStatus === "suspended"
                      ? "danger"
                      : merchant.subscriptionStatus === "active"
                        ? "success"
                        : "warning"
                  }
                  dot={
                    merchant.subscriptionStatus === "expired" ||
                    merchant.subscriptionStatus === "rejected" ||
                    merchant.subscriptionStatus === "suspended"
                  }
                >
                  {merchant.subscriptionStatus}
                </Badge>
              </div>
              <div>
                <span className="text-pos-muted block"><LocalizedText source={"Created:"} /></span>
                <span className="font-medium text-pos-text">
                  {new Date(merchant.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <select
                className="bg-pos-input border border-pos-border rounded px-2 py-1 text-xs"
                value={merchant.tier}
                onChange={(e) =>
                  onUpdate(merchant, undefined, e.target.value as PlanCode)
                }
                disabled={
                  savingId === merchant.id ||
                  merchant.approvalStatus === "approved"
                }
              >
                {TIER_OPTIONS.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier.charAt(0).toUpperCase() + tier.slice(1)}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2">
                {merchant.approvalStatus !== "approved" && (
                  <Button
                    size="xs"
                    variant="success"
                    loading={savingId === merchant.id}
                    onClick={() =>
                      onUpdate(
                        merchant,
                        "approved",
                        merchant.requestedTier ?? merchant.tier,
                      )
                    }
                  ><LocalizedText source={"Approve"} /></Button>
                )}
                <Button
                  size="xs"
                  variant="danger"
                  loading={savingId === merchant.id}
                  onClick={() => onUpdate(merchant, "rejected")}
                ><LocalizedText source={"Reject"} /></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
