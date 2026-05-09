"use client";

import React from "react";
import { motion } from "framer-motion";

// 1. This list tells the computer exactly what "knobs" our button has
interface ButtonProps {
  variant?: "primary" | "secondary" | "danger"; // Color choices
  size?: "sm" | "md" | "lg";                     // Size choices
  children: React.ReactNode;                     // The text inside the button
  onClick?: () => void;                          // What happens when clicked
}// 2. The Color Dictionary
const variantStyles = {
  primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20",
  secondary: "bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700",
  danger: "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/20",
};

// 3. The Size Dictionary
const sizeStyles = {
  sm: "px-3 py-1.5 text-xs rounded-xl",
  md: "px-5 py-3 text-sm rounded-2xl",
  lg: "px-7 py-4 text-base rounded-[18px]",
};// 4. The Master Button Component
export default function Button({
  variant = "primary", // Default color if not specified
  size = "md",         // Default size if not specified
  children,
  onClick,
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }} // Gentle physical spring bounce
      onClick={onClick}
      // We combine standard styles with whatever variants are passed in!
      className={`
        flex items-center justify-center font-semibold transition-all duration-200 active:scale-95
        ${variantStyles[variant]} 
        ${sizeStyles[size]}
      `}
    >
      {children}
    </motion.button>
  );
}