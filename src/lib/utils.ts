export function cn(...inputs: Array<string | false | null | undefined>) {
  return inputs.filter(Boolean).join(" ");
}

export function isPlaceholder(value?: string): boolean {
  if (!value) return true;

  const trimmed = value.trim();
  return trimmed.startsWith("[") && trimmed.endsWith("]");
}

export function padIndex(value: number): string {
  return String(value).padStart(2, "0");
}
