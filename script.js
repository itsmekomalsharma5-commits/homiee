// Homiee – Handmade Crafts Store
// Vanilla JS: product rendering, filters, cart, testimonials, newsletter

const products = [
  // Home Décor
  {
    id: "soy-candles",
    name: "Layered Crystal Soy Candles",
    description: "Hand‑poured soy wax with soft crystals, blush & sage layers.",
    price: 899,
    categories: ["Home Décor", "Trending"],
    tag: "New",
  },
  {
    id: "resin-coasters",
    name: "Resin Coasters & Trays",
    description: "Warm‑toned resin coasters with subtle gold leaf details.",
    price: 749,
    categories: ["Home Décor"],
  },
  {
    id: "macrame-hanging",
    name: "Macramé Wall Hanging",
    description: "Boho macramé with tassels in muted beige & sage.",
    price: 1299,
    categories: ["Home Décor", "Trending"],
  },
  {
    id: "wood-signs",
    name: "Hand‑Painted Wooden Signs",
    description: "Soft lettering on hand‑stained wood for cozy corners.",
    price: 599,
    categories: ["Home Décor"],
  },
  {
    id: "pillow-covers",
    name: "Decorative Pillow Covers",
    description: "Pastel textured pillow covers for couches & reading nooks.",
    price: 699,
    categories: ["Home Décor"],
  },
  {
    id: "clay-vases",
    name: "Clay Vases & Planters",
    description: "Matte clay vases with a slightly warm, grainy finish.",
    price: 899,
    categories: ["Home Décor"],
  },
  {
    id: "dreamcatchers",
    name: "Dreamcatchers",
    description: "Soft feathers, muted beads, and hand‑woven details.",
    price: 649,
    categories: ["Home Décor"],
  },
  {
    id: "handmade-clocks",
    name: "Handmade Wall Clocks",
    description: "Minimal wooden clock with pastel hands and quiet ticking.",
    price: 1499,
    categories: ["Home Décor"],
  },

  // Jewelry
  {
    id: "beaded-bracelets",
    name: "Beaded Bracelets Stack",
    description: "Soft pastel glass beads, elastic & comfy for daily wear.",
    price: 499,
    categories: ["Jewelry", "Trending"],
  },
  {
    id: "clay-earrings",
    name: "Polymer Clay Earrings",
    description: "Pinterest‑style arches in blush and cream clay.",
    price: 549,
    categories: ["Jewelry"],
  },
  {
    id: "resin-pendants",
    name: "Pressed‑Flower Resin Pendants",
    description: "Real pressed florals in clear, warm‑tone resin.",
    price: 799,
    categories: ["Jewelry", "Trending"],
  },
  {
    id: "wire-rings",
    name: "Wire‑Wrapped Rings",
    description: "Delicate rings with minimal stones for everyday wear.",
    price: 399,
    categories: ["Jewelry"],
  },
  {
    id: "name-necklaces",
    name: "Personalized Name Necklaces",
    description: "Custom name in elegant script on a dainty chain.",
    price: 999,
    categories: ["Jewelry", "Personalized Gifts"],
  },
  {
    id: "anklets-charms",
    name: "Charm Anklets",
    description: "Tiny charms inspired by sea, stars & soft nostalgia.",
    price: 449,
    categories: ["Jewelry"],
  },
  {
    id: "stone-jewelry",
    name: "Natural Stone Necklace",
    description: "Raw stone pendant with warm gold wire detail.",
    price: 899,
    categories: ["Jewelry"],
  },

  // Fabric & Sewing
  {
    id: "tote-bags",
    name: "Canvas Tote Bags",
    description: "Illustrated totes with cozy home & bookish prints.",
    price: 699,
    categories: ["Fabric & Sewing Crafts", "Eco-Friendly", "Trending"],
  },
  {
    id: "scrunchies",
    name: "Pastel Scrunchies Set",
    description: "Soft crepe and cotton scrunchies in 5 pastel shades.",
    price: 349,
    categories: ["Fabric & Sewing Crafts"],
  },
  {
    id: "aprons",
    name: "Handmade Kitchen Aprons",
    description: "Sage & blush aprons with deep pockets for makers.",
    price: 799,
    categories: ["Fabric & Sewing Crafts"],
  },
  {
    id: "table-runners",
    name: "Quilted Table Runners",
    description: "Patchwork textures in warm neutral patterns.",
    price: 1099,
    categories: ["Fabric & Sewing Crafts", "Home Décor"],
  },
  {
    id: "baby-blankets",
    name: "Baby Bibs & Blankets",
    description: "Gentle cotton layers in baby‑safe pastels.",
    price: 1199,
    categories: ["Fabric & Sewing Crafts", "Kids & Toys"],
  },
  {
    id: "fabric-bookmarks",
    name: "Fabric Bookmarks",
    description: "Slim quilted bookmarks with stitched details.",
    price: 249,
    categories: ["Fabric & Sewing Crafts", "Stationery & Paper Crafts"],
  },
  {
    id: "zipper-pouches",
    name: "Zipper Pouches",
    description: "Textured pouches for art supplies, cables or makeup.",
    price: 499,
    categories: ["Fabric & Sewing Crafts"],
  },

  // Stationery & Paper
  {
    id: "greeting-cards",
    name: "Handmade Greeting Cards",
    description: "Layered paper, calligraphy & pressed elements.",
    price: 399,
    categories: ["Stationery & Paper Crafts"],
  },
  {
    id: "journals",
    name: "Journals & Notebooks",
    description: "Thread‑bound, soft‑touch covers in muted tones.",
    price: 699,
    categories: ["Stationery & Paper Crafts", "Trending"],
  },
  {
    id: "scrapbook-kits",
    name: "Scrapbook Kits",
    description: "Curated ephemera, textures and pastel paper bits.",
    price: 899,
    categories: ["Stationery & Paper Crafts"],
  },
  {
    id: "planner-stickers",
    name: "Planner Stickers",
    description: "Minimal icons & cozy quotes for planners.",
    price: 299,
    categories: ["Stationery & Paper Crafts"],
  },
  {
    id: "paper-bookmarks",
    name: "Art Bookmarks",
    description: "Mini prints with soft illustrations & quotes.",
    price: 199,
    categories: ["Stationery & Paper Crafts"],
  },
  {
    id: "gift-tags",
    name: "Gift Tags Set",
    description: "Tiny tags with soft borders and twine.",
    price: 249,
    categories: ["Stationery & Paper Crafts"],
  },
  {
    id: "calligraphy-prints",
    name: "Calligraphy Wall Prints",
    description: "A4 prints with warm affirmations & scripts.",
    price: 649,
    categories: ["Stationery & Paper Crafts", "Home Décor"],
  },

  // Bath & Body
  {
    id: "handmade-soaps",
    name: "Handmade Soaps",
    description: "Cold‑processed soap bars in layered pastels.",
    price: 349,
    categories: ["Bath & Body"],
  },
  {
    id: "bath-bombs",
    name: "Bath Bomb Assortment",
    description: "Fizzy, skin‑loving bombs with gentle scents.",
    price: 599,
    categories: ["Bath & Body"],
  },
  {
    id: "sugar-scrubs",
    name: "Sugar Scrubs",
    description: "Whipped scrubs with botanical oils.",
    price: 549,
    categories: ["Bath & Body"],
  },
  {
    id: "lip-balms",
    name: "Tinted Lip Balms",
    description: "Petal‑tinted balms in tiny glass jars.",
    price: 299,
    categories: ["Bath & Body"],
  },
  {
    id: "body-butters",
    name: "Body Butters",
    description: "Thick, cloud‑like butters for night rituals.",
    price: 799,
    categories: ["Bath & Body"],
  },
  {
    id: "herbal-sachets",
    name: "Herbal Sachets",
    description: "Dried herbs & florals for drawers and pillows.",
    price: 349,
    categories: ["Bath & Body", "Home Décor"],
  },

  // Personalized Gifts
  {
    id: "photo-frames",
    name: "Custom Photo Frames",
    description: "Pastel‑border frames with handwritten captions.",
    price: 999,
    categories: ["Personalized Gifts", "Home Décor"],
  },
  {
    id: "name-keychains",
    name: "Name Keychains",
    description: "Acrylic / resin keychains with custom lettering.",
    price: 399,
    categories: ["Personalized Gifts"],
  },
  {
    id: "engraved-wood",
    name: "Engraved Wooden Gifts",
    description: "Keepsake plaques with hand‑engraved names.",
    price: 1199,
    categories: ["Personalized Gifts", "Home Décor"],
  },
  {
    id: "mugs",
    name: "Personalized Mugs",
    description: "Illustrated mugs with names or tiny icons.",
    price: 699,
    categories: ["Personalized Gifts"],
  },
  {
    id: "memory-boxes",
    name: "Memory Boxes",
    description: "Keepsake boxes lined with soft fabric & notes.",
    price: 1399,
    categories: ["Personalized Gifts", "Home Décor"],
  },
  {
    id: "custom-wall-art",
    name: "Custom Wall Art",
    description: "Illustrated portraits or quote art for your space.",
    price: 1599,
    categories: ["Personalized Gifts", "Home Décor", "Trending"],
  },

  // Kids & Toys
  {
    id: "crochet-animals",
    name: "Crochet Amigurumi Animals",
    description: "Soft, huggable friends with embroidered faces.",
    price: 999,
    categories: ["Kids & Toys"],
  },
  {
    id: "finger-puppets",
    name: "Felt Finger Puppets",
    description: "Story‑time puppets in pastel felt.",
    price: 449,
    categories: ["Kids & Toys"],
  },
  {
    id: "wooden-puzzles",
    name: "Wooden Puzzles",
    description: "Chunky puzzles with warm colors and shapes.",
    price: 799,
    categories: ["Kids & Toys"],
  },
  {
    id: "handmade-dolls",
    name: "Handmade Cloth Dolls",
    description: "Embroidered features and removable outfits.",
    price: 1299,
    categories: ["Kids & Toys"],
  },
  {
    id: "sensory-toys",
    name: "Baby Sensory Toys",
    description: "Crinkle & textured toys in muted hues.",
    price: 699,
    categories: ["Kids & Toys"],
  },

  // Eco-Friendly
  {
    id: "cloth-napkins",
    name: "Reusable Cloth Napkins",
    description: "Soft, washable napkins with stitched borders.",
    price: 599,
    categories: ["Eco-Friendly", "Fabric & Sewing Crafts"],
  },
  {
    id: "beeswax-wraps",
    name: "Beeswax Wraps",
    description: "Reusable food wraps with botanical prints.",
    price: 699,
    categories: ["Eco-Friendly", "Trending"],
  },
  {
    id: "reusable-bags",
    name: "Reusable Shopping Bags",
    description: "Folds into a tiny pouch for everyday carry.",
    price: 599,
    categories: ["Eco-Friendly", "Fabric & Sewing Crafts"],
  },
  {
    id: "bamboo-kits",
    name: "Bamboo Utensil Kits",
    description: "Travel pouch with bamboo cutlery & straw.",
    price: 749,
    categories: ["Eco-Friendly"],
  },
  {
    id: "upcycled-denim",
    name: "Upcycled Denim Pieces",
    description: "Repurposed denim coasters & organisers.",
    price: 799,
    categories: ["Eco-Friendly", "Home Décor"],
  },

  // Trending Craft Ideas
  {
    id: "pressed-flower-art",
    name: "Pressed Flower Frames",
    description: "Minimal frames with floating pressed florals.",
    price: 1199,
    categories: ["Trending", "Home Décor"],
  },
  {
    id: "minimal-jewelry-set",
    name: "Minimalist Jewelry Set",
    description: "Tiny hoops and studs with subtle sparkle.",
    price: 1099,
    categories: ["Trending", "Jewelry"],
  },
  {
    id: "boho-decor-bundle",
    name: "Boho Décor Bundle",
    description: "Macramé, mini prints & candle set for one wall.",
    price: 2199,
    categories: ["Trending", "Home Décor"],
  },
  {
    id: "room-decor-kit",
    name: "Aesthetic Room Décor Kit",
    description: "Gallery wall prints, fairy lights & trinket tray.",
    price: 1899,
    categories: ["Trending", "Home Décor"],
  },
  {
    id: "phone-charms",
    name: "Custom Phone Charms",
    description: "Beaded phone straps with names or motifs.",
    price: 449,
    categories: ["Trending", "Jewelry", "Personalized Gifts"],
  },
  {
    id: "festival-decor",
    name: "Festival Decorations Set",
    description: "Reusable buntings, lanterns & rangoli art.",
    price: 1499,
    categories: ["Trending", "Eco-Friendly", "Home Décor"],
  },
];

