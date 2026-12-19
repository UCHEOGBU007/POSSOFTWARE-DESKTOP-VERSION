import { useEffect, useMemo, useState } from "react";
import {
  FileSpreadsheet,
  FileText,
  Filter,
  LoaderCircle,
  ShieldAlert,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/db/database";
import { getSupabaseConfigStatus, supabase } from "@/lib/supabase";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { formatDate } from "@/utils/helpers";
import { useToast } from "@/components/ui/Toast";
import type { AuditAction, AuditLog, Outlet } from "@/types";
import LocalizedText from "@/components/ui/LocalizedText";
import { translateText } from "@/contexts/LanguageContext";

const actionLabels: Record<AuditAction, string> = {
  product_added: "Product added",
  product_edited: "Product edited",
  product_deleted: "Product deleted",
  sale_refunded: "Sale refunded",
};

export default function ActivityLog() {
  const { merchantSession } = useAuth();
  const merchant = merchantSession!.merchant;
  const { success, error: showError } = useToast();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [outletId, setOutletId] = useState("");
  const [action, setAction] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfTools, setPdfTools] = useState<{
    jsPDF: typeof import("jspdf").jsPDF;
    autoTable: typeof import("jspdf-autotable").default;
  } | null>(null);
  const [pdfLoadError, setPdfLoadError] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([import("jspdf"), import("jspdf-autotable")])
      .then(([pdfModule, tableModule]) => {
        if (mounted) {
          setPdfTools({
            jsPDF: pdfModule.jsPDF,
            autoTable: tableModule.default,
          });
        }
      })
      .catch((error: unknown) => {
        console.error("Unable to load PDF export tools:", error);
        if (mounted) setPdfLoadError(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      const configured = getSupabaseConfigStatus().isConfigured;
      let availableOutlets: Outlet[];
      let records: AuditLog[];
      if (configured) {
        const { data: outletRows, error: outletError } = await supabase
          .from("outlets")
          .select("*")
          .eq("merchant_id", merchant.id);
        if (outletError) throw outletError;
        availableOutlets = (outletRows ?? []).map(
          (row: any) =>
            ({
              id: row.id,
              merchantId: row.merchant_id,
              name: row.name,
            }) as Outlet,
        );
        const ids = availableOutlets.map((outlet) => outlet.id);
        if (!ids.length) records = [];
        else {
          const { data, error } = await supabase
            .from("audit_logs")
            .select("*")
            .in("outlet_id", ids)
            .order("created_at", { ascending: false })
            .range(0, 499);
          if (error) throw error;
          setHasMore((data ?? []).length === 500);
          records = (data ?? []).map((row: any) => ({
            id: row.id,
            outletId: row.outlet_id,
            action: row.action,
            actorId: row.actor_id,
            actorName: row.actor_name,
            actorRole: row.actor_role,
            productId: row.product_id,
            productName: row.product_name,
            saleId: row.sale_id,
            receiptNumber: row.receipt_number,
            details: row.details,
            createdAt: row.created_at,
            syncStatus: "synced",
          }));
          await db.auditLogs.bulkPut(records);
        }
      } else {
        availableOutlets = await db.outlets
          .where("merchantId")
          .equals(merchant.id)
          .toArray();
        records = await db.auditLogs
          .where("outletId")
          .anyOf(availableOutlets.map((outlet) => outlet.id))
          .reverse()
          .sortBy("createdAt");
      }
      if (mounted) {
        setOutlets(availableOutlets);
        setLogs(records);
      }
    };
    load().catch((error) =>
      console.error("Unable to load activity log:", error),
    );
    return () => {
      mounted = false;
    };
  }, [merchant.id]);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const configured = getSupabaseConfigStatus().isConfigured;
      if (!configured) {
        setHasMore(false);
        return;
      }
      const ids = outlets.map((outlet) => outlet.id);
      if (!ids.length) {
        setHasMore(false);
        return;
      }
      const { data, error } = await supabase
        .from("audit_logs")
        .select("*")
        .in("outlet_id", ids)
        .order("created_at", { ascending: false })
        .range(logs.length, logs.length + 499);
      if (error) throw error;
      const next = (data ?? []).map((row: any) => ({
        id: row.id,
        outletId: row.outlet_id,
        action: row.action,
        actorId: row.actor_id,
        actorName: row.actor_name,
        actorRole: row.actor_role,
        productId: row.product_id,
        productName: row.product_name,
        saleId: row.sale_id,
        receiptNumber: row.receipt_number,
        details: row.details,
        createdAt: row.created_at,
        syncStatus: "synced" as const,
      }));
      await db.auditLogs.bulkPut(next);
      setLogs((current) => [...current, ...next]);
      setHasMore(next.length === 500);
    } catch (error) {
      console.error("Unable to load more activity:", error);
    } finally {
      setLoadingMore(false);
    }
  };

  const filtered = useMemo(
    () =>
      logs.filter(
        (log) =>
          (!outletId || log.outletId === outletId) &&
          (!action || log.action === action) &&
          (!dateFrom || log.createdAt >= `${dateFrom}T00:00:00`) &&
          (!dateTo || log.createdAt <= `${dateTo}T23:59:59.999`),
      ),
    [logs, outletId, action, dateFrom, dateTo],
  );
  const refundCount = useMemo(
    () =>
      logs.filter(
        (log) =>
          log.action === "sale_refunded" &&
          Date.now() - new Date(log.createdAt).getTime() <= 10 * 60 * 1000,
      ).length,
    [logs],
  );

  const downloadPdf = async () => {
    if (!pdfTools) return;
    setDownloadingPdf(true);
    try {
      const pdf = new pdfTools.jsPDF({
        orientation: "landscape",
        unit: "pt",
        format: "a4",
      });
      const generatedAt = new Date().toLocaleString();
      pdfTools.autoTable(pdf, {
        head: [["Date", "Outlet", "Action", "Product / Sale", "By", "Details"]],
        body: filtered.map((log) => [
          formatDate(log.createdAt),
          outlets.find((outlet) => outlet.id === log.outletId)?.name ?? "Unknown",
          actionLabels[log.action],
          log.productName ?? log.receiptNumber ?? "-",
          log.actorRole ? `${log.actorName} (${log.actorRole})` : log.actorName,
          log.details ?? "-",
        ]),
        startY: 62,
        margin: { left: 32, right: 32, bottom: 30 },
        styles: { fontSize: 8, cellPadding: 5, overflow: "linebreak" },
        headStyles: { fillColor: [30, 64, 175] },
        columnStyles: {
          0: { cellWidth: 92 },
          1: { cellWidth: 105 },
          2: { cellWidth: 95 },
          3: { cellWidth: 120 },
          4: { cellWidth: 105 },
          5: { cellWidth: "auto" },
        },
        didDrawPage: (data) => {
          pdf.setFontSize(15);
          pdf.text("Merchant Activity Log", data.settings.margin.left, 28);
          pdf.setFontSize(8);
          pdf.text(
            `Generated ${generatedAt} | ${filtered.length} events`,
            data.settings.margin.left,
            44,
          );
          pdf.text(
            `Page ${data.pageNumber}`,
            pdf.internal.pageSize.getWidth() - data.settings.margin.right,
            pdf.internal.pageSize.getHeight() - 12,
            { align: "right" },
          );
        },
      });

      const fileName = `merchant-activity-${new Date().toISOString().slice(0, 10)}.pdf`;
      const pdfBlob = pdf.output("blob");
      const file = new File([pdfBlob], fileName, {
        type: "application/pdf",
      });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "Merchant Activity Log" });
      } else {
        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      success("Activity report downloaded.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      showError(
        error instanceof Error ? error.message : "Unable to download the PDF.",
      );
    } finally {
      setDownloadingPdf(false);
    }
  };

  const downloadExcel = () => {
    const rows = [
      ["Date", "Outlet", "Action", "Product / Sale", "By", "Role", "Details"],
      ...filtered.map((log) => [
        formatDate(log.createdAt),
        outlets.find((outlet) => outlet.id === log.outletId)?.name ?? "Unknown",
        actionLabels[log.action],
        log.productName ?? log.receiptNumber ?? "-",
        log.actorName,
        log.actorRole ?? "-",
        log.details ?? "-",
      ]),
    ];
    const csv = rows
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\r\n");
    const blob = new Blob([`\uFEFF${csv}`], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `merchant-activity-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <div>
      <Header
        title={translateText("Activity Log")}
        subtitle={translateText("Inventory changes and refund history across all outlets")}
      />
      <div className="p-4 sm:p-6 space-y-4 max-w-7xl mx-auto">
        {refundCount > 10 && (
          <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
            <ShieldAlert size={20} className="shrink-0" />
            <div>
              <p className="font-semibold"><LocalizedText source={"Refund activity needs attention"} /></p>
              <p className="text-sm"><LocalizedText source={"Managers processed"} />{refundCount}<LocalizedText source={"refunds in the last 10 minutes."} /></p>
            </div>
          </div>
        )}
        <div className="flex flex-col md:flex-row gap-3 justify-between">
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Select
              value={outletId}
              onChange={(event) => setOutletId(event.target.value)}
              options={[
                { value: "", label: "All outlets" },
                ...outlets.map((outlet) => ({
                  value: outlet.id,
                  label: outlet.name,
                })),
              ]}
            />
            <Input
              label={translateText("From date")}
              type="date"
              value={dateFrom}
              onChange={(event) => setDateFrom(event.target.value)}
              aria-label={translateText("Activity from date")}
              className="w-full sm:w-40"
            />
            <Input
              label={translateText("To date")}
              type="date"
              value={dateTo}
              onChange={(event) => setDateTo(event.target.value)}
              aria-label={translateText("Activity to date")}
              className="w-full sm:w-40"
            />
            <Select
              value={action}
              onChange={(event) => setAction(event.target.value)}
              options={[
                { value: "", label: "All activity" },
                ...Object.entries(actionLabels).map(([value, label]) => ({
                  value,
                  label,
                })),
              ]}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              icon={<FileText size={15} />}
              loading={!pdfTools && !pdfLoadError || downloadingPdf}
              disabled={pdfLoadError}
              onClick={() => void downloadPdf()}
            >
              <LocalizedText
                source={
                  pdfLoadError
                    ? "PDF export unavailable"
                    : "Download PDF"
                }
              />
            </Button>
            <Button
              variant="secondary"
              icon={<FileSpreadsheet size={15} />}
              onClick={downloadExcel}
            ><LocalizedText source={"Download Excel (.csv)"} /></Button>
          </div>
        </div>
        <div className="bg-pos-card border border-pos-border rounded-xl overflow-x-auto">
          <table className="w-full min-w-190 text-sm">
            <thead>
              <tr className="border-b border-pos-border">
                {[
                  "Date",
                  "Outlet",
                  "Action",
                  "Product / Sale",
                  "By",
                  "Details",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-3 text-left text-xs uppercase text-pos-muted"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-pos-border">
              {filtered.length ? (
                filtered.map((log) => (
                  <tr key={log.id}>
                    <td className="px-4 py-3 text-xs text-pos-muted">
                      {formatDate(log.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-pos-text">
                      {outlets.find((outlet) => outlet.id === log.outletId)
                        ?.name ?? "Unknown"}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          log.action === "sale_refunded"
                            ? "warning"
                            : log.action === "product_deleted"
                              ? "danger"
                              : "success"
                        }
                      >
                        {actionLabels[log.action]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-pos-text">
                      {log.productName ?? log.receiptNumber ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-pos-text">
                      {log.actorName}
                      {log.actorRole ? (
                        <span className="block text-xs text-pos-muted">
                          {log.actorRole}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-pos-muted">
                      {log.details ?? "-"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-pos-muted"
                  >
                    <Filter size={20} className="mx-auto mb-2 opacity-50" /><LocalizedText source={"No activity recorded yet."} /></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {hasMore && (
          <div className="flex justify-center">
            <Button
              variant="secondary"
              onClick={() => void loadMore()}
              disabled={loadingMore}
              icon={loadingMore ? <LoaderCircle size={15} className="animate-spin" /> : undefined}
            >
              {loadingMore ? "Loading…" : "Load older activity"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function escapeCsvCell(value: string) {
  const safeValue = /^[\t\r ]*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safeValue.replace(/"/g, '""')}"`;
}
