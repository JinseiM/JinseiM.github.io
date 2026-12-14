if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove("awaiting");
        observer.unobserve(entry.target);
      }
    }
  });
  for (const callout of document.querySelectorAll(".callout")) {
    callout.classList.add("awaiting");
    observer.observe(callout);
  }
}
