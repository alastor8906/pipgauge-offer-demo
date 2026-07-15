const countryNames = {
  TH: "Thailand",
  US: "United States",
  SG: "Singapore",
  IN: "India",
  CN: "China",
  GB: "United Kingdom",
  CA: "Canada",
  UNKNOWN: "Unknown"
};

const exnessEligible = new Set([
  "TH", "ZA", "VN", "ID", "PK", "BD", "MV", "EG", "NG", "GH", "KE", "UG", "CV", "ZW", "BW",
  "KW", "BH", "QA", "JO", "MX", "CL", "AR", "CO", "PE", "CR", "BO", "PY", "EC", "GT", "MA",
  "DZ", "KZ", "LK", "BN", "KH", "NP", "AZ", "GE", "MD", "MN", "TJ", "TM", "UZ", "DO", "GY",
  "TT", "TN", "TR", "BF", "BJ", "CI", "CM", "DJ", "ET", "GA", "GN", "MZ", "SN", "SZ", "TG",
  "TZ", "ZM", "AE", "LY", "AG", "AM", "AW", "BZ", "BT", "BI", "DM", "SV", "GQ", "ER", "GM",
  "GD", "GW", "HN", "IM", "JM", "KG", "LA", "LS", "LR", "MO", "MG", "MW", "MR", "ME", "MS",
  "NR", "NE", "PG", "KN", "ST", "RS", "SL", "SB", "SR", "TL", "TO", "OM", "SA"
]);

const sanctions = new Set(["IR", "KP", "SY", "CU"]);
const tickmillBlocked = new Set(["US", "SG", "IN", "IR", "KP"]);
const the5ersBlocked = new Set(["IR", "KP", "SY", "CU", "IL", "PS", "VU"]);
const the5ersCaution = new Set(["IN", "NG", "PK", "VN", "ID", "PH", "BD"]);

const pageContent = {
  pipgauge: {
    fx: {
      brand: "PipGauge",
      subtitle: "forex calculators",
      title: "USD/KRW Converter",
      description: "Convert between US dollars and Korean won in either direction with a daily reference rate.",
      answer: "To convert dollars to won, multiply by the USD/KRW rate; to convert won to dollars, divide by it.",
      offerTitle: "Useful next steps",
      offerSubtitle: "Chart the setup, verify the instrument, then compare an account if you need one."
    },
    prop: {
      brand: "PipGauge",
      subtitle: "forex calculators",
      title: "Daily Loss Limit Calculator",
      description: "Estimate how a loss limit changes as closed and floating P&L move through the trading day.",
      answer: "Remaining daily loss room equals the applicable loss limit minus the losses counted by the firm's rule set.",
      offerTitle: "For challenge planning",
      offerSubtitle: "Check the loss rules first, then choose the tools or program that fit the plan."
    }
  },
  positionmath: {
    fx: {
      brand: "PositionMath",
      subtitle: "risk and position tools",
      title: "Forex Position Size Calculator",
      description: "Work backward from account risk and stop distance to an estimated position size.",
      answer: "Position size equals risk amount divided by stop distance and the instrument's value per point.",
      offerTitle: "After you size the trade",
      offerSubtitle: "Add chart context and recheck risk before placing the order."
    },
    prop: {
      brand: "PositionMath",
      subtitle: "risk and position tools",
      title: "Prop Firm Challenge Calculator",
      description: "Model challenge risk using win rate, payoff ratio, drawdown rules, and risk per trade.",
      answer: "A challenge model is only an estimate; the firm's current drawdown and daily loss rules remain authoritative.",
      offerTitle: "For challenge planning",
      offerSubtitle: "Compare the program, check the drawdown, then chart the setup."
    }
  }
};

