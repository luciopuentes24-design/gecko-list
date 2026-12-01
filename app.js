const STORAGE_KEY = "gecko-shopping-list-v1";
const BILLS = [100, 500, 1000, 2000];
const MAX_SAVED = 999900;

const ITEMS = [
  { id: "gecko", section: "list", name: "Leopard gecko", note: "4–5 in. Often in-store only.", cents: 2999, url: "https://www.petco.com/product/leopard-gecko-(eublepharis-macularius)" },
  { id: "tank", section: "list", name: "Tank", note: "Imagitarium 20-gallon long open glass", cents: 4000, url: "https://www.petco.com/product/imagitarium-20-gallon-long-open-glass-aquarium-tank" },
  { id: "heat-mat", section: "list", name: "Heat mat", note: "Zoo Med ReptiTherm UTH, 10–20 gal", cents: 4499, url: "https://www.petco.com/product/zoo-med-small-repti-therm-uth-under-tank-heater" },
  { id: "hide-warm", section: "list", name: "Hide-out, warm", note: "Imagitarium Marbled Corner, Small", cents: 1199, url: "https://www.petco.com/product/imagitarium-marbled-corner-reptile-hideaway" },
  { id: "hide-cool", section: "list", name: "Hide-out, cool", note: "Second marbled corner hide", cents: 1199, url: "https://www.petco.com/product/imagitarium-marbled-corner-reptile-hideaway" },
  { id: "hide-humid", section: "list", name: "Hide-out, humid", note: "Petco Holiday Snowman hideaway", cents: 800, url: "https://www.petco.com/product/petco-holiday-snowman-reptile-hideaway" },
  { id: "mealworms", section: "list", name: "Food", note: "Mealworms, 100 count", cents: 1299, url: "https://www.petco.com/product/mealworms-12678--1" },
  { id: "light", section: "list", name: "Light", note: "Zoo Med Daylight Blue, 60 watt", cents: 1799, url: "https://www.petco.com/product/zoo-med-daylight-blue-reptile-bulb---60-watt" },
  { id: "moss", section: "list", name: "Moss", note: "Zoo Med All Natural Terrarium Moss", cents: 1299, url: "https://www.petco.com/product/zoo-med-all-natural-reptile-terrarium-moss-substrate" },
  { id: "food-bowl", section: "list", name: "Food bowl", note: "Imagitarium 2-Piece Feeding Dish, Medium", cents: 599, url: "https://www.petco.com/product/imagitarium-2-piece-reptile-feeding-dish" },
  { id: "thermostat", section: "need", name: "Thermostat", note: "Exo-Terra Electronic ON/OFF, 100W", cents: 2500, url: "https://www.petco.com/product/exo-terra-electronic-onoff-thermostat" },
  { id: "lid", section: "need", name: "Screen lid", note: "Imagitarium Breakout Blocker, 20-long", cents: 2999, url: "https://www.petco.com/product/imagitarium-breakout-blocker-terrarium-screen-cover-20-long-29-gallon-4708612" },
  { id: "lamp", section: "need", name: "Lamp fixture", note: "Zoo Med Reptile Deep Dome", cents: 3999, url: "https://www.petco.com/product/zoo-med-repti-deep-dome-lamp" },
  { id: "gauges", section: "need", name: "Temp & humidity gauges", note: "Imagitarium combo pack", cents: 1299, url: "https://www.petco.com/product/imagitarium-thermometer-humidity-gauge-combo-pack" },
  { id: "water", section: "need", name: "Water dish", note: "Imagitarium Ceramic Terrarium Dish", cents: 549, url: "https://www.petco.com/product/imagitarium-ceramic-terrarium-dish-for-reptiles" },
  { id: "calcium", section: "need", name: "Calcium with D3", note: "Rep-Cal Ultrafine, 3.3 oz", cents: 849, url: "https://www.petco.com/product/rep-cal-phosphorus-free-calcium-with-vitamin-d3-ultrafine-powder" },
  { id: "vitamin", section: "need", name: "Multivitamin", note: "Zoo Med ReptiVite with D3", cents: 1000, url: "https://www.petco.com/product/zoo-med-reptivite-reptile-vitamins" },
  { id: "liner", section: "need", name: "Tank liner", note: "Imagitarium, brown, 20-gallon", cents: 1299, url: "https://www.petco.com/product/imagitarium-reptile-terrarium-liner" },
  { id: "crickets", section: "need", name: "Crickets", note: "Live Insects, 3/4 in, 60 count", cents: 1499, url: "https://www.petco.com/product/banded-crickets" },
  { id: "gutload", section: "need", name: "Gut-load", note: "Fluker’s High Calcium Cricket Diet", cents: 599, url: "https://www.petco.com/product/flukers-high-calcium-cricket-diet" },
  { id: "quencher", section: "need", name: "Insect water", note: "Fluker’s Cricket Quencher", cents: 599, url: "https://www.petco.com/product/flukers-cricket-quencher" },
  { id: "tongs", section: "need", name: "Feeding tongs", note: "Zoo Med 10-inch stainless", cents: 1299, url: "https://www.petco.com/product/zoo-med-super-deluxe-stainless-steel-feeding-tongs" },
  { id: "mister", section: "need", name: "Spray mister", note: "Zilla Tropical Mist", cents: 1099, url: "https://www.petco.com/product/zilla-tropical-mist-reptile-spray" },
  { id: "uvb", section: "optional", name: "Optional UVB", note: "Zoo Med ReptiSun 5.0 Mini Compact, 13W", cents: 2999, url: "https://www.petco.com/product/zoo-med-reptisun-50-mini-compact-fluorescent-lamp" }
];

const CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M3 8.2 6.4 12 13 4"/></svg>';
const LINK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M9 3.5h3.5V7M12.5 3.5 8 8M5.2 4.2H4.2A1.7 1.7 0 0 0 2.5 5.9v6a1.7 1.7 0 0 0 1.7 1.7h6A1.7 1.7 0 0 0 11.9 11.9v-1"/></svg>';

function money(cents) {
  return "$" + (cents / 100).toFixed(2);
}

function billLabel(cents) {
  return "$" + cents / 100;
}

function billWords(cents) {
  const n = cents / 100;
  return n === 1 ? "1 dollar" : n + " dollars";
}

function readSavedCents(data) {
  if (!data || typeof data.savedCents !== "number" || !Number.isFinite(data.savedCents)) return 0;
  return Math.max(0, Math.min(MAX_SAVED, Math.round(data.savedCents)));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { checked: {}, countUvb: true, savedCents: 0 };
    const data = JSON.parse(raw);
    return {
      checked: data && data.checked && typeof data.checked === "object" ? data.checked : {},
      countUvb: !data || data.countUvb !== false,
      savedCents: readSavedCents(data)
    };
  } catch (e) {
    return { checked: {}, countUvb: true, savedCents: 0 };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    checked: state.checked,
    countUvb: state.countUvb,
    savedCents: state.savedCents
  }));
}

const state = loadState();
let lastSaved = state.savedCents;

function activeItems() {
  return ITEMS.filter((item) => item.id !== "uvb" || state.countUvb);
}

function totals() {
  const items = activeItems();
  let spent = 0;
  let left = 0;
  let done = 0;
  for (const item of items) {
    if (state.checked[item.id]) {
      spent += item.cents;
      done += 1;
    } else {
      left += item.cents;
    }
  }
  const listTotal = spent + left;
  const saved = state.savedCents;
  const still = Math.max(0, listTotal - saved);
  const progress = listTotal > 0 ? Math.min(100, (saved / listTotal) * 100) : 0;
  return {
    spent: spent,
    left: left,
    done: done,
    total: items.length,
    complete: items.length > 0 && done === items.length,
    listTotal: listTotal,
    saved: saved,
    still: still,
    progress: progress
  };
}

function renderItem(item) {
  const done = !!state.checked[item.id];
  return (
    '<div class="item-row">' +
      '<button type="button" class="item' + (done ? " done" : "") + '" data-id="' + item.id + '" aria-pressed="' + done + '">' +
        '<span class="box" aria-hidden="true">' + CHECK + "</span>" +
        '<span class="item-text"><span class="item-name">' + item.name + '</span><span class="item-note">' + item.note + "</span></span>" +
        '<span class="item-price">' + money(item.cents) + "</span>" +
      "</button>" +
      '<a class="petco" href="' + item.url + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + item.name + ' at Petco">' + LINK + "</a>" +
    "</div>"
  );
}

function renderBills(saved) {
  return BILLS.map((cents) => {
    const label = billLabel(cents);
    const words = billWords(cents);
    const minusOff = saved < cents;
    const plusOff = saved + cents > MAX_SAVED;
    return (
      '<div class="bill">' +
        '<div class="bill-amount">' + label + "</div>" +
        '<div class="bill-actions">' +
          '<button type="button" class="bill-btn minus" data-bill="' + cents + '" data-dir="minus" aria-label="Take away ' + words + '"' +
            (minusOff ? ' disabled title="Not enough saved yet"' : "") + ">−</button>" +
          '<button type="button" class="bill-btn plus" data-bill="' + cents + '" data-dir="plus" aria-label="Add ' + words + '"' +
            (plusOff ? " disabled" : "") + ">+</button>" +
        "</div>" +
      "</div>"
    );
  }).join("");
}

