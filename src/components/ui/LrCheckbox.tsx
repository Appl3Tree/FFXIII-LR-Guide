import { Check } from 'lucide-react';
import type { ReactNode } from 'react';

interface LrCheckboxProps {
  id: string;
  checked: boolean;
  onChange: () => void;
  label: ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function LrCheckbox({
  id,
  checked,
  onChange,
  label,
  ariaLabel,
  className = '',
}: LrCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={`lr-touch-target inline-flex items-start gap-2.5 cursor-pointer select-none group ${className}`}
    >
      <span className="relative inline-flex items-center justify-center mt-0.5">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-label={ariaLabel}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          data-checked={checked ? 'true' : 'false'}
          className="lr-checkbox-box peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-brass)] group-hover:border-[var(--accent-brass)]"
        >
          {checked && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
        </span>
      </span>
      {label !== null && label !== undefined && (
        <span className={checked ? 'line-through opacity-75' : ''}>{label}</span>
      )}
    </label>
  );
}