const products = {
  spreadCost: {
    id: "spread-cost",
    brand: "PipGauge",
    logoKind: "costtool",
    type: "internal",
    relationship: "PipGauge tool",
    category: "Trading costs",
    title: "Forex Spread Cost Calculator",
    description: "See how much spread and commission add to the real cost of a trade before entry.",
    highlights: ["Spread + commission", "Before-entry check"],
    detail: "Turn the quoted spread into an account-currency cost.",
    cta: "Calculate cost"
  },
  brokerSpecs: {
    id: "broker-specs",
    brand: "PipGauge",
    logoKind: "pipspecs",
    type: "internal",
    relationship: "PipGauge tool",
    category: "Broker specs",
    title: "Broker Contract Specs",
    description: "Check contract size, point value, lot steps, and leverage before trusting a calculator result.",
    highlights: ["FX + CFD references", "Free, dated sources"],
    detail: "Verify the assumptions behind the result.",
    cta: "View details"
  },
  exness: {
    id: "exness",
    brand: "Exness",
    logo: "assets/exness-logo.svg",
    logoKind: "image-wordmark",
    type: "partner",
    relationship: "Partner",
    category: "Multi-asset broker",
    title: "Exness trading account",
    description: "Trade forex, gold, indices, and CFDs from one account where Exness is available.",
    highlights: ["Forex, gold + indices", "Country-filtered offer"],
    detail: "A broad broker option after the trade math is checked.",
    cta: "View details"
  },
  tickmill: {
    id: "tickmill",
    brand: "TICKMILL",
    logoKind: "tickmill",
    type: "partner",
    relationship: "Partner",
    category: "FX + metals broker",
    title: "Tickmill trading account",
    description: "Explore an account built around forex and metals when the offer is available in your region.",
    highlights: ["Forex + metals", "Country-filtered offer"],
    detail: "A focused broker option for FX and metals traders.",
    cta: "View details"
  },
  dailyLoss: {
    id: "daily-loss",
    brand: "PositionMath",
    logoKind: "risktool",
    type: "internal",
    relationship: "PositionMath tool",
    category: "Risk planning",
    title: "Daily Loss Planner",
    description: "See how much daily loss room is left before committing risk to another trade.",
    highlights: ["Daily loss + drawdown", "Free planning tool"],
    detail: "Recheck challenge risk before the next trade.",
    cta: "View details"
  },
  the5ers: {
    id: "the5ers",
    brand: "The5ers",
    logo: "assets/the5ers-logo.svg",
    logoKind: "image",
    type: "partner",
    relationship: "Partner",
    category: "Funded trading",
    title: "The5ers funded trading",
    description: "Take a funded-account challenge and trade firm capital after passing its rules.",
    highlights: ["Funded-account programs", "Coupon CW5CG"],
    detail: "A direct next step for funded-account shoppers.",
    cta: "View details"
  },
  tradingview: {
    id: "tradingview",
    brand: "TradingView",
    logo: "assets/tradingview-logo.png",
    logoKind: "image",
    type: "partner",
    relationship: "Partner",
    category: "Charting + alerts",
    title: "TradingView charts",
    description: "Mark the entry and stop, build watchlists, and set alerts before turning a calculation into a trade.",
    highlights: ["Multi-market charts", "$15 partner coupon"],
    detail: "Adds market context after the calculation.",
    cta: "View details"
  }
};

const state = {
  site: "pipgauge",
  country: "TH",
  page: "fx",
  layout: "strip"
};

const query = new URLSearchParams(window.location.search);
if (["pipgauge", "positionmath"].includes(query.get("site"))) state.site = query.get("site");
if (countryNames[query.get("country")]) state.country = query.get("country");
if (["fx", "prop"].includes(query.get("page"))) state.page = query.get("page");
if (["strip", "cards", "stacked"].includes(query.get("layout"))) state.layout = query.get("layout");

const siteSelect = document.querySelector("#site-select");
const countrySelect = document.querySelector("#country-select");
const pageSelect = document.querySelector("#page-select");
const offerList = document.querySelector("#offer-list");
const policyList = document.querySelector("#policy-list");
const toast = document.querySelector("#toast");
const offerTimer = document.querySelector("#offer-timer");
const offerAutoplay = document.querySelector("#offer-autoplay");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const carouselInterval = 8000;
let toastTimer;
let carouselTimer;
let countdownTimer;
let resizeTimer;
let carouselDeadline = 0;
let autoplayEnabled = !prefersReducedMotion.matches;
let hoverPaused = false;
let focusPaused = false;

