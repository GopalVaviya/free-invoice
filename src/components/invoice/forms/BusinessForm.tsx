"use client";

import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";
import { Toggle } from "@/components/ui/Toggle";
import { readFileAsDataUrl } from "@/lib/invoice/defaults";
import type { FieldVisibility, Invoice } from "@/lib/invoice/types";
import { getFieldError } from "@/lib/invoice/validation";
import type { ValidationError } from "@/lib/invoice/types";

interface BusinessFormProps {
  invoice: Invoice;
  errors: ValidationError[];
  onUpdate: (field: keyof Invoice["business"], value: string | null) => void;
  onToggle: (field: keyof FieldVisibility) => void;
}

export function BusinessForm({ invoice, errors, onUpdate, onToggle }: BusinessFormProps) {
  const { business } = invoice;
  const vis = invoice.fieldVisibility;

  async function handleLogoChange(file: File | null) {
    if (!file) {
      onUpdate("logo", null);
      return;
    }
    if (!file.type.startsWith("image/")) return;
    if (file.size > 2 * 1024 * 1024) return;
    const dataUrl = await readFileAsDataUrl(file);
    onUpdate("logo", dataUrl);
  }

  return (
    <Section title="Your Business" description="Details shown on the invoice header">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={`sm:col-span-2 ${!vis.businessName ? "opacity-40" : ""}`}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">
              Business Name
            </span>
            <Toggle checked={vis.businessName} onChange={() => onToggle("businessName")} />
          </div>
          {vis.businessName && (
            <Input
              value={business.name}
              onChange={(e) => onUpdate("name", e.target.value)}
              error={getFieldError(errors, "business.name")}
              placeholder="Acme Corp"
            />
          )}
        </div>

        <div className={!vis.businessEmail ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <Toggle checked={vis.businessEmail} onChange={() => onToggle("businessEmail")} />
          </div>
          {vis.businessEmail && (
            <Input
              type="email"
              value={business.email}
              onChange={(e) => onUpdate("email", e.target.value)}
              placeholder="hello@business.com"
            />
          )}
        </div>

        <div className={!vis.businessPhone ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Phone</span>
            <Toggle checked={vis.businessPhone} onChange={() => onToggle("businessPhone")} />
          </div>
          {vis.businessPhone && (
            <Input
              type="tel"
              value={business.phone}
              onChange={(e) => onUpdate("phone", e.target.value)}
              placeholder="+1 234 567 8900"
            />
          )}
        </div>

        <div className={`sm:col-span-2 ${!vis.businessAddress ? "opacity-40" : ""}`}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Street Address</span>
            <Toggle checked={vis.businessAddress} onChange={() => onToggle("businessAddress")} />
          </div>
          {vis.businessAddress && (
            <Input
              value={business.address}
              onChange={(e) => onUpdate("address", e.target.value)}
              placeholder="Street address"
            />
          )}
        </div>

        <div className={!vis.businessCity ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">City</span>
            <Toggle checked={vis.businessCity} onChange={() => onToggle("businessCity")} />
          </div>
          {vis.businessCity && (
            <Input
              value={business.city}
              onChange={(e) => onUpdate("city", e.target.value)}
              placeholder="City"
            />
          )}
        </div>

        <div className={!vis.businessState ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">State / Province</span>
            <Toggle checked={vis.businessState} onChange={() => onToggle("businessState")} />
          </div>
          {vis.businessState && (
            <Input
              value={business.state}
              onChange={(e) => onUpdate("state", e.target.value)}
              placeholder="State / Province"
            />
          )}
        </div>

        <div className={!vis.businessZip ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Postal / ZIP Code</span>
            <Toggle checked={vis.businessZip} onChange={() => onToggle("businessZip")} />
          </div>
          {vis.businessZip && (
            <Input
              value={business.zip}
              onChange={(e) => onUpdate("zip", e.target.value)}
              placeholder="Postal / ZIP Code"
            />
          )}
        </div>

        <div className={!vis.businessCountry ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Country</span>
            <Toggle checked={vis.businessCountry} onChange={() => onToggle("businessCountry")} />
          </div>
          {vis.businessCountry && (
            <Input
              value={business.country}
              onChange={(e) => onUpdate("country", e.target.value)}
              placeholder="Country"
            />
          )}
        </div>

        <div className={!vis.businessWebsite ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Website</span>
            <Toggle checked={vis.businessWebsite} onChange={() => onToggle("businessWebsite")} />
          </div>
          {vis.businessWebsite && (
            <Input
              value={business.website}
              onChange={(e) => onUpdate("website", e.target.value)}
              placeholder="www.yourbusiness.com"
            />
          )}
        </div>

        <div className={!vis.businessLogo ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Business Logo</span>
            <Toggle checked={vis.businessLogo} onChange={() => onToggle("businessLogo")} />
          </div>
          {vis.businessLogo && (
            <div className="flex flex-wrap items-center gap-3">
              {business.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={business.logo}
                  alt="Logo preview"
                  className="h-14 w-14 rounded-lg border border-slate-200 object-contain"
                />
              )}
              <label className="cursor-pointer rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-600 transition-colors hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700">
                {business.logo ? "Change logo" : "Upload logo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleLogoChange(e.target.files?.[0] ?? null)
                  }
                />
              </label>
              {business.logo && (
                <button
                  type="button"
                  onClick={() => onUpdate("logo", null)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove
                </button>
              )}
              <p className="w-full text-xs text-slate-500">PNG or JPG, max 2 MB</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
