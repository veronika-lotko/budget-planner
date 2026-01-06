"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils";

export const Header = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Monthly Budget" },
    { href: "/food", label: "Food Tracker" },
  ];

  return (
    <header className="bg-background-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-sm hover:bg-primary-hover transition-colors">
              <span className="text-white font-bold text-lg">BP</span>
            </div>
            <span className="text-xl font-bold text-foreground">Budget Planner</span>
          </Link>

          <nav className="flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150",
                  pathname === item.href
                    ? "bg-primary-light text-primary shadow-sm"
                    : "text-foreground-muted hover:text-foreground hover:bg-background-hover"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
