// ---------- Sample data (replace with your backend/API later) ----------
let wishlist = [
  { id: 1, name: "Wooden Classical Chair", sku: "RNT-1001", img: "https://picsum.photos/seed/chair/200", oldPrice: 405, price: 375, days: 1, stock: 8,  added: "September 21, 2023" },
  { id: 2, name: "Canon DSLR Camera",      sku: "RNT-1002", img: "https://picsum.photos/seed/camera/200", oldPrice: null, price: 505, days: 1, stock: 3,  added: "September 21, 2023" },
  { id: 3, name: "Mountain Bike",          sku: "RNT-1003", img: "https://picsum.photos/seed/bike/200",   oldPrice: null, price: 300, days: 2, stock: 0,  added: "September 21, 2023" },
  { id: 4, name: "Party Sound System",     sku: "RNT-1004", img: "https://picsum.photos/seed/speaker/200", oldPrice: 705, price: 545, days: 1, stock: 5, added: "September 21, 2023" }
];

let cart = [];

const body = document.getElementById("wishlistBody");
const emptyState = document.getElementById("emptyState");
const cartCount = document.getElementById("cartCount");
const selectAll = document.getElementById("selectAll");
const toast = document.getElementById("toast");

const money = n => "$" + n.toLocaleString("en-US");

// ---------- Render ----------
function render() {
  body.innerHTML = "";

  wishlist.forEach(item => {
    const inStock = item.stock > 0;
    const tr = document.createElement("tr");
    tr.dataset.id = item.id;

    tr.innerHTML = `
      <td><input type="checkbox" class="row-check" /></td>
      <td>
        <div class="product">
          <img src="${item.img}" alt="${item.name}"
               onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22><rect width=%2264%22 height=%2264%22 fill=%22%23e8e8e8%22/></svg>'" />
          <div>
            <div class="product-name">${item.name}</div>
            <div class="product-sku">SKU: ${item.sku}</div>
          </div>
        </div>
      </td>
      <td>
        <div class="stepper">
          <button data-act="minus" aria-label="Decrease days">&minus;</button>
          <span>${item.days}</span>
          <button data-act="plus" aria-label="Increase days">+</button>
        </div>
      </td>
      <td>
        ${item.oldPrice ? `<span class="old-price">${money(item.oldPrice)}</span>` : ""}
        <span class="new-price">${money(item.price)}</span>
      </td>
      <td><strong>${money(item.price * item.days)}</strong></td>
      <td class="${inStock ? "in-stock" : "out-stock"}">
        ${inStock ? item.stock + " available" : "Out of stock"}
      </td>
      <td>
        <div class="actions">
          <button class="icon-btn" data-act="view" title="Quick view">&#128065;</button>
          <button class="btn btn-dark" data-act="rent" ${inStock ? "" : "disabled"}>Rent Now</button>
          <button class="icon-btn" data-act="remove" title="Remove">&#128465;</button>
        </div>
        <div class="added-on">Added on: ${item.added}</div>
      </td>
    `;
    body.appendChild(tr);
  });

  const empty = wishlist.length === 0;
  emptyState.classList.toggle("hidden", !empty);
  document.querySelector(".wishlist").classList.toggle("hidden", empty);
  selectAll.checked = false;
  cartCount.textContent = cart.length;
}

// ---------- Helpers ----------
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

function rentItem(item) {
  if (item.stock === 0) return;
  cart.push({ ...item });
  wishlist = wishlist.filter(i => i.id !== item.id);
  showToast(`"${item.name}" added to cart`);
}

// ---------- Row actions (event delegation) ----------
body.addEventListener("click", e => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;

  const id = Number(btn.closest("tr").dataset.id);
  const item = wishlist.find(i => i.id === id);

  switch (btn.dataset.act) {
    case "plus":
      if (item.days < 30) item.days++;
      break;
    case "minus":
      if (item.days > 1) item.days--;
      break;
    case "remove":
      wishlist = wishlist.filter(i => i.id !== id);
      showToast("Removed from wishlist");
      break;
    case "rent":
      rentItem(item);
      break;
    case "view":
      alert(`${item.name}\nSKU: ${item.sku}\nPrice: ${money(item.price)} / day`);
      return;
  }
  render();
});

// ---------- Select all / bulk actions ----------
selectAll.addEventListener("change", () => {
  document.querySelectorAll(".row-check").forEach(c => (c.checked = selectAll.checked));
});

function getSelectedIds() {
  return [...document.querySelectorAll(".row-check:checked")]
    .map(c => Number(c.closest("tr").dataset.id));
}

document.getElementById("removeSelected").addEventListener("click", () => {
  const ids = getSelectedIds();
  if (!ids.length) return showToast("Select items first");
  wishlist = wishlist.filter(i => !ids.includes(i.id));
  render();
  showToast("Selected items removed");
});

document.getElementById("rentSelected").addEventListener("click", () => {
  const ids = getSelectedIds();
  if (!ids.length) return showToast("Select items first");
  wishlist.filter(i => ids.includes(i.id)).forEach(rentItem);
  render();
});

render();