import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none btn-modern';

    const variantClasses = {
      primary: 'text-white hover:shadow-lg focus:ring-2 focus:ring-purple-500/50 border border-transparent transition-all',
      secondary: 'bg-white/5 text-white hover:bg-white/10 focus:ring-2 focus:ring-purple-500/50 border border-white/10 hover:border-purple-500/30 backdrop-blur-sm',
      danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-2 focus:ring-red-500/50 border border-transparent',
      ghost: 'bg-transparent text-gray-300 hover:text-white hover:bg-white/5 focus:ring-2 focus:ring-purple-500/50 border border-transparent'
    };

    const sizeClasses = {
      sm: 'h-10 px-4 text-sm rounded-xl',
      md: 'h-12 px-6 py-2 rounded-xl',
      lg: 'h-14 px-8 text-lg rounded-xl'
    };

    const buttonStyle = variant === 'primary' && !loading ? {
      background: 'linear-gradient(135deg, #6a329f 0%, #8e7cc3 100%)',
    } : undefined;

    return (
      <button
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          loading && 'opacity-75 cursor-not-allowed',
          className
        )}
        style={buttonStyle}
        ref={ref}
        {...props}
        disabled={loading || props.disabled}
      >
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };