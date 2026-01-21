import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "whatsapp";
  children: React.ReactNode;
}

export default function Button({ 
  variant = "primary", 
  children, 
  className = "",
  ...props 
}: ButtonProps) {
  const baseStyles = "px-6 py-3 rounded-lg font-bold transition-all duration-200";
  
  const variants = {
    primary: "bg-primary-pink text-white hover:bg-primary-pink/90 shadow-md",
    secondary: "bg-white text-primary-dark border-2 border-primary-dark hover:bg-gray-50",
    whatsapp: "bg-primary-cyan text-white hover:bg-primary-cyan/90 shadow-md",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