function renderSavings(t, pop) {
  const enough = t.listTotal > 0 && t.saved >= t.listTotal;
  let status;
  if (t.saved > t.listTotal && t.listTotal > 0) {
    status = '<div class="savings-still enough" id="saved-still">You saved enough! Extra ' + money(t.saved - t.listTotal) + "</div>";
  } else if (enough) {
    status = '<div class="savings-still enough" id="saved-still">You saved enough for the whole list!</div>';
  } else {
    status = '<div class="savings-still" id="saved-still">Still needed ' + money(t.still) + "</div>";
  }
  const toward = Math.min(t.saved, t.listTotal);
  return (
    '<section class="savings' + (enough ? " enough" : "") + '" aria-label="Money saved">' +
      '<div class="savings-readout" aria-live="polite" aria-atomic="true">' +
        '<div class="savings-kicker">Total money saved</div>' +
        '<div class="savings-total' + (pop ? " pop" : "") + '" id="saved-total">' + money(t.saved) + "</div>" +
        '<div class="savings-bar" id="saved-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + t.listTotal + '" aria-valuenow="' + toward + '" aria-label="Saved toward the shopping list">' +
          '<div class="savings-fill" style="width:' + t.progress.toFixed(2) + '%"></div>' +
        "</div>" +
        status +
        '<div class="savings-goal" id="saved-goal">The whole list costs ' + money(t.listTotal) + "</div>" +
      "</div>" +
      '<p class="bills-hint">Tap + to add a bill. Tap − to take one out.</p>' +
      '<div class="bills" role="group" aria-label="Dollar bills">' + renderBills(t.saved) + "</div>" +
    "</section>"
  );
}

function render() {
  const pop = state.savedCents !== lastSaved;
  lastSaved = state.savedCents;
  const t = totals();
  const list = ITEMS.filter((i) => i.section === "list");
  const need = ITEMS.filter((i) => i.section === "need");
  const uvb = ITEMS.find((i) => i.id === "uvb");
  const root = document.getElementById("app");
  const y = window.scrollY;
  root.innerHTML =
    '<div class="sheet">' +
      '<header class="header">' +
        '<img class="header-gecko" src="icon-192.png" alt="">' +
        "<h1>My Leopard Gecko Shopping List</h1>" +
        '<p class="tagline">Tap an item when you have it. Tap + on a bill when you save money. Prices are from Petco.</p>' +
      "</header>" +
      '<div class="totals" aria-live="polite">' +
        '<div class="stat"><div class="stat-label">Left to buy</div><div class="stat-value" id="left-value">' + money(t.left) + "</div>" +
          '<div class="stat-meta" id="left-meta">' + (t.total - t.done) + " of " + t.total + " items</div></div>" +
        '<div class="stat"><div class="stat-label">Spent so far</div><div class="stat-value spent" id="spent-value">' + money(t.spent) + "</div>" +
          '<div class="stat-meta" id="spent-meta">' + t.done + " checked</div></div>" +
      "</div>" +
      renderSavings(t, pop) +
      '<div class="actions">' +
        '<button type="button" class="toggle" id="uvb-toggle" aria-pressed="' + state.countUvb + '">' +
          (state.countUvb ? "Optional UVB: counting" : "Optional UVB: not counting") +
        "</button>" +
        '<button type="button" class="reset" id="reset">Reset</button>' +
      "</div>" +
      (t.complete
        ? '<div class="celebrate" id="celebrate"><h2>You got everything!</h2><p>The shopping list is all checked off.</p></div>'
        : '<div class="celebrate" id="celebrate" hidden><h2>You got everything!</h2><p>The shopping list is all checked off.</p></div>') +
      '<div class="lists">' +
        '<section class="section"><h2 class="section-title">My list</h2>' + list.map(renderItem).join("") + "</section>" +
        '<section class="section"><h2 class="section-title">Also need</h2>' + need.map(renderItem).join("") +
          (uvb ? renderItem(uvb) : "") +
        "</section>" +
      "</div>" +
      '<footer class="footer"><p>Confirm prices at checkout. Live animals are often sold in store.</p></footer>' +
    "</div>";
  if (y) window.scrollTo(0, y);
}

function changeSaved(delta) {
  const next = Math.round((state.savedCents || 0) + delta);
  state.savedCents = Math.min(MAX_SAVED, Math.max(0, next));
}

function onClick(e) {
  const billBtn = e.target.closest("[data-bill]");
  if (billBtn) {
    if (billBtn.disabled) return;
    const cents = Number(billBtn.getAttribute("data-bill"));
    const dir = billBtn.getAttribute("data-dir");
    if (!Number.isFinite(cents) || cents <= 0) return;
    if (dir === "plus") changeSaved(cents);
    else if (dir === "minus") changeSaved(-cents);
    else return;
    saveState();
    render();
    return;
  }
  const reset = e.target.closest("#reset");
  if (reset) {
    state.checked = {};
    saveState();
    render();
    return;
  }
  const toggle = e.target.closest("#uvb-toggle");
  if (toggle) {
    state.countUvb = !state.countUvb;
    saveState();
    render();
    return;
  }
  if (e.target.closest(".petco")) return;
  const btn = e.target.closest(".item");
  if (!btn) return;
  const id = btn.getAttribute("data-id");
  if (!id) return;
  state.checked[id] = !state.checked[id];
  if (!state.checked[id]) delete state.checked[id];
  saveState();
  render();
}

document.getElementById("app").addEventListener("click", onClick);
render();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch(() => {});
  });
}
