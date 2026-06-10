
const cartButtons = document.querySelectorAll(".cart-btn");

let firdtButton = document.getElementById("first");
firdtButton.addEventListener("mouseover", ()=>{
    // alert("button was ckicked")
    firdtButton.innerHTML +=`<button>
              <img src="./assets/images/icon-increment-quantity.svg">
              <img src="./assets/images/icon-decrement-quantity.svg">
          </button>`
})


cartButtons.addEventListener("mouseover", ()=>{
    alert("button was hovered")
    cartButtons.innerHTML +=`<button>
              <img src="./assets/images/icon-increment-quantity.svg">
              <img src="./assets/images/icon-decrement-quantity.svg">
          </button>`
})

cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const product = button.closest(".product");
        const id = product.dataset.id;
        const name = product.querySelector(".name").textContent;
        const price = Number(product.querySelector(".price").textContent.replace("$", ""));
        
        addToCart(id, name, price);
    });

});


let cart = [];
function addToCart(id, name, price){
    const existingProduct =cart.find(item => item.id === id);
    if(existingProduct){
        existingProduct.quantity++;
    }
    else{
        cart.push({
            id,
            name,
            price,
            quantity: 1
        });

    }
    console.log(cart);

}

function updateCartCount(){
    const totalItems = cart.reduce((sum, item) =>sum + item.quantity, 0);
    document.getElementById("cart-count").textContent = totalItems;
}
function renderCart(){
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";
    cart.forEach(item => {
        cartItems.innerHTML = cartItems.innerHTML + `
            <div class="cart-item">
                <h4>${item.name}</h4>
                <p> ${item.quantity}x $${item.price}</p>
            </div>
        `;
    });

}