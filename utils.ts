
import { Project, Category } from './types';

export function filterProjects(projects: Project[], filter: Category, query: string): Project[] {
  const base = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const q = query.trim().toLowerCase();
  if (!q) return base;
  return base.filter(
    (p) => p.title.toLowerCase().includes(q) || p.tools.join(" ").toLowerCase().includes(q)
  );
}

interface ButtonVariantsProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
}

export const buttonVariants = ({
  variant = 'primary',
  size = 'default',
  className,
}: ButtonVariantsProps): string => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white";

  const variantClasses = {
    primary: "bg-rose-600 text-white hover:bg-rose-700",
    secondary: "bg-rose-100 text-rose-900 hover:bg-rose-200",
    outline: "border border-rose-200 bg-transparent text-rose-700 hover:bg-rose-50",
    ghost: "text-rose-700 hover:text-rose-900 hover:bg-rose-50",
  };

  const sizeClasses = {
    default: "h-10 py-2 px-4",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  };

  return [baseClasses, variantClasses[variant], sizeClasses[size], className]
    .filter(Boolean)
    .join(" ");
};
