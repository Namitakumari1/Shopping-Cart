let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartContainer = document.getElementById("cart-items");

let totalItems = document.getElementById("total-items");

let totalPrice = document.getElementById("total-price");

function renderCart() {

  cartContainer.innerHTML = "";

  let total = 0;

  cart.forEach((product) => {

    total += product.price;

    cartContainer.innerHTML += `
      <div class="cart-item">
        <img src="${product.image}" />

        <h3>${product.title}</h3>

        <p>$${product.price}</p>

        <button class="remove-btn" onclick="removeItem(${product.id})">
          Remove
        </button>
      </div>
    `;
  });

  totalItems.textContent = cart.length;

  totalPrice.textContent = total.toFixed(2);
}

function removeItem(id){

  let index = cart.findIndex(item => item.id === id);

  if(index !== -1){
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}
renderCart();

document.getElementById("checkout-btn")
.addEventListener("click", checkout);

function checkout(){

  if(cart.length === 0){
    alert("Cart is empty");
    return;
  }

  let amount = cart.reduce(
    (sum,item) => sum + item.price,
    0
  );

  let options = {
    key: "rzp_test_T2Ga0j3ICuNW80",

    amount: Math.round(amount * 100),

    currency: "INR",

    name: "MyShop",

    description: "Shopping Payment",

    handler: function(response){

      alert(
        "Payment Successful!"
      );

      localStorage.removeItem("cart");

      window.location.reload();
    },

    theme:{
      color:"#000000"
    }
  };

  let razorpay = new Razorpay(options);

  razorpay.open();
}