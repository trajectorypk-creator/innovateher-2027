'use client';

export function Field({ label, hint, error, required, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      {label && (
        <span className="label">
          {label} {required && <span className="text-rose-400">*</span>}
        </span>
      )}
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

export function TextInput({ label, hint, error, required, className = '', ...props }) {
  return (
    <Field label={label} hint={hint} error={error} required={required} className={className}>
      <input
        {...props}
        className={`input ${error ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/25' : ''}`}
      />
    </Field>
  );
}

export function SelectInput({ label, hint, error, required, className = '', children, ...props }) {
  return (
    <Field label={label} hint={hint} error={error} required={required} className={className}>
      <select
        {...props}
        className={`input appearance-none bg-obsidian ${error ? 'border-rose-500/70' : ''}`}
      >
        {children}
      </select>
    </Field>
  );
}

export function Checkbox({ checked, onChange, children, error }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 flex-none accent-amber-500"
      />
      <span>
        {children}
        {error && <span className="field-error">{error}</span>}
      </span>
    </label>
  );
}