// State --------------------------------------------------------------------

let currentCategory = "all";
let currentSort = "featured";
let cart = {};
let revealObserver = null;

const categoryImageMap = {
  "Home Décor":
    "https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=800",
  Jewelry:
    "https://images.pexels.com/photos/1158438/pexels-photo-1158438.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Fabric & Sewing Crafts":
    "https://images.pexels.com/photos/3738086/pexels-photo-3738086.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Stationery & Paper Crafts":
    "https://images.pexels.com/photos/3965470/pexels-photo-3965470.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Bath & Body":
    "https://images.pexels.com/photos/3738364/pexels-photo-3738364.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Personalized Gifts":
    "https://images.pexels.com/photos/5704417/pexels-photo-5704417.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Kids & Toys":
    "https://images.pexels.com/photos/3663031/pexels-photo-3663031.jpeg?auto=compress&cs=tinysrgb&w=800",
  "Eco-Friendly":
    "https://images.pexels.com/photos/3738087/pexels-photo-3738087.jpeg?auto=compress&cs=tinysrgb&w=800",
  Trending:
    "https://images.pexels.com/photos/3738081/pexels-photo-3738081.jpeg?auto=compress&cs=tinysrgb&w=800",
  default:
    "https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=800",
};

// Helpers ------------------------------------------------------------------

