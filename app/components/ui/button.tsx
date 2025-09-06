import { ButtonHTMLAttributes, FC, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "default" | "outline" | "secondary" | "destructive";
}

export const Button: FC<ButtonProps> = ({ children, variant = "default", className, ...props }) => {
  const base = "px-4 py-2 rounded-md font-medium transition-colors";
  const variants = {
    default: "bg-green-600 text-white hover:bg-green-700",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
    secondary: "bg-purple-200 text-purple-800 hover:bg-purple-300",
    destructive: "bg-red-600 text-white hover:bg-red-700",
  };
  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
};
