document.documentElement.classList.add("js");
const targets = document.querySelectorAll(
  ".intro > *, .service-card, .prices > *, .cinema-copy > *, .testimonial > *, .benefits > *, footer > *",
);
targets.forEach((el, i) => {
  el.classList.add("reveal");
  el.style.setProperty("--delay", `${(i % 4) * 90}ms`);
});
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }),
  { threshold: 0.12, rootMargin: "0px 0px -7%" },
);
targets.forEach((el) => io.observe(el));
const header = document.querySelector("header"),
  media = document.querySelector(".hero-media");
addEventListener(
  "scroll",
  () => {
    header.classList.toggle("scrolled", scrollY > 48);
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
      const p = Math.min(scrollY / innerHeight, 1);
      media.style.transform = `translate3d(0,${p * 46}px,0) scale(${1 + p * 0.04})`;
    }
  },
  { passive: true },
);
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-9px)`;
  });
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
});
