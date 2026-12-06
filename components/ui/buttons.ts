/** Shared button class names so every CTA looks consistent. */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-400";

export const btnPrimary = `${base} bg-neon-500 text-ink-950 shadow-[0_0_8px_rgb(85_197_208/0.35),0_0_20px_-6px_rgb(85_197_208/0.3)] hover:-translate-y-0.5 hover:bg-neon-300 hover:shadow-[0_0_10px_rgb(85_197_208/0.5),0_0_28px_-6px_rgb(85_197_208/0.4)]`;

export const btnOutlineLight = `${base} border border-white/30 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-ink-950`;

export const btnOutlineNeon = `${base} border border-neon-500/50 text-neon-300 hover:-translate-y-0.5 hover:border-neon-400 hover:bg-neon-500/10 hover:text-white hover:shadow-[0_0_14px_-4px_rgb(85_197_208/0.35)]`;
