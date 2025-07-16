import { ComponentProps } from 'react';

interface SelectInputProps extends ComponentProps<'select'> {
  error?: string;
  options: { value: string; label: string }[];
}

export default function SelectInput({
  name,
  error,
  className,
  options = [],
  ...props
}: SelectInputProps) {
  return (
    <select
      id={name}
      name={name}
      {...props}
      className={`form-select w-full focus:outline-none focus:ring-1 focus:ring-[#0082BE] focus:border-[#0082BE] border-gray-300 rounded ${
        error ? 'border-red-400 focus:border-red-400 focus:ring-red-400' : ''
      }`}
    >
      {options?.map(({ value, label }, index) => (
        <option key={index} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
