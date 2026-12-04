export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}
