import { db } from "@/db/database";
import { getSupabaseConfigStatus, supabase } from "@/lib/supabase";
import type { Outlet, Sale } from "@/types";

export async function loadMerchantOutlets(
  merchantId: string,
  currency: string,
  taxRate: number,
): Promise<Outlet[]> {
  if (!getSupabaseConfigStatus().isConfigured) {
    const outlets = await db.outlets
      .where("merchantId")
      .equals(merchantId)
      .toArray();
    const normalizedOutlets = outlets.map((outlet) => ({
      ...outlet,
      currency,
      taxRate: outlet.taxRate ?? taxRate,
    }));
    await db.outlets.bulkPut(normalizedOutlets);
    return normalizedOutlets;
  }

  const { data, error } = await supabase
    .from("outlets")
    .select("*")
    .eq("merchant_id", merchantId);
  if (error) throw error;

  const mismatchedOutletIds = (data ?? [])
    .filter((row) => row.currency !== currency)
    .map((row) => row.id);
  if (mismatchedOutletIds.length) {
    const { data: updatedRows, error: updateError } = await supabase
      .from("outlets")
      .update({ currency })
      .in("id", mismatchedOutletIds)
      .select("id");
    if (updateError) throw updateError;
    if ((updatedRows ?? []).length !== mismatchedOutletIds.length) {
      throw new Error(
        "Merchant currency could not be applied to every outlet. Save merchant settings again.",
      );
    }
  }

  const outlets = (data ?? []).map((row): Outlet => ({
    id: row.id,
    merchantId: row.merchant_id,
    outletCode: row.outlet_code ?? undefined,
    name: row.name,
    address: row.address,
    phone: row.phone ?? undefined,
    logo: row.logo ?? undefined,
    currency,
    taxRate: Number(row.tax_rate ?? taxRate),
    pin: "",
    isActive: row.is_active,
    taxEnabled: row.tax_enabled ?? true,
    receiptFooter: row.receipt_footer ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    syncStatus: "synced",
  }));
  await db.outlets.bulkPut(outlets);
  return outlets;
}

export async function loadCompletedMerchantSales(
  outletIds: string[],
  from: string,
): Promise<Sale[]> {
  if (!outletIds.length) return [];

  let sales: Sale[];
  if (getSupabaseConfigStatus().isConfigured) {
    sales = [];
    for (let offset = 0; ; offset += 500) {
      const { data, error } = await supabase
        .from("sales")
        .select("*")
        .in("outlet_id", outletIds)
        .eq("status", "completed")
        .gte("created_at", from)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .range(offset, offset + 499);
      if (error) throw error;

      const page = (data ?? []).map(mapSupabaseSale);
      sales.push(...page);
      await db.sales.bulkPut(page);
      if (page.length < 500) break;
    }
  } else {
    sales = await db.sales
      .where("outletId")
      .anyOf(outletIds)
      .filter(
        (sale) => sale.createdAt >= from && sale.status === "completed",
      )
      .toArray();
  }

  return sales.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function mapSupabaseSale(row: any): Sale {
  return {
    id: row.id,
    outletId: row.outlet_id,
    receiptNumber: row.receipt_number,
    items: row.items ?? [],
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
    syncStatus: "synced",
  };
}