function evaluate(product, country) {
  if (product.type === "internal") {
    return { state: "show", reason: "First-party tool; no affiliate eligibility check is required." };
  }

  if (country === "UNKNOWN") {
    return { state: "hide", reason: "Country could not be resolved. External offers fail closed." };
  }

  if (sanctions.has(country)) {
    return { state: "hide", reason: "Country is on the shared sanctions/restrictions list." };
  }

  if (product.id === "exness") {
    return exnessEligible.has(country)
      ? { state: "show", reason: "Country appears in the verified Exness CPA payout table." }
      : { state: "hide", reason: "Country does not appear in the verified Exness CPA payout table." };
  }

  if (product.id === "tickmill") {
    return tickmillBlocked.has(country)
      ? { state: "hide", reason: "Current Tickmill policy marks this visitor country as ineligible." }
      : { state: "show", reason: "Not on the current Tickmill block list; regional landing rules still apply." };
  }

  if (product.id === "the5ers") {
    if (the5ersBlocked.has(country)) {
      return { state: "hide", reason: "Current The5ers restrictions exclude this visitor country." };
    }
    if (country === "US") {
      return { state: "dim", reason: "Show with a US-specific product/platform note; do not imply universal availability." };
    }
    if (the5ersCaution.has(country)) {
      return { state: "dim", reason: "Current rules require a country-specific caution before linking." };
    }
    return { state: "show", reason: "No current country block is recorded for this visitor." };
  }

  if (product.id === "tradingview") {
    return { state: "show", reason: "Global charting offer; shared sanctions rules still apply." };
  }

  return { state: "hide", reason: "No release rule exists for this offer." };
}

function getCatalog() {
  if (state.site === "pipgauge") {
    return state.page === "fx"
      ? [products.tradingview, products.exness, products.the5ers, products.tickmill, products.spreadCost]
      : [products.the5ers, products.dailyLoss, products.tradingview, products.exness, products.tickmill];
  }
  return state.page === "prop"
    ? [products.the5ers, products.dailyLoss, products.tradingview]
    : [products.tradingview, products.dailyLoss, products.the5ers];
}

function renderLogo(product) {
  if (product.logo) {
    const brandText = product.logoKind === "image-wordmark" ? `<span>${product.brand}</span>` : "";
    return `<img src="${product.logo}" alt="${product.brand} logo">${brandText}`;
  }
  if (product.logoKind === "tradingview") {
    return `<span class="brand-symbol brand-symbol--tradingview" aria-hidden="true"><i></i><b></b></span><span>${product.brand}</span>`;
  }
  if (product.logoKind === "tickmill") {
    return `<span class="brand-symbol brand-symbol--tickmill" aria-hidden="true"></span><span>${product.brand}</span>`;
  }
  if (product.logoKind === "pipspecs") {
    return `<span class="brand-symbol brand-symbol--pipspecs" aria-hidden="true">↗</span><span>${product.brand}</span>`;
  }
  if (product.logoKind === "risktool") {
    return `<span class="brand-symbol brand-symbol--risktool" aria-hidden="true">%</span><span>${product.brand}</span>`;
  }
  if (product.logoKind === "costtool") {
    return `<span class="brand-symbol brand-symbol--costtool" aria-hidden="true">$</span><span>${product.brand}</span>`;
  }
  return `<span>${product.brand}</span>`;
}

function renderProduct(product, decision, index) {
  const classes = [
    "offer-item",
    `offer-item--${product.type}`,
    index === 0 ? "is-primary" : "",
    decision.state === "dim" ? "is-dim" : ""
  ].filter(Boolean).join(" ");

  return `
    <article class="${classes}" data-product="${product.id}">
      <div class="offer-copy">
        <div class="offer-kicker">
          <span>${product.relationship}</span>
          <small>${product.category}</small>
        </div>
        <div class="offer-logo offer-logo--${product.logoKind || "wordmark"}">${renderLogo(product)}</div>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <ul class="offer-highlights">
          ${product.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
        </ul>
        <div class="offer-actions">
          <span class="offer-detail">${product.detail}</span>
          <a class="offer-link" href="#" data-demo-link="${product.id}">${product.cta} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  `;
}

function renderPolicy(product, decision) {
  return `
    <div class="policy-row">
      <span class="policy-state policy-state--${decision.state}">${decision.state}</span>
      <div>
        <strong>${product.title}</strong>
        <span>${decision.reason}</span>
      </div>
    </div>
  `;
}

