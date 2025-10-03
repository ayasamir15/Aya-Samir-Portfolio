
import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {}

const Badge: React.FC<BadgeProps> = ({ className, ...props }) => {
  const baseClasses = "inline-flex items-center border rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  const variantClasses = "bg-rose-100 text-rose-700 border-transparent hover:bg-rose-100/80";
  
  return (
    <div className={[baseClasses, variantClasses, className].join(' ')} {...props} />
  );
};

export { Badge };
