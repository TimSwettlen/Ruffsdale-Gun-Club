(() => {
  const items = [
    { id:"mug", name:"Ruffsdale Club Coffee Mug", price:10, detail:"Club mug advertised at $10. Confirm current availability with the club.", image:"assets/mugs.webp", alt:"Ruffsdale Gun Club coffee mug sale flyer", note:"Advertised price · availability to confirm" },
    { id:"card", name:"10-Round Practice Card", price:50, detail:"Ten practice rounds for $50, as previously advertised. Confirm current offer before purchase.", image:"assets/demo-round-card.svg", alt:"Illustration of a ten-round practice card", note:"Previously advertised · confirm current offer" },
    { id:"hat", name:"Ruffsdale Club Hat", price:null, detail:"Club apparel concept. Design, price and availability to be confirmed.", image:"assets/demo-hat.svg", alt:"Illustration of a club hat", note:"Proposed merchandise" }
  ];
  const cart = new Map();
  const $ = selector => document.querySelector(selector);
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const money = n => n === null ? "Price to be confirmed" : n.toLocaleString("en-US", {style:"currency",currency:"USD"});
  function renderProducts() {
    items.forEach(item => {
      const card = node("article", "product-card");
      const img = node("img", "product-img");
      img.src = item.image; img.alt = item.alt; img.loading = "lazy";
      const body = node("div", "product-body");
      body.append(node("p", "eyebrow", item.note), node("h3", "", item.name), node("p", "", item.detail), node("strong", "product-price", money(item.price)));
      const button = node("button", "btn shop-btn", "Add to interest list");
      button.type = "button";
      button.addEventListener("click", () => {
        cart.set(item.id, (cart.get(item.id) || 0) + 1);
        renderCart();
      });
      body.append(button); card.append(img, body); $("#products").append(card);
    });
  }
  function renderCart() {
    const list = $("#cart-items"); list.replaceChildren();
    let count = 0;
    for (const [id, quantity] of cart) {
      const item = items.find(x => x.id === id); count += quantity;
      const row = node("div", "cart-line");
      row.append(node("strong", "", item.name), node("span", "", `Quantity: ${quantity}`));
      list.append(row);
    }
    if (!count) list.append(node("p", "muted", "No items selected."));
    $("#checkout").disabled = count === 0;
  }
  renderProducts(); renderCart();
  const dialog = $("#shop-dialog");
  $("#checkout").addEventListener("click", () => {
    const review = $("#checkout-review"); review.replaceChildren();
    for (const [id, quantity] of cart) {
      const item = items.find(x => x.id === id);
      review.append(node("p", "", `${quantity} × ${item.name}`));
    }
    dialog.showModal();
  });
  $("#shop-close").addEventListener("click", () => dialog.close());
  $("#place-demo").addEventListener("click", () => {
    dialog.close();
    cart.clear(); renderCart();
    $("#order-status").textContent = "Interest list cleared. No order was submitted. Please contact the club for availability.";
  });
})();