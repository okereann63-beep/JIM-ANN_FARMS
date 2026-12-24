const FARM_WHATSAPP = "2348130221815";
const waLink = text => "https://wa.me/" + FARM_WHATSAPP + "?text=" + encodeURIComponent(text);

document.querySelectorAll("[data-wa]").forEach(a => a.href = waLink(a.dataset.wa));

const form = document.getElementById("bookForm");
if (form) {
  const { item, qty } = form.elements;
  const chosen = new URLSearchParams(location.search).get("item");
  if (item.options[chosen]) item.selectedIndex = chosen;

  const total = () => {
    const price = Number(item.options[item.selectedIndex].dataset.price);
    return price ? "₦" + (price * qty.value).toLocaleString() : "To be confirmed";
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
Item: ${item.value}
Quantity: ${d.get("qty")}
Date needed: ${d.get("date")}
Estimated total: ${total()}
Note: ${d.get("note") || "None"}`);
  });
}
