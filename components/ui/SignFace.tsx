import type { SignLook } from "@/lib/data";

/** Panel background behind each sign style. */
export const faceBg: Record<SignLook, string> = {
  "gold-3d": "bg-linear-to-b from-[#3d4043] to-[#121314]",
  steel: "bg-linear-to-b from-[#45494d] to-[#151617]",
  "neon-script": "bg-linear-to-b from-[#1d0b1a] to-[#070307]",
  "neon-cyan": "bg-linear-to-b from-[#0b1d22] to-[#030809]",
  clinic: "bg-linear-to-b from-[#eef3f4] to-[#c3cfd1]",
  grand: "bg-linear-to-b from-[#3c3f43] to-[#141516]",
  "red-box": "bg-linear-to-b from-[#2a2c2f] to-[#0e0f10]",
  halo: "bg-linear-to-b from-[#1c2022] to-[#060708]",
  glow: "bg-linear-to-b from-[#1a1c1e] to-[#060707]",
};

/**
 * Illuminated sign lettering in one of several real-world signage styles.
 * Sizes use cqw, so the parent must be a container (@container class): the word always fits its panel.
 */
export default function SignFace({ sign, look, scale = 1 }: { sign: string; look: SignLook; scale?: number }) {
  if (scale !== 1) {
    return (
      <span className="inline-block" style={{ transform: `scale(${scale})` }}>
        <SignFace sign={sign} look={look} />
      </span>
    );
  }
  const base = "font-display font-black leading-none whitespace-nowrap select-none";
  switch (look) {
    case "gold-3d":
      return (
        <span
          className={`${base} text-[15cqw] text-[#f2b632]`}
          style={{
            textShadow:
              "0 1px 0 #d39a1a, 0 2px 0 #b88310, 0 3px 0 #9c6d0c, 0 4px 0 #7f5808, 0 12px 18px rgb(0 0 0 / 0.6)",
          }}
        >
          {sign}
        </span>
      );
    case "steel":
      return (
        <span
          className={`${base} bg-linear-to-b from-white via-zinc-300 to-zinc-500 bg-clip-text text-[11cqw] tracking-[0.16em] text-transparent`}
          style={{ filter: "drop-shadow(0 6px 8px rgb(0 0 0 / 0.55))" }}
        >
          {sign}
        </span>
      );
    case "neon-script":
      return (
        <span
          className="select-none font-serif text-[22cqw] font-bold italic leading-none text-[#ffe0f7]"
          style={{
            textShadow: "0 0 3px #fff, 0 0 10px #ff5cd9, 0 0 22px #ff2fc8, 0 0 40px rgb(192 16 154 / 0.7)",
          }}
        >
          {sign}
        </span>
      );
    case "neon-cyan":
      return (
        <span
          className="select-none font-serif text-[20cqw] font-bold italic leading-none text-[#e0fbfd]"
          style={{
            textShadow: "0 0 3px #fff, 0 0 10px #72d6df, 0 0 22px #55c5d0, 0 0 40px rgb(58 166 177 / 0.7)",
          }}
        >
          {sign}
        </span>
      );
    case "clinic":
      return (
        <span
          className={`${base} text-[16cqw] tracking-[0.06em] text-[#12424a]`}
          style={{ textShadow: "0 2px 0 #fff, 0 6px 10px rgb(0 0 0 / 0.25)" }}
        >
          {sign}
        </span>
      );
    case "grand": {
      const [first, ...rest] = sign.split(" ");
      return (
        <span
          className={`${base} flex flex-col items-center bg-linear-to-b from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent`}
          style={{ filter: "drop-shadow(0 6px 8px rgb(0 0 0 / 0.55))" }}
        >
          <span className="text-[11cqw] tracking-[0.3em]">{first}</span>
          <span className="mt-[1cqw] text-[14cqw] tracking-[0.14em]">{rest.join(" ")}</span>
        </span>
      );
    }
    case "red-box":
      return (
        <span
          className={`${base} rounded-md bg-[#d42a2a] px-[6cqw] py-[2.5cqw] text-[15cqw] text-white`}
          style={{ boxShadow: "0 10px 24px rgb(0 0 0 / 0.5), inset 0 -4px 0 rgb(0 0 0 / 0.18)" }}
        >
          {sign}
        </span>
      );
    case "halo":
      return (
        <span
          className={`${base} text-[15cqw] text-white`}
          style={{ textShadow: "0 0 2px #fff, 0 0 10px rgb(114 214 223 / 0.8), 0 0 26px rgb(85 197 208 / 0.5)" }}
        >
          {sign}
        </span>
      );
    case "glow":
      return (
        <span
          className={`${base} text-[24cqw] text-white`}
          style={{ textShadow: "0 0 3px #fff, 0 0 14px rgb(255 255 255 / 0.55), 0 0 32px rgb(255 255 255 / 0.25)" }}
        >
          {sign}
        </span>
      );
  }
}
