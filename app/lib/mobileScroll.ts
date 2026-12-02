export const isMobileViewport = () =>
  typeof window !== "undefined" && window.innerWidth < 640;

export const getMobileScroller = (): HTMLElement | undefined => {
  if (!isMobileViewport()) return undefined;
  return document.getElementById("mobile-scroll-root") ?? undefined;
};
