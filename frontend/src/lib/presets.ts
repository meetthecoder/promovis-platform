// Card backgrounds chosen in the admin ("Card colour") when no image is uploaded.
export const COLOR_PRESETS: Record<string, string> = {
  violet:
    "radial-gradient(70% 70% at 30% 20%, #b67cff 0%, transparent 60%), linear-gradient(135deg, #3b0f73, #120a1f)",
  teal: "radial-gradient(60% 60% at 70% 30%, #5eead4 0%, transparent 60%), linear-gradient(135deg, #0f3d3a, #07151a)",
  ember:
    "radial-gradient(70% 70% at 50% 80%, #ff7a45 0%, transparent 60%), linear-gradient(160deg, #3a0d1f, #120709)",
  amber:
    "radial-gradient(60% 60% at 30% 70%, #fbbf24 0%, transparent 60%), linear-gradient(135deg, #3d2a0f, #140d05)",
  blue: "radial-gradient(60% 60% at 70% 60%, #60a5fa 0%, transparent 60%), linear-gradient(135deg, #0f1f45, #070b16)",
  rose: "radial-gradient(60% 60% at 40% 30%, #f472b6 0%, transparent 60%), linear-gradient(135deg, #4a0d2e, #14060d)",
};

export const presetGradient = (key: string | undefined) => COLOR_PRESETS[key ?? ""] ?? COLOR_PRESETS.violet;