const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

const CART_STORAGE_KEY = "homiee_cart_v1";

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return;

    const nextCart = {};
    Object.entries(parsed).forEach(([id, qty]) => {
      const product = products.find((p) => p.id === id);
      const safeQty = Number(qty);
      if (product && Number.isFinite(safeQty) && safeQty > 0) {
        nextCart[id] = { product, qty: Math.floor(safeQty) };
      }
    });
    cart = nextCart;
  } catch {
    // ignore invalid storage
  }
}

function saveCartToStorage() {
  try {
    const compact = {};
    Object.values(cart).forEach(({ product, qty }) => {
      compact[product.id] = qty;
    });
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
  } catch {
    // ignore storage failures
  }
}

const getFilteredProducts = () => {
  const searchInput = document.getElementById("searchInput");
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

  let list = products.filter((p) => {
    const inCategory =
      currentCategory === "all" ||
      p.categories.includes(currentCategory) ||
      (currentCategory === "Trending" && p.categories.includes("Trending"));

    const matchesSearch =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);

    return inCategory && matchesSearch;
  });

  if (currentSort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  return list;
};

// Rendering ----------------------------------------------------------------

const productGridEl = () => document.getElementById("productGrid");

function renderProducts() {
  const grid = productGridEl();
  if (!grid) return;

  const items = getFilteredProducts();
  if (!items.length) {
    grid.innerHTML =
      '<p style="text-align:center;margin:1.2rem 0;color:#7a6776;font-size:.9rem;">No pieces found. Try another category or search term.</p>';
    return;
  }

  grid.innerHTML = items
    .map((p) => {
      const isTrending = p.categories.includes("Trending");
      const tagText = p.tag || (isTrending ? "Trending" : "");
      const primaryCategory = p.categories[0] || "default";
      const imageUrl =
        categoryImageMap[primaryCategory] ||
        (isTrending ? categoryImageMap.Trending : categoryImageMap.default);
      return `
        <article class="product-card">
          <div class="product-image" style="background-image:url('${imageUrl}')">
            ${
              tagText
                ? `<span class="product-tag">${tagText}</span>`
                : ""
            }
          </div>
          <div class="product-body">
            <h3>${p.name}</h3>
            <p>${p.description}</p>
          </div>
          <div class="product-meta">
            <span class="price">${formatPrice(p.price)}</span>
            <button class="btn primary-btn add-btn" data-add-id="${
              p.id
            }" type="button">
              Add to Cart
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  // New cards are re-created on every filter/search/sort; re-observe for reveals.
  if (revealObserver) {
    observeRevealTargets(grid);
  }
}

// Category filters ---------------------------------------------------------

function setupCategoryFilters() {
  const categoryButtons = document.querySelectorAll(".category-card");
  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category || "all";
      renderProducts();

      const productsSection = document.getElementById("products");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const shopFilterButtons = document.querySelectorAll(
    ".nav-dropdown-menu button"
  );
  shopFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.filter || "all";

      // sync with category cards
      categoryButtons.forEach((card) => {
        card.classList.toggle(
          "active",
          card.dataset.category === currentCategory ||
            (currentCategory === "all" && card.dataset.category === "all")
        );
      });

      renderProducts();

      const productsSection = document.getElementById("products");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// Sorting pills ------------------------------------------------------------

function setupSorting() {
  const pillButtons = document.querySelectorAll(".pill-filter .pill");
  pillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      pillButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentSort = btn.dataset.sort || "featured";
      renderProducts();
    });
  });
}

// Search -------------------------------------------------------------------

function setupSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  let timeoutId;
  searchInput.addEventListener("input", () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      renderProducts();
    }, 140);
  });
}

// Cart ---------------------------------------------------------------------

const cartCountEl = () => document.getElementById("cartCount");
const cartDrawerEl = () => document.getElementById("cartDrawer");
const cartOverlayEl = () => document.getElementById("cartOverlay");
const cartItemsEl = () => document.getElementById("cartItems");
const cartTotalEl = () => document.getElementById("cartTotal");
const emptyCartMessageEl = () => document.getElementById("emptyCartMessage");

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  if (!cart[productId]) {
    cart[productId] = { product, qty: 1 };
  } else {
    cart[productId].qty += 1;
  }

  updateCartUI();
}

function removeFromCart(productId) {
  if (!cart[productId]) return;
  delete cart[productId];
  updateCartUI();
}

function changeQuantity(productId, delta) {
  const item = cart[productId];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    delete cart[productId];
  }
  updateCartUI();
}

function getCartTotals() {
  let totalQty = 0;
  let totalPrice = 0;
  Object.values(cart).forEach(({ product, qty }) => {
    totalQty += qty;
    totalPrice += product.price * qty;
  });
  return { totalQty, totalPrice };
}

function updateCartUI() {
  const { totalQty, totalPrice } = getCartTotals();

  const countEl = cartCountEl();
  if (countEl) {
    countEl.textContent = String(totalQty);
  }

  const itemsEl = cartItemsEl();
  const totalEl = cartTotalEl();
  const emptyEl = emptyCartMessageEl();

  if (!itemsEl || !totalEl || !emptyEl) return;

  if (!totalQty) {
    itemsEl.innerHTML = "";
    emptyEl.style.display = "block";
  } else {
    emptyEl.style.display = "none";
    itemsEl.innerHTML = Object.values(cart)
      .map(({ product, qty }) => {
        const itemTotal = product.price * qty;
        return `
          <div class="cart-item" data-id="${product.id}">
            <div>
              <div class="cart-item-title">${product.name}</div>
              <div class="cart-item-price">${formatPrice(product.price)}</div>
            </div>
            <div class="cart-item-total">
              ${formatPrice(itemTotal)}
            </div>
            <div>
              <div class="cart-qty-controls">
                <button type="button" data-qty-change="-1">−</button>
                <span class="cart-qty">${qty}</span>
                <button type="button" data-qty-change="1">+</button>
              </div>
            </div>
            <div style="text-align:right;">
              <button type="button" class="cart-remove">Remove</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  totalEl.textContent = formatPrice(totalPrice);
  saveCartToStorage();
}

function openCart() {
  const drawer = cartDrawerEl();
  const overlay = cartOverlayEl();
  if (!drawer || !overlay) return;
  drawer.classList.add("open");
  overlay.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  const drawer = cartDrawerEl();
  const overlay = cartOverlayEl();
  if (!drawer || !overlay) return;
  drawer.classList.remove("open");
  overlay.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function setupCart() {
  const grid = productGridEl();
  if (grid) {
    grid.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      const addBtn = target.closest("[data-add-id]");
      if (addBtn) {
        const id = addBtn.getAttribute("data-add-id");
        if (id) {
          addToCart(id);
        }
      }
    });
  }

  const cartBtn = document.querySelector(".cart-button");
  if (cartBtn) {
    cartBtn.addEventListener("click", openCart);
  }

  const overlay = cartOverlayEl();
  if (overlay) {
    overlay.addEventListener("click", closeCart);
  }

  const closeBtn = document.getElementById("closeCart");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeCart);
  }

  const drawer = cartDrawerEl();
  if (drawer) {
    drawer.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;

      const qtyBtn = target.closest("[data-qty-change]");
      if (qtyBtn) {
        const delta = parseInt(qtyBtn.getAttribute("data-qty-change") || "0", 10);
        const itemEl = qtyBtn.closest(".cart-item");
        if (!itemEl) return;
        const id = itemEl.getAttribute("data-id");
        if (id) changeQuantity(id, delta);
        return;
      }

      if (target.classList.contains("cart-remove")) {
        const itemEl = target.closest(".cart-item");
        if (!itemEl) return;
        const id = itemEl.getAttribute("data-id");
        if (id) removeFromCart(id);
      }
    });
  }
}

