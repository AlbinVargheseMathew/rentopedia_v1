// Filter - All / Pending / Confirmed / Completed / Cancelled
function filterOrder(status, btn){
  document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  let cards = document.querySelectorAll(".order");
  let count = 0;
  cards.forEach(card => {
    if(status === "all" || card.getAttribute("data-status") === status){
      card.style.display = "flex";
      count++;
    } else {
      card.style.display = "none";
    }
  });
  document.getElementById("empty").style.display = count === 0 ? "block" : "none";
}

function viewDetails(name){
  alert(name + "\n\nOrder Details:\nOwner: Verified Owner\nPickup: 10 AM, Cherthala\nPayment: Paid");
}

function cancelOrder(btn){
  if(confirm("Should I cancel this??")){
    let card = btn.closest(".order");
    card.setAttribute("data-status", "cancelled");
    let badge = card.querySelector(".badge");
    badge.innerText = "Cancelled";
    badge.className = "badge cancelled";
    // Cancel button maatti Rebook aakku
    btn.innerText = "🔄 Rebook";
    btn.className = "btn-outline";
    btn.onclick = function(){ bookAgain("Item"); };
    alert("The order has been cancelled, and the refund will be credited within 24 hours..");
  }
}

function bookAgain(name){
  alert(name + " Go home to book it again...");
  window.location.href = "index.html";
}