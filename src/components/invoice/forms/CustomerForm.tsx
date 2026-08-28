"use client";

import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";
import { Toggle } from "@/components/ui/Toggle";
import type { FieldVisibility, Invoice } from "@/lib/invoice/types";
import { getFieldError } from "@/lib/invoice/validation";
import type { ValidationError } from "@/lib/invoice/types";

interface CustomerFormProps {
  invoice: Invoice;
  errors: ValidationError[];
  onUpdate: (field: keyof Invoice["customer"], value: string) => void;
  onToggle: (field: keyof FieldVisibility) => void;
}

export function CustomerForm({ invoice, errors, onUpdate, onToggle }: CustomerFormProps) {
  const { customer } = invoice;
  const vis = invoice.fieldVisibility;

  return (
    <Section title="Customer" description="Who you're billing">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={`sm:col-span-2 ${!vis.customerName ? "opacity-40" : ""}`}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">
              Customer Name
            </span>
            <Toggle checked={vis.customerName} onChange={() => onToggle("customerName")} />
          </div>
          {vis.customerName && (
            <Input
              value={customer.name}
              onChange={(e) => onUpdate("name", e.target.value)}
              error={getFieldError(errors, "customer.name")}
              placeholder="Client or company name"
            />
          )}
        </div>

        <div className={!vis.customerEmail ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <Toggle checked={vis.customerEmail} onChange={() => onToggle("customerEmail")} />
          </div>
          {vis.customerEmail && (
            <Input
              type="email"
              value={customer.email}
              onChange={(e) => onUpdate("email", e.target.value)}
              placeholder="client@email.com"
            />
          )}
        </div>

        <div className={!vis.customerPhone ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Phone</span>
            <Toggle checked={vis.customerPhone} onChange={() => onToggle("customerPhone")} />
          </div>
          {vis.customerPhone && (
            <Input
              type="tel"
              value={customer.phone}
              onChange={(e) => onUpdate("phone", e.target.value)}
            />
          )}
        </div>

        <div className={`sm:col-span-2 ${!vis.customerAddress ? "opacity-40" : ""}`}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Billing / Street Address</span>
            <Toggle checked={vis.customerAddress} onChange={() => onToggle("customerAddress")} />
          </div>
          {vis.customerAddress && (
            <Input
              value={customer.address}
              onChange={(e) => onUpdate("address", e.target.value)}
              placeholder="Street address"
            />
          )}
        </div>

        <div className={!vis.customerCity ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">City</span>
            <Toggle checked={vis.customerCity} onChange={() => onToggle("customerCity")} />
          </div>
          {vis.customerCity && (
            <Input
              value={customer.city}
              onChange={(e) => onUpdate("city", e.target.value)}
              placeholder="City"
            />
          )}
        </div>

        <div className={!vis.customerState ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">State / Province</span>
            <Toggle checked={vis.customerState} onChange={() => onToggle("customerState")} />
          </div>
          {vis.customerState && (
            <Input
              value={customer.state}
              onChange={(e) => onUpdate("state", e.target.value)}
              placeholder="State / Province"
            />
          )}
        </div>

        <div className={!vis.customerZip ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Postal / ZIP Code</span>
            <Toggle checked={vis.customerZip} onChange={() => onToggle("customerZip")} />
          </div>
          {vis.customerZip && (
            <Input
              value={customer.zip}
              onChange={(e) => onUpdate("zip", e.target.value)}
              placeholder="Postal / ZIP Code"
            />
          )}
        </div>

        <div className={!vis.customerCountry ? "opacity-40" : ""}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Country</span>
            <Toggle checked={vis.customerCountry} onChange={() => onToggle("customerCountry")} />
          </div>
          {vis.customerCountry && (
            <Input
              value={customer.country}
              onChange={(e) => onUpdate("country", e.target.value)}
              placeholder="Country"
            />
          )}
        </div>
      </div>
    </Section>
  );
}
