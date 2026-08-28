"use client";

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
  label?: string;
  size?: "sm" | "md";
}

export function Toggle({ checked, onChange, label, size = "sm" }: ToggleProps) {
  const w = size === "sm" ? "w-8" : "w-10";
  const h = size === "sm" ? "h-[18px]" : "h-5";
  const dot = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const translate = size === "sm" ? "translate-x-[14px]" : "translate-x-[20px]";

  return (
    <label className="inline-flex cursor-pointer items-center gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`${w} ${h} relative inline-flex shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500/30 ${
          checked ? "bg-indigo-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`${dot} inline-block transform rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out ${
            checked ? translate : "translate-x-0"
          }`}
        />
      </button>
      {label && (
        <span className="text-xs text-slate-500">{label}</span>
      )}
    </label>
  );
}
