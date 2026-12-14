document.addEventListener("DOMContentLoaded", () => {
  // 1. Scroll progress bar
  const bar = document.getElementById("progress");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 2. Reveal elements on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 90 + "ms";
    io.observe(el);
  });

  // 3. Highlight current page in the navigation
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // 4. Typing effect for the subtitle
  const typed = document.querySelector("[data-typing]");
  if (typed) {
    const text = typed.textContent.trim();
    typed.textContent = "";
    typed.classList.add("cursor");
    let i = 0;
    const tick = () => {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 55);
    };
    setTimeout(tick, 500);
  }

  // 5. Click a list item to mark it as done
  document.querySelectorAll("li").forEach((li) => {
    li.addEventListener("click", () => li.classList.toggle("done"));
  });
});
