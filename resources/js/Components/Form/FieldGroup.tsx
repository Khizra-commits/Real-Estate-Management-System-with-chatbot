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
    <div className={`mb-3 space-y-1 ${className}`}>
      <label
        htmlFor={name}
        className="block text-sm font-sm text-gray-700"
      >
        {labelText}
        {isRequired && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="[&>*:not(span):not(label):not(div)]:text-xs [&>*:not(span):not(label):not(div)]:py-1 [&>*:not(span):not(label):not(div)]:h-8 [&>*:not(span):not(label):not(div)]:rounded-md [&>*:not(span):not(label):not(div)]:border [&>*:not(span):not(label):not(div)]:border-gray-300 [&>*:not(span):not(label):not(div)]:focus:ring-1 [&>*:not(span):not(label):not(div)]:focus:ring-blue-400">
        {children}
      </div>
      {error && (
        <div className="text-sm text-red-600">{error}</div>
      )}
    </div>
  );
}
