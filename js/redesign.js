document.addEventListener("DOMContentLoaded", () => {
  const all = s => [...document.querySelectorAll(s)];
  const city = new URLSearchParams(location.search).get("city");

  all(".city-card-container a").forEach(a => a.dataset.city = new URL(a.href).searchParams.get("city"));

  // Heart toggle
  all(".interested-container").forEach(box => box.addEventListener("click", () => {
    const icon = box.querySelector("i"), text = box.querySelector(".interested-text");
    const on = icon.classList.toggle("fas");
    icon.classList.toggle("far", !on);
    if (text) text.textContent = text.textContent.replace(/\d+/, n => +n + (on ? 1 : -1));
  }));

  // Search, gender filter and price sort on the listing page
  const cards = all(".property-card"), bar = document.querySelector(".filter-bar");
  if (bar && cards.length) {
    bar.insertAdjacentHTML("afterend", `<div class="quick"><input type="search" placeholder="Search by PG name or area" aria-label="Search">
      <button data-g="" class="on">All</button><button data-g="/male">Boys</button><button data-g="/female">Girls</button><button data-g="/unisex">Unisex</button>
      <button data-s="1">Price: low to high</button><button data-s="-1">Price: high to low</button></div><p id="none" hidden>No PGs match your search.</p>`);
    const input = document.querySelector(".quick input"), none = document.getElementById("none");
    let gender = "";
    const apply = () => {
      let shown = 0;
      cards.forEach(c => {
        const ok = c.querySelector(".detail-container").textContent.toLowerCase().includes(input.value.toLowerCase())
          && c.querySelector(".property-gender img").getAttribute("src").includes(gender);
        c.style.display = ok ? "" : "none";
        shown += ok;
      });
      none.hidden = shown > 0;
    };
    const price = c => +c.querySelector(".rent").textContent.replace(/\D/g, "");
    input.addEventListener("input", apply);
    all(".quick button").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.s) {
        [...cards].sort((x, y) => (price(x) - price(y)) * b.dataset.s).forEach(c => c.parentNode.appendChild(c));
        return;
      }
      all(".quick [data-g]").forEach(o => o.classList.toggle("on", o === b));
      gender = b.dataset.g;
      apply();
    }));
  }

  // Scroll reveal
  const seen = new IntersectionObserver(list => list.forEach(e => e.isIntersecting && e.target.classList.add("in")));
  all(".property-card, .city-card-container, .testimonial-block").forEach(el => { el.classList.add("rise"); seen.observe(el); });
});
