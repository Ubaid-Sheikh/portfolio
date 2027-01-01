import { flushSync } from "react-dom";
import { useTheme } from "next-themes";

/** The current theme, and a way to change it. */
export const useThemeSwitch = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  /** With a button, the new theme opens as a circle from it. */
  const change = (from?: HTMLElement) => {
    const next = dark ? "light" : "dark";
    const apply = () => {
      flushSync(() => setTheme(next));
      document.documentElement.classList.toggle("dark", next === "dark");
      document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = next === "dark" ? "#0C1625" : "#FFFFFF";
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!from || still || !("startViewTransition" in document)) {
      apply();
      return;
    }

    const box = from.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 550, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      // The browser skips the animation when the tab is hidden. The theme still changes.
      .catch(() => {});
  };

  return { dark, change };
};
