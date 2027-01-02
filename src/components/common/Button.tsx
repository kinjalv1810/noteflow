import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

const variants = {
  primary: "bg-primary text-white hover:opacity-90",
  secondary: "bg-surface text-text border border-border hover:bg-background",
  ghost: "text-text hover:bg-background",
  danger: "bg-danger text-white hover:opacity-90",
};

function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`px-3.5 py-2 rounded-[10px] text-[14px] leading-5 font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export default Button;