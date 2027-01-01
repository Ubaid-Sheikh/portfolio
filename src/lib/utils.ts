import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Writes strings as a code array: ["a", "b"]. */
export const list = (items: string[]) => `[${items.map((item) => `"${item}"`).join(", ")}]`;