// Scroll reveal ------------------------------------------------------------

function setupReveal() {
  if (revealObserver) {
    observeRevealTargets(document);
    return;
  }

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("reveal-visible");
    });
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          revealObserver && revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  observeRevealTargets(document);
}

function observeRevealTargets(root) {
  const targets = root.querySelectorAll(
    ".section, .hero-inner, .category-card, .product-card, .testimonial-card, .newsletter-inner"
  );

  targets.forEach((el) => {
    el.classList.add("reveal");
    if (!el.classList.contains("reveal-visible") && revealObserver) {
      revealObserver.observe(el);
    }
  });
}

// Testimonials -------------------------------------------------------------

const testimonials = [
  {
    name: "Aditi Sharma",
    role: "Created a cozy reading nook",
    text: "The crystal soy candles and quilted runner turned my tiny corner into a Pinterest board. Everything smells like vanilla and feels so soft and intentional.",
  },
  {
    name: "Rahul Mehta",
    role: "Gifting for festivals",
    text: "I ordered custom mugs, name keychains and beeswax wraps as Diwali gifts. The packaging was beautiful and it felt like sending a small story with each parcel.",
  },
  {
    name: "Sara & little Ira",
    role: "Nursery styling",
    text: "The crochet animals and baby blankets are our bedtime staples now. The colors are calm and gentle, not loud, which is exactly what we wanted.",
  },
];

