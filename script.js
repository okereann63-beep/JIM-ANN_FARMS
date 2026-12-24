const FARM_WHATSAPP = "2348130221815";
// Edit prices here. 0 means "Ask for price".
const PRODUCTS = [
  ["🐔", "Broiler (6 weeks)", 15000],
  ["🐣", "Day-old chicks", 0],
  ["🐓", "Noiler", 0],
  ["🦃", "Turkey", 0],
  ["🐟", "Fresh fish", 0],
  ["🌱", "Fowl droppings (manure), per bag", 1000]
];
const waLink = text => "https://wa.me/" + FARM_WHATSAPP + "?text=" + encodeURIComponent(text);
const money = n => n ? "₦" + n.toLocaleString() : "Ask for price";

document.querySelectorAll("[data-wa]").forEach(a => a.href = waLink(a.dataset.wa));

const list = document.querySelector(".prices, #priceList");
if (list) list.innerHTML = PRODUCTS.map(([icon, name, price], i) =>
  `<li><span>${icon}</span><b>${name}</b><em>${money(price)}</em><a class="btn" href="booking.html?item=${i}">Book</a></li>`).join("");

const form = document.getElementById("bookForm");
if (form) {
  const { item, qty } = form.elements;
  item.innerHTML = PRODUCTS.map(([, name], i) => `<option value="${i}">${name}</option>`).join("");
  const chosen = new URLSearchParams(location.search).get("item");
  if (PRODUCTS[chosen]) item.value = chosen;

  const total = () => {
    const price = PRODUCTS[item.value][2];
    return price ? money(price * qty.value) : "To be confirmed";
  };
  const show = () => document.getElementById("total").textContent = "Estimated total: " + total();
  form.addEventListener("input", show);
  show();

  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    location.href = waLink(
`Hello Jim-Ann Farms, I want to book.
Name: ${d.get("name")}
Phone: ${d.get("phone")}
Item: ${PRODUCTS[item.value][1]}
Quantity: ${d.get("qty")}
Date needed: ${d.get("date")}
Estimated total: ${total()}
Note: ${d.get("note") || "None"}`);
  });
}
