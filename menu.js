(function () {
  var SHOP_PHONE = "9876543210";
  var SHOP_WHATSAPP = "919876543210";
  var SHEET_CSV_URL = "";

  var MENU_ITEMS = [
    {id:1, cat:"nashta", tag:"Bestseller", name:"Special Crispy Samosa (2 Pcs)", desc:"Garma-garam crispy samosa special chutney varieties ke saath.", price:30, img:"https://images.pexels.com/photos/14477873/pexels-photo-14477873.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:2, cat:"nashta", tag:"Hot Snack", name:"Stuffed Bread Pakoda (2 Pcs)", desc:"Aloo-masala stuffing wala kurkura garam bread pakoda.", price:40, img:"https://images.pexels.com/photos/23266987/pexels-photo-23266987.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:3, cat:"nashta", tag:"Morning", name:"Indori Style Poha (1 Plate)", desc:"Sev, moongfali aur nimbu ke saath subah ka tasty nashta.", price:30, img:"https://images.pexels.com/photos/30769669/pexels-photo-30769669.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:4, cat:"nashta", tag:"Hot Sweet", name:"Garma-Garam Jalebi (250g)", desc:"Kurkuri aur rasili taza jalebi subah aur shaam ke liye.", price:60, img:"https://images.pexels.com/photos/36460909/pexels-photo-36460909.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:5, cat:"mithai", tag:"Super Hit", name:"Hot Gulab Jamun (2 Pcs)", desc:"Naram, garma-garam chashni wale shuddh khoya gulab jamun.", price:40, img:"https://images.pexels.com/photos/7406888/pexels-photo-7406888.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:6, cat:"mithai", tag:"Pure Veg", name:"Motichoor Laddu (500g)", desc:"Puja, birthday aur tyohaar ke liye taza motichoor laddu.", price:160, img:"https://images.pexels.com/photos/18488302/pexels-photo-18488302.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:7, cat:"mithai", tag:"Traditional", name:"Besan Laddu & Barfi (500g)", desc:"Desi swaad aur shuddh samagri se bani swadisht mithai.", price:180, img:"https://images.pexels.com/photos/18488312/pexels-photo-18488312.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:8, cat:"mithai", tag:"Gift Pack", name:"Assorted Mix Mithai (1 Kg)", desc:"Shaadi aur family gift ke liye special mixed mithai box.", price:360, img:"https://images.pexels.com/photos/38524183/pexels-photo-38524183.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:9, cat:"cake", tag:"Eggless", name:"Fresh Vanilla Fruit Cake (500g)", desc:"Soft sponge aur fresh cream birthday cake.", price:300, img:"https://images.pexels.com/photos/30177790/pexels-photo-30177790.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:10, cat:"cake", tag:"Popular", name:"Chocolate Truffle Cake (500g)", desc:"Rich chocolate flavor, cake par naam likhna free.", price:350, img:"https://images.pexels.com/photos/34450950/pexels-photo-34450950.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:11, cat:"fastfood", tag:"Evening", name:"Desi Veg Chowmein (Full)", desc:"Spicy street-style noodles fresh sabziyon ke saath.", price:60, img:"https://images.pexels.com/photos/34170981/pexels-photo-34170981.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:12, cat:"fastfood", tag:"Must Try", name:"Kulhad Masala Chai (2 Cups)", desc:"Samosa aur bread pakoda ke saath garma-garam chai.", price:25, img:"https://images.pexels.com/photos/11413997/pexels-photo-11413997.jpeg?auto=compress&cs=tinysrgb&w=600"}
  ];

  var currentCat = "all";
  var cart = {};

  function initLinks() {
    var c1 = document.getElementById("headerCallBtn");
    var c2 = document.getElementById("bottomCallBtn");
    var w1 = document.getElementById("bottomWaBtn");
    if (c1) c1.href = "tel:+91" + SHOP_PHONE;
    if (c2) c2.href = "tel:+91" + SHOP_PHONE;
    if (w1) w1.href = "https://wa.me/" + SHOP_WHATSAPP + "?text=" + encodeURIComponent("Namaste THE SAMOSA WALA, mujhe menu aur order ki jankari chahiye.");
  }

  function renderMenu() {
    var grid = document.getElementById("menuGrid");
    if (!grid) return;
    var html = "";
    for (var i = 0; i < MENU_ITEMS.length; i++) {
      var it = MENU_ITEMS[i];
      if (currentCat !== "all" && it.cat !== currentCat) continue;
      var q = cart[it.id] || 0;
      var btn = q === 0
        ? '<button class="add-circle" onclick="chgQty(' + it.id + ',1)">+</button>'
        : '<div class="qty-pill"><button onclick="chgQty(' + it.id + ',-1)">-</button><span>' + q + '</span><button onclick="chgQty(' + it.id + ',1)">+</button></div>';
      html += '<div class="m-card">'
        + '<div class="m-img-box"><img src="' + it.img + '" alt="' + it.name + '" loading="lazy" /><span class="m-tag">' + it.tag + '</span></div>'
        + '<div class="m-body"><div class="m-name">' + it.name + '</div><div class="m-desc">' + it.desc + '</div>'
        + '<div class="m-foot"><div class="m-price">₹' + it.price + '</div>' + btn + '</div></div></div>';
    }
    grid.innerHTML = html;
  }

  function updateCart() {
    var cnt = 0, tot = 0;
    for (var id in cart) {
      for (var i = 0; i < MENU_ITEMS.length; i++) {
        if (MENU_ITEMS[i].id == id) { cnt += cart[id]; tot += MENU_ITEMS[i].price * cart[id]; }
      }
    }
    var bar = document.getElementById("cartBar");
    if (!bar) return;
    if (cnt > 0) {
      bar.classList.add("show");
      document.getElementById("cartCount").textContent = cnt + (cnt === 1 ? " Item" : " Items");
      document.getElementById("cartTotal").textContent = "₹" + tot;
    } else {
      bar.classList.remove("show");
    }
  }

  window.filterMenu = function (cat, el) {
    currentCat = cat;
    var cards = document.querySelectorAll(".cat-card");
    for (var i = 0; i < cards.length; i++) cards[i].classList.remove("active");
    if (el) el.classList.add("active");
    renderMenu();
  };

  window.chgQty = function (id, diff) {
    var n = (cart[id] || 0) + diff;
    if (n <= 0) delete cart[id]; else cart[id] = n;
    renderMenu();
    updateCart();
  };

  window.sendCart = function () {
    var lines = ["Namaste THE SAMOSA WALA, mera order note kar lijiye:"];
    var tot = 0;
    for (var id in cart) {
      for (var i = 0; i < MENU_ITEMS.length; i++) {
        if (MENU_ITEMS[i].id == id) {
          var s = MENU_ITEMS[i].price * cart[id];
          tot += s;
          lines.push("- " + MENU_ITEMS[i].name + " x " + cart[id] + " = Rs." + s);
        }
      }
    }
    lines.push("Total: Rs." + tot);
    lines.push("Please confirm kar dijiye.");
    window.open("https://wa.me/" + SHOP_WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
  };

  function parseCSVLine(line) {
    var res = [], cur = "", inQ = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (c === '"') { inQ = !inQ; }
      else if (c === ',' && !inQ) { res.push(cur.trim()); cur = ""; }
      else { cur += c; }
    }
    res.push(cur.trim());
    return res;
  }

  function loadGoogleSheet() {
    if (!SHEET_CSV_URL) return;
    fetch(SHEET_CSV_URL).then(function (r) { return r.text(); }).then(function (txt) {
      var rows = txt.split(/\r?\n/), list = [];
      for (var i = 1; i < rows.length; i++) {
        if (!rows[i].trim()) continue;
        var col = parseCSVLine(rows[i]);
        if (col.length >= 6 && col[2]) {
          list.push({id: i, cat: (col[0] || "nashta").toLowerCase(), tag: col[1] || "Fresh", name: col[2], desc: col[3] || "", price: Number(col[4]) || 0, img: col[5] || MENU_ITEMS[0].img});
        }
      }
      if (list.length > 0) { MENU_ITEMS = list; renderMenu(); }
    }).catch(function () {});
  }

  var formEl = document.getElementById("customOrderForm");
  if (formEl) {
    formEl.onsubmit = function (e) {
      e.preventDefault();
      var msg = "Namaste THE SAMOSA WALA,\nNaya Order:\n- Naam: " + document.getElementById("custName").value.trim()
        + "\n- Type: " + document.getElementById("orderType").value
        + "\n- Details: " + document.getElementById("orderDetails").value.trim()
        + "\n- Time: " + document.getElementById("pickupTime").value.trim();
      window.open("https://wa.me/" + SHOP_WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
    };
  }

  initLinks();
  renderMenu();
  loadGoogleSheet();
})();