function render() {
  const content = pageContent[state.site][state.page];
  const catalog = getCatalog();
  const evaluated = catalog.map((product) => ({ product, decision: evaluate(product, state.country) }));
  const visible = evaluated.filter(({ decision }) => decision.state !== "hide");

  document.querySelector("#brand-name").textContent = content.brand;
  document.querySelector("#brand-subtitle").textContent = content.subtitle;
  document.querySelector("#tool-title").textContent = content.title;
  document.querySelector("#tool-description").textContent = content.description;
  document.querySelector("#direct-answer-text").textContent = content.answer;
  document.querySelector("#breadcrumb-current").textContent = content.title;
  document.querySelector("#offer-title").textContent = content.offerTitle;
  document.querySelector("#offer-subtitle").textContent = content.offerSubtitle;
  document.querySelector("#geo-badge").textContent = `Policy preview · ${state.country}`;
  document.title = `${content.brand} · ${content.title}`;
  document.querySelector("#calculator-title").textContent = state.page === "fx"
    ? (state.site === "pipgauge" ? "USD/KRW calculator" : "Position size inputs")
    : "Challenge risk inputs";
  document.body.classList.toggle("layout-stacked", state.layout === "stacked");

  offerList.className = `offer-list offer-list--${state.layout} offer-list--count-${Math.min(visible.length, 3)}`;
  offerList.innerHTML = visible.length
    ? visible.map(({ product, decision }, index) => renderProduct(product, decision, index)).join("")
    : `<p class="empty-state">No external offer is eligible for this visitor. First-party tools remain available.</p>`;
  policyList.innerHTML = evaluated.map(({ product, decision }) => renderPolicy(product, decision)).join("");
  offerList.scrollLeft = 0;
  window.requestAnimationFrame(() => {
    updateCarousel();
    scheduleCarousel();
  });

  document.querySelectorAll("[data-demo-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`${link.closest(".offer-item").querySelector("h3").textContent}: demo only. External navigation is disabled.`);
    });
  });
}

function visibleCardsPerPage() {
  if (window.innerWidth <= 720) return 1;
  if (window.innerWidth <= 980) return 2;
  return 3;
}

function getCarouselInfo() {
  const cards = offerList.querySelectorAll(".offer-item");
  const perPage = visibleCardsPerPage();
  const pages = state.layout === "stacked" ? 1 : Math.max(1, Math.ceil(cards.length / perPage));
  const maxScroll = Math.max(0, offerList.scrollWidth - offerList.clientWidth);
  const page = pages > 1 && maxScroll > 0
    ? Math.min(pages, Math.max(1, Math.round((offerList.scrollLeft / maxScroll) * (pages - 1)) + 1))
    : 1;

  return { cards, pages, page, maxScroll };
}

function updateCarousel() {
  const { cards, pages, page } = getCarouselInfo();
  if (state.layout === "stacked") {
    document.querySelector("#offer-page").textContent = `${cards.length} recommendations`;
    document.querySelector("#offer-prev").disabled = true;
    document.querySelector("#offer-next").disabled = true;
    updateAutoplayUi();
    return;
  }

  document.querySelector("#offer-page").textContent = `${page} / ${pages}`;
  document.querySelector("#offer-prev").disabled = page <= 1;
  document.querySelector("#offer-next").disabled = page >= pages;
  updateAutoplayUi();
}

