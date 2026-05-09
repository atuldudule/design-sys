# Matic App Interface: Design System Sandbox

An interactive, production-ready component sandbox built to demonstrate how static Figma designs translate cleanly into highly performant, state-driven React components. 

Designed with the **2026 Next.js 16 + React 19** stack, this repository serves as the bridge between visual design tokens and local-first robotics app telemetry.

---

## 🛠️ Tech Stack & System Architecture

* **Framework:** Next.js 16 (App Router paradigm)
* **Core Library:** React 19 (Server/Client boundary separation)
* **Styling Engine:** Tailwind CSS (Atomic layout-to-token utility class mapping)
* **Animations:** Framer Motion (GPU-accelerated physical spring micro-interactions)
* **Type Safety:** TypeScript (Strict interface contract enforcing)

---

## 📐 The Design-to-Code Pipeline

To ensure the interface feels cohesive and respects design constraints, Figma properties are programmatically mapped directly to our utility classes:

| Figma Property | Component Prop Value | Coded Style Class (Tailwind) |
| :--- | :--- | :--- |
| **Primary Variant** | `variant="primary"` | `bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20` |
| **Secondary Variant**| `variant="secondary"`| `bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700` |
| **Danger Variant** | `variant="danger"`   | `bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/20` |
| **Size: Small** | `size="sm"`          | `px-3 py-1.5 text-xs rounded-xl` |
| **Size: Medium** | `size="md"`          | `px-5 py-3 text-sm rounded-2xl` |
| **Size: Large** | `size="lg"`          | `px-7 py-4 text-base rounded-[18px]` |

---

## 🧩 Component Documentation

### `<Button />`
Located in `components/Button.tsx`. A highly versatile, modular button engineered to handle everything from standard settings navigation to critical local robotics interrupts.

#### Props API:
```typescript
interface ButtonProps {
  variant?: "primary" | "secondary" | "danger"; 
  size?: "sm" | "md" | "lg";                     
  children: React.ReactNode;                     
  onClick?: () => void;                          
}