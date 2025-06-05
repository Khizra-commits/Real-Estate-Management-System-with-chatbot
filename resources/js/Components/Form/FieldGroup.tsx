interface FieldGroupProps {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export default function FieldGroup({
  label,
  name,
  error,
  children,
  className = ''
}: FieldGroupProps) {
  const isRequired = label?.endsWith('*') ?? false;
  const labelText = isRequired ? label.slice(0, -1) : label ?? '';


  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700"
      >
        {labelText}
        {isRequired && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="mt-1">{children}</div>
      {error && (
        <div className="mt-1 text-sm text-red-600">{error}</div>
      )}
    </div>
  );
}