let testimonialIndex = 0;
let testimonialInterval;

const testimonialTextEl = () => document.getElementById("testimonialText");
const testimonialNameEl = () => document.getElementById("testimonialName");
const testimonialRoleEl = () => document.getElementById("testimonialRole");
const testimonialDotsEl = () => document.getElementById("testimonialDots");

function renderTestimonialDots() {
  const dotsEl = testimonialDotsEl();
  if (!dotsEl) return;
  dotsEl.innerHTML = testimonials
    .map(
      (_, idx) =>
        `<span class="testimonial-dot${
          idx === testimonialIndex ? " active" : ""
        }" data-idx="${idx}"></span>`
    )
    .join("");
}

function renderTestimonial() {
  const current = testimonials[testimonialIndex];
  const textEl = testimonialTextEl();
  const nameEl = testimonialNameEl();
  const roleEl = testimonialRoleEl();

  if (!current || !textEl || !nameEl || !roleEl) return;

  textEl.textContent = current.text;
  nameEl.textContent = current.name;
  roleEl.textContent = current.role;

  renderTestimonialDots();
}

function nextTestimonial() {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
}

function prevTestimonial() {
  testimonialIndex =
    (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
}

function setupTestimonials() {
  const nextBtn = document.getElementById("nextTestimonial");
  const prevBtn = document.getElementById("prevTestimonial");

  if (nextBtn) nextBtn.addEventListener("click", () => cycleTestimonial("next"));
  if (prevBtn) prevBtn.addEventListener("click", () => cycleTestimonial("prev"));

  const dotsEl = testimonialDotsEl();
  if (dotsEl) {
    dotsEl.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.dataset.idx) {
        testimonialIndex = parseInt(target.dataset.idx, 10) || 0;
        renderTestimonial();
        restartTestimonialInterval();
      }
    });
  }

  renderTestimonial();
  startTestimonialInterval();
}

