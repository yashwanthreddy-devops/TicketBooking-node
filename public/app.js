const catalog = {
  movies: {
    icon: "▣", title: "Find a movie", subtitle: "Pick a film and make it a night.",
    fromLabel: "CITY / CINEMA", fromPlaceholder: "Search movies or cinemas", toVisible: false,
    resultsTitle: "Popular right now", quantityLabel: "TICKETS",
    items: [
      { name: "The Last Orbit", meta: "Sci-fi · 2h 08m · English", price: 220, tag: "NOW SHOWING", art: "purple", symbol: "✦" },
      { name: "Midnight in Mumbai", meta: "Drama · 2h 16m · Hindi", price: 180, tag: "CROWD FAVOURITE", art: "orange", symbol: "☾" },
      { name: "Laugh Out Loud", meta: "Comedy · 1h 52m · Telugu", price: 160, tag: "FEEL-GOOD PICK", art: "pink", symbol: "☺" }
    ]
  },
  trains: {
    icon: "↝", title: "Find a train", subtitle: "The scenic route starts right here.",
    fromLabel: "FROM STATION", fromPlaceholder: "e.g. Hyderabad", toVisible: true,
    toLabel: "TO STATION", toPlaceholder: "e.g. Bengaluru",
    resultsTitle: "Suggested train options", quantityLabel: "PASSENGERS",
    items: [
      { name: "Deccan Express", meta: "06:15 AM · 8h 20m · 2A / 3A", price: 680, tag: "POPULAR ROUTE", art: "blue", symbol: "↝" },
      { name: "Intercity Superfast", meta: "10:40 AM · 7h 05m · CC", price: 520, tag: "FAST OPTION", art: "green", symbol: "▰" },
      { name: "Nightline Express", meta: "09:30 PM · 9h 10m · SL", price: 390, tag: "OVERNIGHT", art: "purple", symbol: "☾" }
    ]
  },
  buses: {
    icon: "▰", title: "Find a bus", subtitle: "Your next road trip is calling.",
    fromLabel: "FROM CITY", fromPlaceholder: "e.g. Chennai", toVisible: true,
    toLabel: "TO CITY", toPlaceholder: "e.g. Bengaluru",
    resultsTitle: "Popular bus routes", quantityLabel: "PASSENGERS",
    items: [
      { name: "Metro Luxury AC", meta: "07:00 AM · 6h 30m · AC Seater", price: 650, tag: "TOP RATED", art: "green", symbol: "▰" },
      { name: "Roadrunner Sleeper", meta: "10:15 PM · 7h 10m · Sleeper", price: 820, tag: "NIGHT JOURNEY", art: "orange", symbol: "☾" },
      { name: "CityLink Volvo", meta: "02:30 PM · 5h 55m · AC Seater", price: 580, tag: "GREAT VALUE", art: "blue", symbol: "↗" }
    ]
  }
};

let activeCategory = "movies";
let selectedItem = null;
const $ = (id) => document.getElementById(id);
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$("dateInput").min = localDate;
$("dateInput").value = localDate;
$("bookingDate").min = localDate;
$("bookingDate").value = localDate;

function render(category, filter = "") {
  const config = catalog[category];
  $("categoryIcon").textContent = config.icon;
  $("panelTitle").textContent = config.title;
  $("panelSubtitle").textContent = config.subtitle;
  $("fromLabel").textContent = config.fromLabel;
  $("fromInput").placeholder = config.fromPlaceholder;
  $("toField").style.display = config.toVisible ? "flex" : "none";
  if (config.toVisible) {
    $("toField").querySelector("span").textContent = config.toLabel;
    $("toInput").placeholder = config.toPlaceholder;
  }
  $("resultsTitle").textContent = config.resultsTitle;
  const query = filter.toLowerCase();
  const items = config.items.filter(item => `${item.name} ${item.meta}`.toLowerCase().includes(query));
  $("resultCount").textContent = `${String(items.length).padStart(2, "0")} OPTIONS`;
  $("results").innerHTML = items.length ? items.map((item, index) => `
    <article class="option-card" style="animation-delay:${index * 90}ms">
      <div class="card-art ${item.art}"><span class="card-tag">${item.tag}</span><span class="art-symbol">${item.symbol}</span></div>
      <div class="card-body"><h4>${item.name}</h4><div class="card-meta">${item.meta}</div>
        <div class="card-bottom"><div class="price">₹${item.price.toLocaleString("en-IN")} <small>/ person</small></div>
          <button class="book-button" data-item="${encodeURIComponent(item.name)}">Book now ↗</button></div>
      </div>
    </article>`).join("") : `<p class="empty-state">No matches found. Try another search.</p>`;
  $("results").querySelectorAll(".book-button").forEach(button => {
    button.addEventListener("click", () => openBooking(config.items.find(item => item.name === decodeURIComponent(button.dataset.item))));
  });
}

function openBooking(item) {
  selectedItem = item;
  $("modalTitle").textContent = `Book ${activeCategory.slice(0, -1)}`;
  $("modalItem").textContent = `${item.name} · ₹${item.price.toLocaleString("en-IN")} per person`;
  $("bookingDate").value = $("dateInput").value || localDate;
  $("quantityLabel").textContent = catalog[activeCategory].quantityLabel;
  $("bookingMessage").textContent = "";
  $("modalBackdrop").classList.add("open");
  $("modalBackdrop").setAttribute("aria-hidden", "false");
  $("customerName").focus();
}

function closeBooking() {
  $("modalBackdrop").classList.remove("open");
  $("modalBackdrop").setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    activeCategory = tab.dataset.category;
    $("fromInput").value = "";
    $("toInput").value = "";
    render(activeCategory);
  });
});

$("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const filter = $("fromInput").value.trim();
  render(activeCategory, filter);
  $("resultsTitle").textContent = filter ? `Results for “${filter}”` : catalog[activeCategory].resultsTitle;
});

$("modalClose").addEventListener("click", closeBooking);
$("modalBackdrop").addEventListener("click", event => {
  if (event.target === $("modalBackdrop")) closeBooking();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeBooking();
});

$("bookingForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!selectedItem) return;
  const payload = {
    category: activeCategory,
    item: selectedItem.name,
    date: $("bookingDate").value,
    quantity: Number($("quantity").value),
    customerName: $("customerName").value.trim()
  };
  const button = event.submitter;
  button.disabled = true;
  button.textContent = "Confirming...";
  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Booking failed.");
    $("bookingMessage").innerHTML = `✓ ${data.message}<br><strong>Booking reference: ${data.booking.bookingId}</strong>`;
    $("bookingForm").reset();
  } catch (error) {
    $("bookingMessage").textContent = error.message;
  } finally {
    button.disabled = false;
    button.innerHTML = 'Confirm booking <span>→</span>';
  }
});

render(activeCategory);
