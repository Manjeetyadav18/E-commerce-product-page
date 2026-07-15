const savedCart = localStorage.getItem("cart");
let cart = savedCart ? JSON.parse(savedCart) : [];
let cartCount = cart.length;

document.getElementById("cart-count").innerHTML = cartCount;

function addToCart(productName){

    cart.push(productName);

    cartCount = cart.length;

    document.getElementById("cart-count").innerHTML = cartCount;

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCart();

    showToast();
}

function searchProduct(){

    let input = document.getElementById("search").value.toLowerCase();

    let products = document.getElementsByClassName("product-card");

    for(let i=0; i<products.length; i++){

        let name = products[i].getElementsByTagName("h3")[0].innerHTML.toLowerCase();

        if(name.includes(input)){
            products[i].style.display = "";
        }
        else{
            products[i].style.display = "none";
        }
    }
}

function updateCart(){

    let cartItems = document.getElementById("cart-items");

    if(!cartItems) return;

    cartItems.innerHTML = "";

    cart.forEach(function(item, index){

        cartItems.innerHTML += `
            <li>
                ${item}
                <button onclick="removeItem(${index})">Delete</button>
            </li>
        `;

    });

}
function removeItem(index){

    cart.splice(index, 1);

    cartCount = cart.length;

    document.getElementById("cart-count").innerHTML = cartCount;

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCart();

}

function showToast(){

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = "Added to cart!";

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    },10);

    setTimeout(() => {
        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        },300);

    },2000);
}

updateCart();
function openCart(){
    document.getElementById("cart-sidebar").classList.add("open");
}

function closeCart(){
    document.getElementById("cart-sidebar").classList.remove("open");
}