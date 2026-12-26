// Лапа: выбор питомца -> фото в подушечке, цена, текст WhatsApp и первая строка формы записи
(() => {
  const root = document.querySelector("[data-paw]"); if (!root) return;
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const paw = $(".paw"), layers = $$(".paw__pad image"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wa = root.dataset.wa, form = document.querySelector("[data-s-booking]");
  let front = 0, last = "";
  const photo = (src) => {
    if (src === last) return; last = src;
    const next = 1 - front, el = layers[next], pre = new Image();
    pre.onload = () => { if (last !== src) return; el.setAttribute("href", src); layers[front].style.opacity = 0; el.style.opacity = 1; front = next; };
    pre.src = src;
  };
  const choose = (b) => {
    const d = b.dataset, price = d.pr, what = d.what;
    // порода из списка, для которой есть палец, выбирает и палец
    const toe = $$(".toe").find((t) => t.dataset.kind === d.kind && t.dataset.name === d.name && t.dataset.service === d.service);
    $$(".toe").forEach((t) => t.setAttribute("aria-pressed", t === toe));
    $$(".other__list button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.kind === d.kind && x.dataset.name === d.name && x.dataset.service === d.service));
    paw.classList.toggle("is-list", !toe);
    if (toe) photo(toe.dataset.photo); else { last = ""; layers.forEach((l) => (l.style.opacity = 0)); $(".paw__name").textContent = d.name; }
    $(".pick__name").textContent = d.name; $(".pick__serv").textContent = d.service; $(".pick__price").textContent = price;
    const href = "https://wa.me/" + wa + "?text=" + encodeURIComponent("Здравствуйте! Хочу записать собаку на груминг: " + what + ", " + price.replace(/\u00a0/g, " "));
    document.querySelectorAll("[data-wa-go]").forEach((a) => (a.href = href));
    $("[data-wa-label]").textContent = "Записаться в WhatsApp: " + d.name;
    const row = form && form.querySelector("input[name=svc]");
    if (row) {
      const full = what[0].toUpperCase() + what.slice(1);
      row.dataset.name = full; row.dataset.price = d.price; row.dataset.from = "1"; row.checked = true;
      // выбранное уже стоит первой строкой - такую же ниже прячем
      form.querySelectorAll("input[name=svc]").forEach((r) => { if (r !== row) r.parentElement.style.display = r.dataset.name === full ? "none" : ""; });
      row.parentElement.querySelector("span").textContent = full; row.parentElement.querySelector("b").textContent = price;
      form.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };
  const step = (all) => { if (reduce) return; paw.classList.remove("step", "all"); void paw.offsetWidth; paw.classList.add("step"); if (all) paw.classList.add("all"); };
  const filter = () => {
    const q = $(".other input").value.trim().toLowerCase().replace(/ё/g, "е"); let any = false;
    $$(".other__group").forEach((g) => {
      let n = 0; g.querySelectorAll("button").forEach((b) => { const ok = b.dataset.name.toLowerCase().replace(/ё/g, "е").includes(q); b.hidden = !ok; n += ok; });
      g.querySelector("h3").hidden = !n; if (n && !g.closest("[hidden]")) any = true;
    });
    $(".other__none").hidden = any;
  };
  root.addEventListener("click", (e) => {
    const b = e.target.closest(".toe, .other__list button");
    if (b) choose(b);
  });
  $(".other input").addEventListener("input", filter);
  choose($(".toe"));
  // на телефоне длинный прайс свёрнут
  if (matchMedia("(max-width: 860px)").matches) document.querySelectorAll(".price-d[open]").forEach((d) => (d.open = false));
  if ("IntersectionObserver" in window && !reduce) {
    paw.classList.add("pre");
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { paw.classList.remove("pre"); step(true); io.disconnect(); } }, { threshold: .3 });
    io.observe(paw);
  }
})();
