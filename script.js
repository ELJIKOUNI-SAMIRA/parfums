
const WHATSAPP_NUMBER = "212600000000";

// LES 7 PARFUMS L·JKO
const products = [
  {
    id: 1,
    name: "Ambre Doré",
    category: "Unisexe",
    price: 420,
    image: "Amber Doré.jpeg",
    description: "Ambre chaleureux et notes précieuses."
  },
  {
    id: 2,
    name: "Ambre Mystique",
    category: "Oud & Ambre",
    price: 470,
    image: "Ambre Mystique.jpeg",
    description: "Ambre intense et accords orientaux."
  },
  {
    id: 3,
    name: "Noir Absolu",
    category: "Homme",
    price: 460,
    image: "Noir Absolu.jpeg",
    description: "Une fragrance profonde et mystérieuse."
  },
  {
    id: 4,
    name: "Rouge Velours",
    category: "Femme",
    price: 390,
    image: "Rouge Velours.jpeg",
    description: "Rose rouge et élégance veloutée."
  },
  {
    id: 5,
    name: "Vanille Royale",
    category: "Femme",
    price: 380,
    image: "Vanille Royale.jpeg",
    description: "Vanille douce et notes gourmandes."
  },
  {
    id: 6,
    name: "Floral L·JKO",
    category: "Femme",
    price: 370,
    image: "floral-ljko.jpeg",
    description: "Fleurs délicates et fraîcheur raffinée."
  },
  {
    id: 7,
    name: "Oud L·JKO",
    category: "Homme",
    price: 450,
    image: "oud-ljko.jpeg",
    description: "Oud profond et bois précieux."
  },
  {
    id: 8,
    name: "Ultime",
    category: "Collection prestige",
    price: 899,
    image: "ultime.jpeg",
    description: "Une fragrance lumineuse et précieuse."
  },
  {
    id: 9,
    name: "Royal Gold",
    category: "Collection prestige",
    price: 1000,
    image: "royal gold.jpeg",
    description: "Un parfum royal aux accents dorés."
  }
];

let cart = [];

// AFFICHER LES 7 PARFUMS
function displayProducts() {
  const container = document.getElementById("products");

  container.innerHTML = products.map(product => `
    <article class="bg-[#170D10] rounded-2xl overflow-hidden border border-[#C99A4A]/40 hover:border-[#C99A4A] transition hover:-translate-y-1">

      <div class="h-64 bg-gradient-to-br from-[#310D18] to-black flex items-center justify-center overflow-hidden">
        <img
          src="${product.image}"
          alt="${product.name} - L·JKO"
          class="w-full h-full object-cover"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        >
        <div style="display:none"
          class="w-full h-full flex-col items-center justify-center text-center p-5">
          <span class="text-4xl text-[#C99A4A] font-serif">L·JKO</span>
          <span class="text-xs tracking-[4px] text-gray-400 mt-3">PARFUM DE LUXE</span>
        </div>
      </div>

      <div class="p-5">
        <p class="text-[#C99A4A] text-xs uppercase tracking-widest">
          ${product.category}
        </p>

        <h3 class="text-2xl font-serif mt-2 text-white">
          ${product.name}
        </h3>

        <p class="text-gray-400 text-sm mt-3 min-h-12">
          ${product.description}
        </p>

        <div class="flex justify-between items-center mt-5 gap-2">
          <span class="text-[#C99A4A] font-bold">
            ${product.price} DH
          </span>

          <button
            onclick="addToCart(${product.id})"
            class="bg-[#650D27] px-4 py-2 rounded-full text-sm hover:bg-[#C99A4A] hover:text-black transition">
            Ajouter
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// AJOUTER AU PANIER
function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
}

// SUPPRIMER UN PRODUIT
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// ACTUALISER LE PANIER
function updateCart() {
  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  document.getElementById("cartCount").textContent = count;

  const container = document.getElementById("cartItems");

  if (cart.length === 0) {
    container.innerHTML =
      '<p class="text-gray-400">Votre panier est vide.</p>';
  } else {
    container.innerHTML = cart.map(item => `
      <div class="flex justify-between items-center border-b border-white/10 py-4">
        <div>
          <h3 class="font-serif text-lg">${item.name}</h3>
          <p class="text-[#C99A4A] text-sm">
            ${item.price} DH × ${item.quantity}
          </p>
        </div>

        <button
          onclick="removeFromCart(${item.id})"
          class="text-red-400 hover:text-white">
          Supprimer
        </button>
      </div>
    `).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartTotal").textContent = total + " DH";
}

// OUVRIR / FERMER LE PANIER
function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("hidden");
}

// COMMANDER SUR WHATSAPP
function checkout() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  const order = cart.map(item =>
    `${item.name} x${item.quantity} = ${item.price * item.quantity} DH`
  ).join("\n");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const message =
    "Bonjour L·JKO, je souhaite commander :\n\n" +
    order +
    "\n\nTotal : " + total + " DH";

  const url =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}

// LANCER LE SITE
displayProducts();
updateCart();
