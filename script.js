

const products = [
{
id:1,
name:"Laptop",
price:55000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
},
{
id:2,
name:"iPhone",
price:70000,
category:"Mobiles",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
},
{
id:3,
name:"Headphones",
price:2500,
category:"Electronics",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},
{
id:4,
name:"Smart Watch",
price:5500,
category:"Watch",
image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
},
{
id:5,
name:"Running Shoes",
price:3500,
category:"Shoes",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
},
{
id:6,
name:"T-Shirt",
price:999,
category:"Fashion",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
},
{
id:7,
name:"Camera",
price:42000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
},
{
id:8,
name:"Bluetooth Speaker",
price:2800,
category:"Electronics",
image:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500"
},
{
id:9,
name:"Backpack",
price:1800,
category:"Fashion",
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
},
{
id:10,
name:"Gaming Mouse",
price:2200,
category:"Electronics",
image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
}
];



let cart = JSON.parse(localStorage.getItem("cart")) || [];


function displayProducts(productList){

const container=document.getElementById("productContainer");

container.innerHTML="";

productList.forEach(product=>{

container.innerHTML+=`

<div class="col-lg-4 col-md-6 mb-4">

<div class="card h-100 shadow">

<img src="${product.image}" class="card-img-top">

<div class="card-body text-center">

<h5>${product.name}</h5>

<p class="text-danger fw-bold fs-5">

₹${product.price}

</p>

<button
class="btn btn-warning w-100"
onclick="addToCart(${product.id})">

<i class="fa-solid fa-cart-plus"></i>

Add To Cart

</button>

</div>

</div>

</div>

`;

});

}

displayProducts(products);


function addToCart(id){

let product=products.find(p=>p.id===id);

let item=cart.find(p=>p.id===id);

if(item){

item.qty++;

}else{

cart.push({

id:product.id,
name:product.name,
price:product.price,
image:product.image,
qty:1

});

}

updateCart();

}



function updateCart(){

const cartItems=document.getElementById("cartItems");

const totalPrice=document.getElementById("totalPrice");

const cartCount=document.getElementById("cartCount");

cartItems.innerHTML="";

let total=0;

let count=0;

cart.forEach((item,index)=>{

total+=item.price*item.qty;

count+=item.qty;

cartItems.innerHTML+=`

<div class="d-flex align-items-center border-bottom pb-3 mb-3">

<img src="${item.image}" width="70">

<div class="ms-3 flex-grow-1">

<h6>${item.name}</h6>

<p>₹${item.price}</p>

<div>

<button
class="btn btn-success btn-sm"
onclick="increaseQty(${index})">

+

</button>

<span class="mx-2">${item.qty}</span>

<button
class="btn btn-warning btn-sm"
onclick="decreaseQty(${index})">

-

</button>

</div>

</div>

<button
class="btn btn-danger btn-sm"
onclick="removeItem(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

`;

});

cartCount.innerHTML=count;

totalPrice.innerHTML=total;

localStorage.setItem("cart",JSON.stringify(cart));

}



function increaseQty(index){

cart[index].qty++;

updateCart();

}

function decreaseQty(index){

if(cart[index].qty>1){

cart[index].qty--;

}else{

cart.splice(index,1);

}

updateCart();

}



function removeItem(index){

cart.splice(index,1);

updateCart();

}


const checkoutBtn=document.getElementById("checkoutBtn");

if(checkoutBtn){

checkoutBtn.addEventListener("click",function(){

if(cart.length===0){

alert("Cart is Empty!");

return;

}

alert("🎉 Order Placed Successfully!");

cart=[];

localStorage.removeItem("cart");

updateCart();

});

}



updateCart();