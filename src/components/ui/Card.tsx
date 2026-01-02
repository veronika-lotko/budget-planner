import { cn } from "@/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

// Reusable Card component for content containers
export const Card = ({ children, className, padding = "md" }: CardProps) => {
  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div className={cn("bg-white rounded-xl shadow-sm border border-gray-100", paddings[padding], className)}>
      {children}
    </div>
  );
};

// Card Header subcomponent
export const CardHeader = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <div className={cn("mb-4", className)}>{children}</div>;
};

// Card Title subcomponent
export const CardTitle = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <h3 className={cn("text-lg font-semibold text-gray-900", className)}>{children}</h3>;
};

// Card Content subcomponent
export const CardContent = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <div className={cn(className)}>{children}</div>;
};
