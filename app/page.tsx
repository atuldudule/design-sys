"use client";
import Button from "../components/Button";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[#08080c] p-6 overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      {/* Decorative Blur Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Design System Container Card */}
      <div className="relative z-10 flex flex-col gap-6 bg-zinc-950/80 border border-zinc-900/80 p-8 rounded-[32px] shadow-2xl backdrop-blur-md max-w-md w-full">
        
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Component System</h1>
          <p className="text-xs text-neutral-500 mt-1">Interactive state test-bed</p>
        </div>

        <div className="w-full h-[1px] bg-zinc-900" />

        {/* --- SHOWCASE GRID --- */}
        <div className="flex flex-col gap-4">
          
          {/* Row 1: Primary Variants */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Primary Actions</span>
            <div className="flex items-center gap-2">
              <Button variant="primary" size="sm">Small Action</Button>
              <Button variant="primary" size="md">Clean Map</Button>
            </div>
          </div>

          {/* Row 2: Secondary Variant */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Secondary Options</span>
            <Button variant="secondary" size="md" onClick={() => alert("Opening settings...")}>
              Configure Docking Station
            </Button>
          </div>

          {/* Row 3: Danger/Critical Variant */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Emergency</span>
            <Button variant="danger" size="lg" onClick={() => alert("EMERGENCY STOP TRIGGERED!")}>
              HALT ROBOT
            </Button>
          </div>

        </div>
      </div>
    </main>
  );
}