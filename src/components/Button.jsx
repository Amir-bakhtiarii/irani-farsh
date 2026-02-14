import { forwardRef } from "react";

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      disabled = false,
      loading = false,
      fullWidth = false,
      className = "",
      type = "button",
      ...props
    },
    ref
  ) => {
    // تعیین استایل‌های مختلف
    const variants = {
      primary:
        "bg-[#CB1B1B] text-white hover:bg-[#9E1515] focus:ring-[#CB1B1B] focus:ring-opacity-20",
      secondary:
        "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500 focus:ring-opacity-20",
      outline:
        "border border-[#CB1B1B] text-[#CB1B1B] hover:bg-[#CB1B1B] hover:text-white focus:ring-[#CB1B1B] focus:ring-opacity-20",
      ghost:
        "text-gray-700 hover:bg-gray-100 focus:ring-gray-500 focus:ring-opacity-20",
      danger:
        "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 focus:ring-opacity-20",
      success:
        "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 focus:ring-opacity-20",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base",
      xl: "px-8 py-4 text-lg",
    };

    const baseClasses = `
    inline-flex items-center justify-center font-medium rounded-lg
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    ${
      !disabled && !loading
        ? "hover:transform hover:-translate-y-0.5 hover:shadow-lg"
        : ""
    }
  `.trim();

    const combinedClassName = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `.trim();

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={combinedClassName}
        {...props}
      >
        {loading && (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
