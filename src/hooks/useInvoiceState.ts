"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { calculateInvoice } from "@/lib/invoice/calculations";
import {
  clearStoredInvoice,
  createDefaultInvoice,
  createEmptyItem,
  generateId,
  loadCustomTemplate,
  loadInvoice,
  saveInvoice,
} from "@/lib/invoice/defaults";
import type {
  CustomTemplateConfig,
  FieldVisibility,
  Invoice,
  InvoiceItem,
  InvoiceTemplate,
  TableLabels,
} from "@/lib/invoice/types";

function getInitialInvoice(): Invoice {
  if (typeof window === "undefined") return createDefaultInvoice();
  return loadInvoice() ?? createDefaultInvoice();
}

export function useInvoiceState() {
  const [invoice, setInvoice] = useState<Invoice>(createDefaultInvoice);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // localStorage hydration must run after mount to avoid SSR mismatch
    /* eslint-disable react-hooks/set-state-in-effect -- one-time client hydration */
    setInvoice(getInitialInvoice());
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveInvoice(invoice);
  }, [invoice, hydrated]);

  const calculation = useMemo(() => calculateInvoice(invoice), [invoice]);

  const updateBusiness = useCallback(
    (field: keyof Invoice["business"], value: string | null) => {
      setInvoice((prev) => ({
        ...prev,
        business: { ...prev.business, [field]: value },
      }));
    },
    [],
  );

  const updateCustomer = useCallback(
    (field: keyof Invoice["customer"], value: string) => {
      setInvoice((prev) => ({
        ...prev,
        customer: { ...prev.customer, [field]: value },
      }));
    },
    [],
  );

  const updateInvoiceInfo = useCallback(
    (field: keyof Invoice["invoiceInfo"], value: string) => {
      setInvoice((prev) => ({
        ...prev,
        invoiceInfo: { ...prev.invoiceInfo, [field]: value },
      }));
    },
    [],
  );

  const updateTotals = useCallback(
    (field: keyof Invoice["totals"], value: number) => {
      setInvoice((prev) => ({
        ...prev,
        totals: { ...prev.totals, [field]: value },
      }));
    },
    [],
  );

  const updateAdditional = useCallback(
    (field: keyof Invoice["additional"], value: string | null) => {
      setInvoice((prev) => ({
        ...prev,
        additional: { ...prev.additional, [field]: value },
      }));
    },
    [],
  );

  const setTemplate = useCallback((template: InvoiceTemplate) => {
    setInvoice((prev) => {
      const customConfig =
        template === "custom"
          ? prev.customConfig || loadCustomTemplate() || undefined
          : prev.customConfig;
      return { ...prev, template, customConfig };
    });
  }, []);

  const setCustomConfig = useCallback((config: CustomTemplateConfig) => {
    setInvoice((prev) => ({
      ...prev,
      customConfig: config,
    }));
  }, []);

  const toggleFieldVisibility = useCallback(
    (field: keyof FieldVisibility) => {
      setInvoice((prev) => ({
        ...prev,
        fieldVisibility: {
          ...prev.fieldVisibility,
          [field]: !prev.fieldVisibility[field],
        },
      }));
    },
    [],
  );

  const updateTableLabel = useCallback(
    (field: keyof TableLabels, value: string) => {
      setInvoice((prev) => ({
        ...prev,
        tableLabels: {
          ...prev.tableLabels,
          [field]: value,
        },
      }));
    },
    [],
  );

  const setTableLabels = useCallback((labels: TableLabels) => {
    setInvoice((prev) => ({
      ...prev,
      tableLabels: labels,
    }));
  }, []);

  const updateItem = useCallback(
    (id: string, field: keyof InvoiceItem, value: string | number) => {
      setInvoice((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === id ? { ...item, [field]: value } : item,
        ),
      }));
    },
    [],
  );

  const addItem = useCallback(() => {
    setInvoice((prev) => ({
      ...prev,
      items: [...prev.items, createEmptyItem()],
    }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setInvoice((prev) => {
      if (prev.items.length <= 1) return prev;
      return { ...prev, items: prev.items.filter((item) => item.id !== id) };
    });
  }, []);

  const duplicateItem = useCallback((id: string) => {
    setInvoice((prev) => {
      const source = prev.items.find((item) => item.id === id);
      if (!source) return prev;
      const copy: InvoiceItem = { ...source, id: generateId() };
      const index = prev.items.findIndex((item) => item.id === id);
      const items = [...prev.items];
      items.splice(index + 1, 0, copy);
      return { ...prev, items };
    });
  }, []);

  const resetInvoice = useCallback(() => {
    clearStoredInvoice();
    setInvoice(createDefaultInvoice());
  }, []);

  const clearStoredData = useCallback(() => {
    clearStoredInvoice();
  }, []);

  return {
    invoice,
    calculation,
    hydrated,
    updateBusiness,
    updateCustomer,
    updateInvoiceInfo,
    updateTotals,
    updateAdditional,
    setTemplate,
    setCustomConfig,
    toggleFieldVisibility,
    updateTableLabel,
    setTableLabels,
    updateItem,
    addItem,
    removeItem,
    duplicateItem,
    resetInvoice,
    clearStoredData,
  };
}
