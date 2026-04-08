import type { FieldError } from "react-hook-form";


type FormInputProps = {
  label?: string;
  name: string;
  type?: string;
  placeholder?: string;
  register: any;
  rules?: any;
  error?: FieldError
  maxLength?: number;
};

const FormInput = ({
  label,
  name,
  type = "text",
  placeholder,
  register,
  rules,
  error,
  maxLength,
}: FormInputProps) => {
  return (
    <div className="space-y-1">
      {label && <label className="font-medium">{label}</label>}

      <input
        type={type}
        placeholder={placeholder}
        maxLength={maxLength}
        {...register(name, rules)}
        className={`w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2
          ${
            error
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:ring-black"
          }`}
      />

      {error && (
        <p className="text-red-500 text-sm">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default FormInput;
