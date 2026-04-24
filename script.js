const products = [
  { id: 1, name: "Urban Bomber", price: 2999, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800" },
  { id: 2, name: "Silk Gown", price: 4500, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800" },
  { id: 3, name: "Classic Tee", price: 799, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800" },
  { id: 4, name: "Denim Jeans", price: 1899, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800" },
  { id: 5, name: "Luxury Hoodie", price: 2499, image: "https://avatars.mds.yandex.net/i?id=f9e297ff68e791e781adff8c592329515d93eece-5323298-images-thumbs&n=13" },
  { id: 6, name: "Suede Boots", price: 3200, image: "https://avatars.mds.yandex.net/i?id=ec2268875993abfd8d4493495e5b52d3ddc8851c-9102364-images-thumbs&n=13" },
  { id: 7, name: "Linen Shirt", price: 1299, image: "https://avatars.mds.yandex.net/i?id=66bc470fcaefad98c44601565bcb75e447979388-4662397-images-thumbs&n=13" },
  { id: 8, name: "Summer Chinos", price: 1500, image: "https://avatars.mds.yandex.net/i?id=e3cf85ef62d2d967417c727479861ff6f8e2cbd7-5273845-images-thumbs&n=13" }
];

// --- INITIALIZATION ---
function initHome() {
  const list = document.getElementById("product-list");
  if (list) {
    list.innerHTML = products.map(p => `
      <div class="product">
        <img src="${p.image}">
        <div class="product-info">
          <h3>${p.name}</h3>
          <p style="color:var(--accent); font-weight:800;">₹${p.price}</p>
          <button onclick="addToCart(${p.id})" class="btn">Add to Cart</button>
        </div>
      </div>
    `).join('');
  }
  updateCartCount();
  checkAuth(); // This triggers the welcome message
}

// --- AUTHENTICATION LOGIC ---

function checkAuth() {
  const user = JSON.parse(localStorage.getItem("user"));
  const auth = document.getElementById("auth-link");
  const banner = document.getElementById("welcome-banner");

  if (auth) {
    if (user) {
      // User is logged in
      auth.innerText = "Logout";
      auth.href = "#";
      auth.onclick = logout;
      
      // ✅ Displaying the Welcome Message
      if (banner) {
        banner.style.display = "block";
        banner.style.background = "var(--card-bg)"; // Matches your luxury theme
        banner.style.color = "var(--accent)";
        banner.style.borderBottom = "1px solid var(--border)";
        banner.innerHTML = `<h3 style="margin:0; font-size:1rem; letter-spacing:1px;">Welcome back, ${user.name}!</h3>`;
      }
    } else {
      // User is logged out
      auth.innerText = "Login";
      auth.href = "login.html";
      auth.onclick = null;
      if (banner) banner.style.display = "none";
    }
  }
}

function signup() {
  const name = document.getElementById("username").value;
  const phone = document.getElementById("userphone").value;
  const location = document.getElementById("userlocation").value;
  const landmark = document.getElementById("userlandmark").value;
  const address = document.getElementById("useraddress").value;

  if (!name || !phone || !address) {
    return alert("Please fill in Name, Phone, and Address.");
  }

  const userData = { name, phone, location, landmark, address };

  localStorage.setItem("user", JSON.stringify(userData));
  
  // ✅ Pause with an alert so user sees success, then redirect to Home
  alert("Account created successfully! Welcome to HANGER.");
  window.location.href = "index.html"; 
}

function login() {
  const nameInput = document.getElementById("login-name").value;
  const phoneInput = document.getElementById("login-phone").value;
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    alert("No account found. Please sign up first.");
    window.location.href = "signup.html";
    return;
  }

  if (nameInput === storedUser.name && phoneInput === storedUser.phone) {
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid details. Please try again.");
  }
}

function logout(e) {
  if (e) e.preventDefault();
  localStorage.removeItem("user");
  window.location.href = "index.html"; 
}

// --- CART LOGIC ---

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let p = products.find(x => x.id === id);
  let item = cart.find(x => x.id === id);
  
  item ? item.qty++ : cart.push({...p, qty: 1});
  
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to cart!");
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById("count");
  if (badge) badge.innerText = count;
}

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let div = document.getElementById("cart-items");
  let totalDisplay = document.getElementById("total");
  let total = 0;
  
  if (!div) return;

  div.innerHTML = cart.length ? "" : "<p style='text-align:center;'>Your cart is empty.</p>";
  
  cart.forEach(item => {
    total += item.price * item.qty;
    div.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}">
        <div style="flex-grow:1">
            <h4 style="margin:0;">${item.name}</h4>
            <p style="margin:0;">₹${item.price} x ${item.qty}</p>
        </div>
        <button onclick="removeItem(${item.id})" style="color:#ef4444; background:none; border:none; cursor:pointer; font-weight:bold;">✕</button>
      </div>`;
  });
  if (totalDisplay) totalDisplay.innerText = total;
}

function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("cart")).filter(i => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

// --- CHECKOUT LOGIC ---

function goCheckout() {
  if (!localStorage.getItem("user")) {
    alert("Please sign up or login to continue to checkout.");
    window.location.href = "signup.html"; 
    return;
  }
  window.location.href = "checkout.html";
}

function loadCheckout() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalDisplay = document.getElementById("checkout-total");
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    if (document.getElementById("name")) document.getElementById("name").value = user.name;
    if (document.getElementById("address")) {
        // Build address including landmark and location
        const fullAddress = `${user.landmark ? user.landmark + ', ' : ''}${user.location ? user.location + ', ' : ''}${user.address}`;
        document.getElementById("address").value = fullAddress;
    }
  }

  let total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  if (totalDisplay) totalDisplay.innerText = `Total: ₹${total}`;
}

function placeOrder() {
  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;

  if (!name || !address) return alert("Please fill in your name and delivery address.");

  const checkoutCard = document.getElementById("checkout-card");
  const successMsg = document.getElementById("success-message");

  if (checkoutCard && successMsg) {
    checkoutCard.style.display = "none";
    successMsg.style.display = "block";
  } else {
    alert("Order Confirmed! Thank you for shopping with HANGER.");
    window.location.href = "index.html";
  }

  localStorage.removeItem("cart");
  updateCartCount();
}