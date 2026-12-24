// EDIT YOUR NUMBER AND PRICES HERE
const FARM_WHATSAPP = "2348130221815";
const PRODUCTS = [
  // price: a number in naira, or null to show "Ask for price"
  { icon: "🐔", name: "Broiler (6 weeks)", price: 15000 },
  { icon: "🐣", name: "Day-old chicks", price: null },
  { icon: "🐓", name: "Noiler", price: null },
  { icon: "🦃", name: "Turkey", price: null },
  { icon: "🐟", name: "Fresh fish", price: null },
  { icon: "🌱", name: "Fowl droppings (organic manure)", price: null }
];

const waLink = text => `https://wa.me/${FARM_WHATSAPP}?text=${encodeURIComponent(text)}`;
const money = p => p === null ? "Ask for price" : "₦" + p.toLocaleString("en-NG");

document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = waLink(a.dataset.wa);
  a.target = "_blank";
  a.rel = "noopener";
});

const list = document.getElementById("priceList");
if (list) list.innerHTML = PRODUCTS.map((p, i) =>
  `<li><span class="icon" aria-hidden="true">${p.icon}</span><span class="name">${p.name}</span>
   <span class="price">${money(p.price)}</span><a class="btn light" href="booking.html?item=${i}">Book</a></li>`).join("");

const form = document.getElementById("bookForm");
if (form) {
  const { item, qty, date } = form.elements;
  item.innerHTML = PRODUCTS.map((p, i) => `<option value="${i}">${p.name}</option>`).join("");
  item.value = PRODUCTS[new URLSearchParams(location.search).get("item")] ? new URLSearchParams(location.search).get("item") : "0";
  date.min = new Date().toLocaleDateString("en-CA");

  const total = () => {
    const price = PRODUCTS[item.value].price;
    return price === null ? "To be confirmed" : money(price * Number(qty.value));
  };
  const showTotal = () => document.getElementById("total").textContent = "Estimated total: " + total();
  form.addEventListener("input", showTotal);
  showTotal();

  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    location.href = waLink(
`Hello Jim-Ann Farms, I want to book.
Name: ${d.get("name")}
Phone: ${d.get("phone")}
Item: ${PRODUCTS[item.value].name}
Quantity: ${d.get("qty")}
Date needed: ${d.get("date")}
${d.get("how")}
Estimated total: ${total()}
Note: ${d.get("note") || "None"}`);
  });
}
