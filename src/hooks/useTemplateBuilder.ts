"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createDefaultCustomTemplate,
  createDefaultTableLabels,
  createEmptyItem,
  exportCustomTemplateAsJson,
  generateId,
  importCustomTemplateFromJson,
  loadCustomTemplate,
  saveCustomTemplate,
} from "@/lib/invoice/defaults";
import type {
  CustomTemplateConfig,
  TemplateElement,
  TemplateElementType,
  TemplateTableBlock,
  TemplateTextBlock,
  TextAlignment,
} from "@/lib/invoice/types";

export function useTemplateBuilder() {
  const [config, setConfig] = useState<CustomTemplateConfig>(createDefaultCustomTemplate);
  const [hydrated, setHydrated] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Hydrate on mount
  useEffect(() => {
    const saved = loadCustomTemplate();
    if (saved) {
      setConfig(saved);
    }
    setHydrated(true);
  }, []);

  // Auto-save on changes once hydrated
  useEffect(() => {
    if (!hydrated) return;
    saveCustomTemplate(config);
  }, [config, hydrated]);

  const updateName = useCallback((name: string) => {
    setConfig((prev) => ({ ...prev, name, updatedAt: new Date().toISOString() }));
  }, []);

  const updateDimensions = useCallback((width: number, height: number) => {
    setConfig((prev) => ({
      ...prev,
      width: Math.max(50, Math.min(1000, width)),
      height: Math.max(50, Math.min(1000, height)),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const setBackgroundImage = useCallback((dataUrl: string | null) => {
    setConfig((prev) => ({
      ...prev,
      backgroundImage: dataUrl,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const setBackgroundColor = useCallback((color: string) => {
    setConfig((prev) => ({
      ...prev,
      backgroundColor: color,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const setTextColor = useCallback((color: string) => {
    setConfig((prev) => ({
      ...prev,
      textColor: color,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const setAccentColor = useCallback((color: string) => {
    setConfig((prev) => ({
      ...prev,
      accentColor: color,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const setPdfFilename = useCallback((pdfFilename: string) => {
    setConfig((prev) => ({
      ...prev,
      pdfFilename,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  // Text Blocks Management
  const addTextBlock = useCallback(
    (alignment: TextAlignment = "left", label: string = "New Text", content: string = "") => {
      const newBlock: TemplateTextBlock = {
        id: generateId(),
        label,
        content: content || "Enter text here...",
        alignment,
        fontSize: 16,
        fontWeight: "normal",
        color: "#0f172a",
      };
      setConfig((prev) => ({
        ...prev,
        textBlocks: [...prev.textBlocks, newBlock],
        updatedAt: new Date().toISOString(),
      }));
    },
    [],
  );

  const updateTextBlock = useCallback(
    (id: string, updates: Partial<TemplateTextBlock>) => {
      setConfig((prev) => ({
        ...prev,
        textBlocks: prev.textBlocks.map((b) => (b.id === id ? { ...b, ...updates } : b)),
        updatedAt: new Date().toISOString(),
      }));
    },
    [],
  );

  const removeTextBlock = useCallback((id: string) => {
    setConfig((prev) => ({
      ...prev,
      textBlocks: prev.textBlocks.filter((b) => b.id !== id),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const moveTextBlock = useCallback((id: string, direction: "up" | "down") => {
    setConfig((prev) => {
      const index = prev.textBlocks.findIndex((b) => b.id === id);
      if (index < 0) return prev;
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.textBlocks.length) return prev;

      const updated = [...prev.textBlocks];
      const [item] = updated.splice(index, 1);
      updated.splice(targetIndex, 0, item);
      return {
        ...prev,
        textBlocks: updated,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  // Table Blocks Management
  const addTableBlock = useCallback((alignment: TextAlignment = "center") => {
    const newTable: TemplateTableBlock = {
      id: generateId(),
      alignment,
      columns: ["Item", "Qty", "Price", "Total"],
    };
    setConfig((prev) => ({
      ...prev,
      tableBlocks: [...prev.tableBlocks, newTable],
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const removeTableBlock = useCallback((id: string) => {
    setConfig((prev) => ({
      ...prev,
      tableBlocks: prev.tableBlocks.filter((t) => t.id !== id),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateTableBlock = useCallback(
    (id: string, updates: Partial<TemplateTableBlock>) => {
      setConfig((prev) => ({
        ...prev,
        tableBlocks: prev.tableBlocks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        updatedAt: new Date().toISOString(),
      }));
    },
    [],
  );

  // Dynamic Elements Management (Textbox, Image, Table)
  const addElement = useCallback(
    (type: TemplateElementType, alignment: TextAlignment = "left") => {
      const id = generateId();
      let newElement: TemplateElement;

      if (type === "textbox") {
        newElement = {
          id,
          type: "textbox",
          alignment,
          content: "Sample Text",
          fontSize: 16,
          fontWeight: "normal",
          color: "#0f172a",
        };
      } else if (type === "image") {
        newElement = {
          id,
          type: "image",
          alignment,
          imageUrl: null,
          width: 140,
        };
      } else if (type === "table") {
        newElement = {
          id,
          type: "table",
          alignment: alignment === "left" ? "center" : alignment,
          columns: ["Item Description", "Qty", "Rate", "Amount"],
          tableTitle: "",
          items: [createEmptyItem()],
          tableLabels: createDefaultTableLabels(),
          fieldVisibility: {
            itemTax: false,
            itemDiscount: false,
          },
        };
      } else {
        newElement = {
          id,
          type: "subtotal",
          alignment: alignment || "right",
        };
      }

      setConfig((prev) => {
        const elements = prev.elements || [];
        const subtotalIndex = elements.findIndex((el) => el.type === "subtotal");
        let updated: TemplateElement[];
        if (subtotalIndex >= 0 && type !== "subtotal") {
          updated = [...elements];
          updated.splice(subtotalIndex, 0, newElement);
        } else {
          updated = [...elements, newElement];
        }
        return {
          ...prev,
          elements: updated,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [],
  );

  const updateElement = useCallback(
    (id: string, updates: Partial<TemplateElement>) => {
      setConfig((prev) => ({
        ...prev,
        elements: (prev.elements || []).map((el) =>
          el.id === id ? { ...el, ...updates } : el
        ),
        updatedAt: new Date().toISOString(),
      }));
    },
    [],
  );

  const removeElement = useCallback((id: string) => {
    setConfig((prev) => ({
      ...prev,
      elements: (prev.elements || []).filter(
        (el) => el.id !== id || el.type === "subtotal"
      ),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const moveElement = useCallback((id: string, direction: "up" | "down") => {
    setConfig((prev) => {
      const elements = prev.elements || [];
      const index = elements.findIndex((el) => el.id === id);
      if (index < 0) return prev;
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= elements.length) return prev;

      const updated = [...elements];
      const [item] = updated.splice(index, 1);
      updated.splice(targetIndex, 0, item);
      return {
        ...prev,
        elements: updated,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const moveToPosition = useCallback((id: string, pos: "top" | "bottom") => {
    setConfig((prev) => {
      const elements = prev.elements || [];
      const index = elements.findIndex((el) => el.id === id);
      if (index < 0) return prev;
      const updated = [...elements];
      const [item] = updated.splice(index, 1);
      if (pos === "top") {
        updated.unshift(item);
      } else {
        updated.push(item);
      }
      return {
        ...prev,
        elements: updated,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const duplicateElement = useCallback((id: string) => {
    setConfig((prev) => {
      const elements = prev.elements || [];
      const index = elements.findIndex((el) => el.id === id);
      if (index < 0) return prev;
      const target = elements[index];
      const cloned: TemplateElement = {
        ...target,
        id: generateId(),
        label: target.label ? `${target.label} (Copy)` : undefined,
        tableTitle: target.tableTitle ? `${target.tableTitle} (Copy)` : undefined,
        items: target.items ? target.items.map((it) => ({ ...it, id: generateId() })) : undefined,
        tableLabels: target.tableLabels ? { ...target.tableLabels } : undefined,
        fieldVisibility: target.fieldVisibility ? { ...target.fieldVisibility } : undefined,
      };
      const updated = [...elements];
      updated.splice(index + 1, 0, cloned);
      return {
        ...prev,
        elements: updated,
        updatedAt: new Date().toISOString(),
      };
    });
    setSaveStatus("Element duplicated");
    setTimeout(() => setSaveStatus(null), 2000);
  }, []);

  const loadPreset = useCallback((presetConfig: CustomTemplateConfig) => {
    const loaded: CustomTemplateConfig = {
      ...presetConfig,
      id: generateId(),
      elements: (presetConfig.elements || []).map((el) => ({
        ...el,
        id: generateId(),
        items: el.items ? el.items.map((it) => ({ ...it, id: generateId() })) : undefined,
      })),
      updatedAt: new Date().toISOString(),
    };
    setConfig(loaded);
    saveCustomTemplate(loaded);
    setSaveStatus(`Loaded preset: ${presetConfig.name}`);
    setTimeout(() => setSaveStatus(null), 3000);
  }, []);

  const resetConfig = useCallback(() => {
    const fresh = createDefaultCustomTemplate();
    setConfig(fresh);
    saveCustomTemplate(fresh);
    setSaveStatus("Reset to default layout");
    setTimeout(() => setSaveStatus(null), 3000);
  }, []);

  const handleExport = useCallback(() => {
    exportCustomTemplateAsJson(config);
    setSaveStatus("Template exported successfully!");
    setTimeout(() => setSaveStatus(null), 3000);
  }, [config]);

  const handleImport = useCallback(async (file: File) => {
    try {
      const imported = await importCustomTemplateFromJson(file);
      setConfig(imported);
      saveCustomTemplate(imported);
      setSaveStatus("Template imported successfully!");
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to import template JSON");
    }
  }, []);

  return {
    config,
    hydrated,
    saveStatus,
    updateName,
    updateDimensions,
    setBackgroundImage,
    setBackgroundColor,
    setTextColor,
    setAccentColor,
    setPdfFilename,
    addTextBlock,
    updateTextBlock,
    removeTextBlock,
    moveTextBlock,
    addTableBlock,
    removeTableBlock,
    addElement,
    updateElement,
    removeElement,
    duplicateElement,
    moveElement,
    moveToPosition,
    resetConfig,
    loadPreset,
    handleExport,
    handleImport,
    setConfig,
  };
}

