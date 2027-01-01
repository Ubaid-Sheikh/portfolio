import { profile } from "@/data/portfolio";

/** Copies my email. Returns false when the browser blocks it. */
export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(profile.email);
    return true;
  } catch {
    return false;
  }
};
