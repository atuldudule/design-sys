"use client"; 

import React from "react";
import { motion } from "framer-motion"; 
import { Map } from "lucide-react"; 

export default function CleanButton() {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }} 
      className="flex flex-row items-center gap-2 px-6 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl text-white font-semibold shadow-lg shadow-indigo-600/20 transition-colors duration-200"
      onClick={() => alert("Beep boop! Command sent over local network. Robot is heading to the Living Room!")}
    >
      <Map className="w-5 h-5" />
      <span className="text-sm">Clean Living Room</span>
    </motion.button>
  );
}