function scrollToCarouselPage(page) {
  const { pages, maxScroll } = getCarouselInfo();
  const targetPage = Math.min(pages, Math.max(1, page));
  const left = pages > 1 ? maxScroll * ((targetPage - 1) / (pages - 1)) : 0;
  offerList.scrollTo({ left, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
}

function snapCarouselToNearestCard() {
  const { cards, maxScroll } = getCarouselInfo();
  const card = cards[0];
  if (!card || state.layout === "stacked") return;

  const cardWidth = card.getBoundingClientRect().width;
  if (!cardWidth) return;

  const nearestCard = Math.round(offerList.scrollLeft / cardWidth);
  const left = Math.min(maxScroll, Math.max(0, nearestCard * cardWidth));
  offerList.scrollTo({ left, behavior: "auto" });
}

function moveCarousel(direction, automatic = false) {
  const { page, pages } = getCarouselInfo();
  const target = automatic && page === pages ? 1 : page + direction;
  scrollToCarouselPage(target);
  if (!automatic) scheduleCarousel();
}

function carouselCanPlay() {
  const { pages } = getCarouselInfo();
  return autoplayEnabled
    && !hoverPaused
    && !focusPaused
    && !document.hidden
    && !prefersReducedMotion.matches
    && state.layout !== "stacked"
    && pages > 1;
}

function updateAutoplayUi() {
  const { pages } = getCarouselInfo();
  const available = state.layout !== "stacked" && pages > 1;
  const playing = available && carouselCanPlay();

  offerTimer.hidden = !available;
  offerAutoplay.hidden = !available;
  offerAutoplay.textContent = autoplayEnabled ? "\u2161" : "\u25B6";
  offerAutoplay.title = autoplayEnabled ? "Pause automatic recommendations" : "Play automatic recommendations";
  offerAutoplay.setAttribute("aria-label", offerAutoplay.title);

  if (!available) return;
  if (!playing) {
    offerTimer.textContent = "Paused";
    return;
  }

  const seconds = Math.max(1, Math.ceil((carouselDeadline - Date.now()) / 1000));
  offerTimer.textContent = `Next in ${seconds}s`;
}

function clearCarouselTimers() {
  window.clearTimeout(carouselTimer);
  window.clearInterval(countdownTimer);
}

function scheduleCarousel() {
  clearCarouselTimers();
  if (!carouselCanPlay()) {
    updateAutoplayUi();
    return;
  }

  carouselDeadline = Date.now() + carouselInterval;
  updateAutoplayUi();
  countdownTimer = window.setInterval(updateAutoplayUi, 1000);
  carouselTimer = window.setTimeout(() => {
    moveCarousel(1, true);
    scheduleCarousel();
  }, carouselInterval);
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function getCalculatorMode() {
  if (state.page === "prop") return "prop";
  if (state.site === "positionmath") return "position";
  return "currency";
}

function configureCalculator() {
  const mode = getCalculatorMode();
  const config = {
    currency: {
      title: "USD/KRW calculator",
      directions: ["USD to KRW", "KRW to USD"],
      labels: ["Amount in US dollars", "USD/KRW rate", "Bank / card markup (%)"],
      values: [1000, 1512.45, 0],
      steps: [10, 0.01, 0.1]
    },
    position: {
      title: "Position size inputs",
      directions: ["Risk to size", "Size to risk"],
      labels: ["Account balance (USD)", "Risk per trade (%)", "Stop distance (pips)"],
      values: [10000, 1, 50],
      steps: [100, 0.1, 1]
    },
    prop: {
      title: "Challenge risk inputs",
      directions: ["Static limit", "Trailing limit"],
      labels: ["Starting balance (USD)", "Daily loss limit (%)", "Loss booked today (USD)"],
      values: [10000, 5, 180],
      steps: [100, 0.1, 10]
    }
  }[mode];

  document.querySelector("#calculator-title").textContent = config.title;
  document.querySelector("#direction-primary").textContent = config.directions[0];
  document.querySelector("#direction-secondary").textContent = config.directions[1];
  ["amount", "rate", "markup"].forEach((key, index) => {
    document.querySelector(`#${key}-label`).textContent = config.labels[index];
    const input = document.querySelector(`#${key}-input`);
    input.value = config.values[index];
    input.step = config.steps[index];
  });
  updateCalculator();
}

function updateCalculator() {
  const amount = Number(document.querySelector("#amount-input").value) || 0;
  const rate = Number(document.querySelector("#rate-input").value) || 0;
  const markup = Number(document.querySelector("#markup-input").value) || 0;
  const mode = getCalculatorMode();
  const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
  const labels = [
    document.querySelector("#result-primary-label"),
    document.querySelector("#result-secondary-label"),
    document.querySelector("#result-tertiary-label"),
    document.querySelector("#result-quaternary-label")
  ];
  const results = [
    document.querySelector("#result-primary"),
    document.querySelector("#result-secondary"),
    document.querySelector("#result-tertiary"),
    document.querySelector("#result-quaternary")
  ];
  const note = document.querySelector("#calculator-note");

  if (mode === "currency") {
    const raw = amount * rate;
    const cost = raw * markup / 100;
    const afterMarkup = raw - cost;
    [labels[0].textContent, labels[1].textContent, labels[2].textContent, labels[3].textContent] = ["Korean won", "After markup", "Markup cost", "1 USD"];
    [results[0].textContent, results[1].textContent, results[2].textContent, results[3].textContent] = [
      `${format.format(raw)} KRW`,
      markup ? `${format.format(afterMarkup)} KRW` : "-",
      markup ? `${format.format(cost)} KRW` : "-",
      `${format.format(rate)} KRW`
    ];
    note.textContent = "Reference rates are indicative mid rates. Banks, cards, and brokers may apply a spread.";
    return;
  }

  if (mode === "position") {
    const riskAmount = amount * rate / 100;
    const estimatedLots = markup > 0 ? riskAmount / (markup * 10) : 0;
    [labels[0].textContent, labels[1].textContent, labels[2].textContent, labels[3].textContent] = ["Risk amount", "Estimated size", "Stop distance", "Status"];
    [results[0].textContent, results[1].textContent, results[2].textContent, results[3].textContent] = [
      `$${format.format(riskAmount)}`,
      `${format.format(estimatedLots)} lots`,
      `${format.format(markup)} pips`,
      "Review specs"
    ];
    note.textContent = "Illustrative result assumes USD 10 per pip per standard lot. Verify the symbol specification before use.";
    return;
  }

  const limit = amount * rate / 100;
  const remaining = Math.max(0, limit - markup);
  [labels[0].textContent, labels[1].textContent, labels[2].textContent, labels[3].textContent] = ["Daily loss limit", "Remaining room", "Loss booked", "Status"];
  [results[0].textContent, results[1].textContent, results[2].textContent, results[3].textContent] = [
    `$${format.format(limit)}`,
    `$${format.format(remaining)}`,
    `$${format.format(markup)}`,
    remaining > 0 ? "Within limit" : "Limit reached"
  ];
  note.textContent = "Illustrative only. Each firm defines how closed P&L, floating P&L, commissions, and resets are counted.";
}

siteSelect.addEventListener("change", (event) => {
  state.site = event.target.value;
  if (state.site === "positionmath") {
    state.page = "prop";
    pageSelect.value = "prop";
  }
  render();
  configureCalculator();
});

countrySelect.addEventListener("change", (event) => {
  state.country = event.target.value;
  render();
  showToast(`Visitor country changed to ${countryNames[state.country]}.`);
});

pageSelect.addEventListener("change", (event) => {
  state.page = event.target.value;
  render();
  configureCalculator();
});

document.querySelectorAll("[data-layout]").forEach((button) => {
  button.addEventListener("click", () => {
    state.layout = button.dataset.layout;
    document.querySelectorAll("[data-layout]").forEach((item) => item.classList.toggle("is-active", item === button));
    render();
  });
});

siteSelect.value = state.site;
countrySelect.value = state.country;
pageSelect.value = state.page;
document.querySelectorAll("[data-layout]").forEach((button) => {
  button.classList.toggle("is-active", button.dataset.layout === state.layout);
});

document.querySelectorAll("#amount-input, #rate-input, #markup-input").forEach((input) => {
  input.addEventListener("input", updateCalculator);
});

document.querySelectorAll(".direction-switch button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".direction-switch button").forEach((item) => item.classList.toggle("is-active", item === button));
  });
});

