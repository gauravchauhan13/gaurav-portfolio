// Only revisit intersecting elements when the tab changes visibility.
export function observeMotion(
  update: (element: Element, active: boolean) => void,
  { threshold = 0.12, rootMargin = "0px" } = {},
) {
  const visible = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        const inside = isIntersecting && intersectionRatio >= threshold;
        if (inside) visible.add(target);
        else visible.delete(target);
        update(target, inside && !document.hidden);
      }
    },
    { threshold, rootMargin },
  );
  function sync() {
    visible.forEach((element) => update(element, !document.hidden));
  }
  document.addEventListener("visibilitychange", sync);
  return {
    observe: (element: Element) => observer.observe(element),
    disconnect() {
      document.removeEventListener("visibilitychange", sync);
      observer.disconnect();
      visible.clear();
    },
  };
}
