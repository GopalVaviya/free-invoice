import {
  clampMoney,
  multiplyMoney,
  percentOf,
  subtractMoney,
  sumMoney,
  toCents,
} from "./money";
import type { Invoice, InvoiceCalculation, InvoiceItem, LineCalculation } from "./types";

export function calculateLineTotal(item: InvoiceItem): number {
  const baseAmount = multiplyMoney(item.quantity, item.unitPrice);
  const afterDiscount = subtractMoney(baseAmount, item.discount);
  const lineTotal = sumMoney(afterDiscount, item.tax);
  return clampMoney(lineTotal);
}

export function calculateLineBase(item: InvoiceItem): number {
  return clampMoney(multiplyMoney(item.quantity, item.unitPrice));
}

export function calculateSubtotal(items: InvoiceItem[]): number {
  return clampMoney(
    items.reduce((sum, item) => sum + toCents(calculateLineBase(item)), 0) /
      100,
  );
}

export function calculateTotalItemDiscount(items: InvoiceItem[]): number {
  return clampMoney(items.reduce((sum, item) => sum + toCents(item.discount), 0) / 100);
}

export function calculateTotalItemTax(items: InvoiceItem[]): number {
  return clampMoney(items.reduce((sum, item) => sum + toCents(item.tax), 0) / 100);
}

export function calculateTax(taxableAmount: number, taxRate: number): number {
  return clampMoney(percentOf(taxableAmount, taxRate));
}

export function calculateGrandTotal(
  subtotal: number,
  totalItemDiscount: number,
  totalItemTax: number,
  invoiceDiscountRate: number,
  taxRate: number,
): number {
  const amountAfterItemDiscount = clampMoney(subtractMoney(subtotal, totalItemDiscount));
  const invoiceDiscount = clampMoney(percentOf(amountAfterItemDiscount, invoiceDiscountRate));
  const taxableAmount = clampMoney(subtractMoney(amountAfterItemDiscount, invoiceDiscount));
  const invoiceTax = calculateTax(taxableAmount, taxRate);
  return clampMoney(sumMoney(taxableAmount, totalItemTax, invoiceTax));
}

export function calculateInvoice(invoice: Invoice): InvoiceCalculation {
  const lines: LineCalculation[] = invoice.items.map((item) => ({
    id: item.id,
    baseAmount: calculateLineBase(item),
    lineTotal: calculateLineTotal(item),
  }));

  const subtotal = calculateSubtotal(invoice.items);
  const totalItemDiscount = calculateTotalItemDiscount(invoice.items);
  const totalItemTax = calculateTotalItemTax(invoice.items);
  const discountRate = invoice.totals.invoiceDiscount || 0;
  const taxRate = invoice.totals.taxRate || 0;

  const amountAfterItemDiscount = clampMoney(subtractMoney(subtotal, totalItemDiscount));
  const invoiceDiscount = clampMoney(percentOf(amountAfterItemDiscount, discountRate));
  const taxableAmount = clampMoney(
    subtractMoney(amountAfterItemDiscount, invoiceDiscount),
  );
  const taxAmount = calculateTax(taxableAmount, taxRate);
  const grandTotal = clampMoney(
    sumMoney(taxableAmount, totalItemTax, taxAmount),
  );

  return {
    lines,
    subtotal,
    totalItemDiscount,
    totalItemTax,
    invoiceDiscount,
    taxableAmount,
    taxAmount,
    grandTotal,
  };
}