document.querySelector(".brand").addEventListener("click", (event) => event.preventDefault());
document.querySelector("#offer-prev").addEventListener("click", () => moveCarousel(-1));
document.querySelector("#offer-next").addEventListener("click", () => moveCarousel(1));
offerAutoplay.addEventListener("click", () => {
  autoplayEnabled = !autoplayEnabled;
  scheduleCarousel();
});
offerList.addEventListener("mouseenter", () => {
  hoverPaused = true;
  scheduleCarousel();
});
offerList.addEventListener("mouseleave", () => {
  hoverPaused = false;
  scheduleCarousel();
});
offerList.addEventListener("focusin", () => {
  focusPaused = true;
  scheduleCarousel();
});
offerList.addEventListener("focusout", () => {
  window.requestAnimationFrame(() => {
    focusPaused = offerList.contains(document.activeElement);
    scheduleCarousel();
  });
});
offerList.addEventListener("scroll", updateCarousel, { passive: true });
offerList.addEventListener("scrollend", () => {
  snapCarouselToNearestCard();
  if (!hoverPaused && !focusPaused) scheduleCarousel();
});
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    snapCarouselToNearestCard();
    updateCarousel();
    scheduleCarousel();
  }, 120);
});
document.addEventListener("visibilitychange", scheduleCarousel);
prefersReducedMotion.addEventListener("change", (event) => {
  if (event.matches) autoplayEnabled = false;
  scheduleCarousel();
});

render();
configureCalculator();
