# Design Sys: Design System Sandbox

An interactive, production-ready component sandbox built to demonstrate how static Figma designs translate cleanly into highly performant, state-driven React components. 
...

## 🚀 Getting Started Locally

1. **Clone and Navigate to the Repository:**
   ```bash
   git clone [https://github.com/your-username/design-sys.git](https://github.com/your-username/design-sys.git)
   cd design-sys
   ---

## Step 3: Update Visual Display Names

Let's change the header text in your app so it displays **"Design Sys"** instead of "matic" or "matic-interface".

### A. `app/page.tsx`
Open `app/page.tsx` and change the text in your header container (around line 20) from `"matic"` to `"Design Sys"`:

```tsx
        {/* Logo and Device Status */}
        <div className="space-y-3 w-full">
          <div className="flex justify-between items-center px-1">
            <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
              Design Sys
            </h1>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-wider">
              Local CV Active
            </span>
          </div>
          <p className="text-xs text-neutral-500 text-left leading-relaxed">
            Autonomous vacuum & mop. Private local system monitoring.
          </p>
        </div>