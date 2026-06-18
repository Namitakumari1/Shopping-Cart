let currUser = JSON.parse(localStorage.getItem("currUser"));

if (!currUser) {
  window.location.href = "../login.html";
}

let allProducts = [];

const colors = ["red", "blue", "green", "black", "white"];
const sizes = ["S", "M", "L", "XL"];

async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    let products = await response.json();

    products = products.map((item) => {
      item.colors = [colors[Math.floor(Math.random() * colors.length)],];

      item.sizes = [sizes[Math.floor(Math.random() * sizes.length)],];

      return item;
    });

    allProducts = products;

    localStorage.setItem("products", JSON.stringify(products));

    renderProducts(products);
  } catch (error) {
    console.log(error);
  }
}

fetchProducts();

function createProductCard(product) {
  return `
    <div class="item">
      <img src="${product.image}" alt="${product.title}" />

      <div class="info">
        <div class="row">
          <div class="price">$${product.price}</div>
          <div>${product.sizes.join(", ")}</div>
        </div>

        <p class="product-title">
        ${product.title}
        </p>

        <div class="colors">
          Colors:
          <div class="row">
            ${product.colors
              .map((color) =>
                  `<div class="circle" style="background:${color}"></div>`
              )
              .join("")}
          </div>
        </div>

        <div class="row">
          Rating: ${product.rating.rate}
        </div>
      </div>

      <button onclick="addToCart(${product.id})">
        Add To Cart
      </button>
    </div>
  `;
}

function renderProducts(products) {
  document.getElementById("men-items").innerHTML =
    products.filter((item) => item.category === "men's clothing")
      .map(createProductCard)
      .join("");

  document.getElementById("women-items").innerHTML =
    products.filter((item) => item.category === "women's clothing")
      .map(createProductCard)
      .join("");

  document.getElementById("jewelery-items").innerHTML =
    products.filter((item) => item.category === "jewelery")
      .map(createProductCard)
      .join("");

  document.getElementById("electronics-items").innerHTML =
    products.filter((item) => item.category === "electronics")
      .map(createProductCard)
      .join("");
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let product = allProducts.find((item) => item.id === id);

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added To Cart");
}

document.getElementById("searchInput").addEventListener("input", (e) => {
    let text = e.target.value.toLowerCase();

    let filteredProducts = allProducts.filter((product) =>
        product.title.toLowerCase().includes(text));

    renderProducts(filteredProducts);
});

document.getElementById("allBtn").addEventListener("click", () => {
    showAllSections();
});

document.getElementById("mensBtn").addEventListener("click", () => {
    hideAllSections();
    document.getElementById("mensSection").style.display = "block";
});

document.getElementById("womenBtn").addEventListener("click", () => {
    hideAllSections();
    document.getElementById("womenSection").style.display = "block";
});

document.getElementById("jeweleryBtn").addEventListener("click", () => {
    hideAllSections();
    document.getElementById("jewelerySection").style.display = "block";
});

document.getElementById("electronicsBtn").addEventListener("click", () => {
    hideAllSections();
    document.getElementById("electronicsSection").style.display = "block";
});

function hideAllSections() {
  document.getElementById("mensSection").style.display = "none";

  document.getElementById("womenSection").style.display = "none";

  document.getElementById("jewelerySection").style.display = "none";

  document.getElementById("electronicsSection").style.display = "none";
}

function showAllSections() {
  document.getElementById("mensSection").style.display = "block";

  document.getElementById("womenSection").style.display = "block";

  document.getElementById("jewelerySection").style.display = "block";

  document.getElementById("electronicsSection").style.display = "block";
}

let filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((item) =>
      item.classList.remove("active")
    );

    btn.classList.add("active");
  });
});

document.getElementById("lowToHigh")
.addEventListener("click", () => {

  let sorted = [...allProducts];

  sorted.sort((a,b) => a.price - b.price);

  renderProducts(sorted);
});

document.getElementById("highToLow").addEventListener("click", () => {

  let sorted = [...allProducts];

  sorted.sort((a,b) => b.price - a.price);

  renderProducts(sorted);
});

let colorCheckboxes = document.querySelectorAll('input[name="color"]');

let sizeCheckboxes = document.querySelectorAll('input[name="size"]');

let priceCheckboxes = document.querySelectorAll('input[name="prange"]');

colorCheckboxes.forEach((checkbox) => {

  checkbox.addEventListener("change", applyFilters);

});

sizeCheckboxes.forEach((checkbox) => {

  checkbox.addEventListener("change", applyFilters);

});

priceCheckboxes.forEach((checkbox) => {

  checkbox.addEventListener("change", applyFilters);

});

document.getElementById("range").addEventListener("input", applyFilters);

function applyFilters(){

  let selectedColors = [];

  let selectedSizes = [];

  let selectedPrices = [];

  let selectedRating = Number(document.getElementById("range").value);

  colorCheckboxes.forEach((checkbox) => {

    if(checkbox.checked){
      selectedColors.push(checkbox.id);
    }

  });

  sizeCheckboxes.forEach((checkbox) => {

    if(checkbox.checked){
      selectedSizes.push(checkbox.id);
    }

  });

  priceCheckboxes.forEach((checkbox) => {

    if(checkbox.checked){
      selectedPrices.push(checkbox.id);
    }

  });

  let filteredProducts = [...allProducts];

  if(selectedColors.length > 0){

    filteredProducts = filteredProducts.filter((product) => selectedColors.includes(product.colors[0]));
  }

  if(selectedSizes.length > 0){

    filteredProducts = filteredProducts.filter((product) =>selectedSizes.includes(product.sizes[0]));

  }

  if(selectedRating > 0){
    filteredProducts = filteredProducts.filter((product) => product.rating.rate >= selectedRating);
  }

  if(selectedPrices.length > 0){

      filteredProducts = filteredProducts.filter((product) => {

        return selectedPrices.some((range) => {

          if(range === "0-25"){
            return product.price >= 0 &&
                  product.price <= 25;
          }

          if(range === "25-50"){
            return product.price > 25 &&
                  product.price <= 50;
          }

          if(range === "50-100"){
            return product.price > 50 &&
                  product.price <= 100;
          }

          if(range === "100on"){
            return product.price > 100;
          }

        });

      });
  }

  renderProducts(filteredProducts);
}
