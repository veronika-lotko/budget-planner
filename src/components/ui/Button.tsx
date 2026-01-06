import { cn } from "@/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

// Reusable Button component with variants
export const Button = ({ variant = "primary", size = "md", children, className, ...props }: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover hover:shadow-md focus:ring-primary",
    secondary: "bg-secondary text-white hover:bg-secondary-hover hover:shadow-md focus:ring-secondary",
    danger: "bg-danger text-white hover:bg-danger-hover hover:shadow-md focus:ring-danger",
    ghost: "bg-transparent text-foreground-muted hover:text-foreground hover:bg-background-hover focus:ring-primary",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
};
