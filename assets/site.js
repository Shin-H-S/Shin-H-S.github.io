(() => {
  "use strict";

  // 상단 바: 스크롤하면 바탕과 밑줄이 생긴다.
  const top = document.querySelector(".top");
  if (top) {
    const mark = () => top.classList.toggle("is-stuck", window.scrollY > 8);
    mark();
    window.addEventListener("scroll", mark, { passive: true });
  }

  // 좁은 화면의 메뉴 열고 닫기.
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  if (btn && nav && top) {
    const set = (open) => {
      nav.classList.toggle("is-open", open);
      top.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // 개발일지 — 좁은 화면에서 접어 둔 세부 기록을 펼치고 접는다.
  document.querySelectorAll(".more-btn").forEach((b) => {
    b.addEventListener("click", () => {
      b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true"));
    });
  });

  // 개발일지 — 지표 표: 칸마다 머리글을 붙여 둔다(좁은 화면에서 라벨로 쓴다).
  document.querySelectorAll("table.metrics").forEach((table) => {
    const heads = [...table.querySelectorAll("thead th")].map((th) => th.textContent.trim());
    table.querySelectorAll("tbody tr").forEach((tr) => {
      [...tr.cells].forEach((td, i) => {
        if (!td.dataset.label && heads[i]) td.dataset.label = heads[i];
      });
    });
  });

  // 개발일지 — 목차: 본문의 기록에서 날짜 · 짧은 제목 · 커밋 수를 읽어 만든다.
  // 기록을 추가하면 목차와 막대가 따라온다(따로 고칠 곳이 없다).
  const toc = document.querySelector("[data-toc]");
  const entries = [...document.querySelectorAll(".entry")];
  if (!toc || !entries.length) return;

  const list = toc.querySelector("ol");
  const now = toc.querySelector(".now");
  const details = toc.querySelector("details");
  const tail = list.firstElementChild; // 본문에 직접 적어 둔 항목(지표 추이)은 기록 뒤에 둔다.

  const rows = entries.map((entry, i) => {
    const rangeText = (entry.querySelector(".entry-range") || entry).textContent;
    const title = entry.querySelector("h3");
    if (!entry.id) entry.id = `e${i + 1}`;
    return {
      el: entry,
      date: (rangeText.match(/\d{4}\.(\d{2}\.\d{2})/) || [])[1] || "",
      commits: Number((rangeText.match(/(\d+)\s*commits/) || [])[1] || 0),
      label: title ? title.textContent.split(" — ")[0].trim() : "",
    };
  });
  const max = Math.max(1, ...rows.map((r) => r.commits));

  const targets = rows.map((r) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#${r.el.id}`;
    a.style.setProperty("--w", `${(r.commits / max) * 100}%`);
    for (const [cls, text] of [["d", r.date], ["t", r.label], ["c", String(r.commits)]]) {
      const span = document.createElement("span");
      span.className = cls;
      span.textContent = text;
      a.append(span);
    }
    a.children[2].setAttribute("aria-label", `커밋 ${r.commits}`);
    li.append(a);
    list.insertBefore(li, tail);
    return { el: r.el, a, label: r.label };
  });
  list.querySelectorAll("a.plain").forEach((a) => {
    const el = document.querySelector(a.getAttribute("href"));
    if (el) targets.push({ el, a, label: a.textContent.trim() });
  });

  // 넓은 화면에서는 늘 펼쳐 두고, 좁은 화면에서는 접어 둔다.
  const wide = window.matchMedia("(min-width: 961px)");
  const sync = () => { if (details) details.open = wide.matches; };
  sync();
  wide.addEventListener("change", sync);
  const close = () => { if (details && !wide.matches) details.open = false; };
  list.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
  document.addEventListener("click", (e) => { if (!toc.contains(e.target)) close(); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  // 지금 읽고 있는 기록을 목차에 표시한다.
  let current = null;
  const spy = () => {
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80;
    let hit = null;
    for (const t of targets) {
      if (t.el.getBoundingClientRect().top <= pad + 12) hit = t;
      else break;
    }
    if (hit === current) return;
    if (current) current.a.removeAttribute("aria-current");
    current = hit;
    if (now) now.textContent = hit ? hit.label : "";
    if (!hit) return;
    hit.a.setAttribute("aria-current", "true");
    if (wide.matches) {
      const box = toc.getBoundingClientRect();
      const row = hit.a.getBoundingClientRect();
      if (row.top < box.top) toc.scrollTop -= box.top - row.top + 8;
      else if (row.bottom > box.bottom) toc.scrollTop += row.bottom - box.bottom + 8;
    }
  };
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; spy(); });
  };
  spy();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
})();
