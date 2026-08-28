import type { Invoice, ValidationError, ValidationResult } from "./types";

function isEmpty(value: string): boolean {
  return value.trim().length === 0;
}

function isInvalidNumber(value: number, allowZero = false): boolean {
  if (!Number.isFinite(value)) return true;
  if (allowZero) return value < 0;
  return value <= 0;
}

export function validateInvoice(invoice: Invoice): ValidationResult {
  const errors: ValidationError[] = [];

  if (isEmpty(invoice.invoiceInfo.invoiceNumber)) {
    errors.push({
      field: "invoiceInfo.invoiceNumber",
      message: "Invoice number is required",
    });
  }

  if (isEmpty(invoice.invoiceInfo.invoiceDate)) {
    errors.push({
      field: "invoiceInfo.invoiceDate",
      message: "Invoice date is required",
    });
  }

  if (invoice.items.length === 0) {
    errors.push({ field: "items", message: "Add at least one invoice item" });
  }

  invoice.items.forEach((item, index) => {
    if (isEmpty(item.name)) {
      errors.push({
        field: `items.${index}.name`,
        message: `Item ${index + 1}: name is required`,
      });
    }

    if (isInvalidNumber(item.quantity)) {
      errors.push({
        field: `items.${index}.quantity`,
        message: `Item ${index + 1}: quantity must be greater than 0`,
      });
    }

    if (isInvalidNumber(item.unitPrice, true)) {
      errors.push({
        field: `items.${index}.unitPrice`,
        message: `Item ${index + 1}: price cannot be negative`,
      });
    }

    if (item.tax < 0 || !Number.isFinite(item.tax)) {
      errors.push({
        field: `items.${index}.tax`,
        message: `Item ${index + 1}: tax cannot be negative`,
      });
    }

    if (item.discount < 0 || !Number.isFinite(item.discount)) {
      errors.push({
        field: `items.${index}.discount`,
        message: `Item ${index + 1}: discount cannot be negative`,
      });
    }
  });

  if (
    invoice.totals.invoiceDiscount < 0 ||
    invoice.totals.invoiceDiscount > 100 ||
    !Number.isFinite(invoice.totals.invoiceDiscount)
  ) {
    errors.push({
      field: "totals.invoiceDiscount",
      message: "Invoice discount must be between 0% and 100%",
    });
  }

  if (invoice.totals.taxRate < 0 || !Number.isFinite(invoice.totals.taxRate)) {
    errors.push({
      field: "totals.taxRate",
      message: "Tax rate cannot be negative",
    });
  }

  return { valid: errors.length === 0, errors };
}

export function getFieldError(
  errors: ValidationError[],
  field: string,
): string | undefined {
  return errors.find((error) => error.field === field)?.message;
}