function cycleTestimonial(direction) {
  if (direction === "next") nextTestimonial();
  else prevTestimonial();
  restartTestimonialInterval();
}

function startTestimonialInterval() {
  testimonialInterval = setInterval(nextTestimonial, 8000);
}

function restartTestimonialInterval() {
  clearInterval(testimonialInterval);
  startTestimonialInterval();
}

// Newsletter ---------------------------------------------------------------

function setupNewsletter() {
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const messageEl = document.getElementById("newsletterMessage");
  if (!form || !emailInput || !messageEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = emailInput.value.trim();
    if (!value || !value.includes("@")) {
      messageEl.textContent = "Please add a valid email to subscribe.";
      return;
    }
    messageEl.textContent =
      "Thank you for subscribing. A little cozy mail is on its way soon.";
    emailInput.value = "";
  });
}

// Nav + smooth behavior ----------------------------------------------------

function setupNav() {
  const navToggle = document.querySelector(".nav-toggle");
  const navWrapper = document.querySelector(".nav-links-wrapper");
  const dropdownToggle = document.querySelector(".nav-dropdown-toggle");
  const dropdownMenu = document.querySelector(".nav-dropdown-menu");

  if (navToggle && navWrapper) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("open");
      navWrapper.classList.toggle("open");
      navToggle.setAttribute(
        "aria-expanded",
        navWrapper.classList.contains("open") ? "true" : "false"
      );
    });
  }

  // Mobile/touch dropdown behavior (tap to open)
  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener("click", (e) => {
      e.preventDefault();
      const willOpen = !dropdownMenu.classList.contains("open");
      dropdownMenu.classList.toggle("open", willOpen);
      dropdownToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    dropdownMenu.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        dropdownMenu.classList.remove("open");
        dropdownToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      const clickedInside =
        dropdownMenu.contains(target) || dropdownToggle.contains(target);
      if (!clickedInside) {
        dropdownMenu.classList.remove("open");
        dropdownToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Close menus on Esc
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeCart();
    if (dropdownMenu && dropdownToggle) {
      dropdownMenu.classList.remove("open");
      dropdownToggle.setAttribute("aria-expanded", "false");
    }
    if (navWrapper && navToggle) {
      navWrapper.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (navWrapper && navWrapper.classList.contains("open")) {
        navWrapper.classList.remove("open");
        navToggle && navToggle.classList.remove("open");
        navToggle && navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

// Footer year --------------------------------------------------------------

function setYear() {
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
}

// Init ---------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  loadCartFromStorage();
  renderProducts();
  setupCategoryFilters();
  setupSorting();
  setupSearch();
  setupCart();
  setupTestimonials();
  setupNewsletter();
  setupNav();
  updateCartUI();
  setupReveal();
});

