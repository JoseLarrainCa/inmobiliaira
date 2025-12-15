import React from 'react';

interface InputProps {
  type?: 'text' | 'email' | 'tel' | 'textarea';
  name: string;
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  className?: string;
  rows?: number;
}

const Input: React.FC<InputProps> = ({
  type = 'text',
  name,
  label,
  placeholder,
  value,
  onChange,
  required = false,
  className = '',
  rows = 4,
}) => {
  const baseStyles = 'w-full bg-transparent border-b border-charcoal/20 py-3 px-0 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-accent-primary transition-colors duration-300';
  
  return (
    <div className={`mb-6 ${className}`}>
      <label htmlFor={name} className="block text-xs uppercase tracking-extra-wide text-charcoal/60 mb-2">
        {label} {required && <span className="text-accent-primary">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          rows={rows}
          className={`${baseStyles} resize-none`}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={baseStyles}
        />
      )}
    </div>
  );
};

export default Input;



