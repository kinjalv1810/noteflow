
import type {InputHTMLAttributes} from "react";
import { useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement>{
  label?: string;
  error?: string;
}

const Input = ({
  id,
  label,
  error,
  className,
  ...props
}: InputProps) => {

const generatedId = useId();
const inputId = id || generatedId;
  return (
    <div className="flex flex-col gap-1.5">
    {label &&  <label htmlFor={inputId} className="text-text font-medium text-[13px] leading-5">{label}</label>}
      <input
        {...props}
        id={inputId}
        className={`border-border border rounded-lg px-3 py-2 text-text text-[14px] leading-5 placeholder:text-[#737B8C] focus:outline-none focus:ring-1 focus:ring-primary focus:box-shadow ${error ? "border-danger" : ""} ${className}`}
        aria-invalid={error ? "true":"false"}
        aria-describedby={error ? inputId + "-error" : undefined}
      ></input>
      {error && <span className="text-danger text-[12px] leading-4" id={inputId + "-error"}>{error}</span>}
    </div>
  );
};

export default Input;
