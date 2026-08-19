const products=[
{id:1,name:"Classic Chronograph",category:"classic",price:18500,image:"images/watches/p1.jpg"},
{id:2,name:"Royal Automatic",category:"classic",price:32000,image:"images/watches/p2.jpg"},
{id:3,name:"Minimalist Silver",category:"minimal",price:12500,image:"images/watches/p3.jpg"},
{id:4,name:"Executive Black",category:"classic",price:24999,image:"images/watches/p4.jpg"},
{id:5,name:"Apex Sport",category:"sport",price:21900,image:"images/watches/p5.jpg"},
{id:6,name:"Urban Minimal",category:"minimal",price:14900,image:"images/watches/p6.jpg"},
{id:7,name:"Racer Chrono",category:"sport",price:27900,image:"images/watches/p7.jpg"},
{id:8,name:"Heritage Gold",category:"classic",price:38500,image:"images/watches/p8.jpg"}
];
let cart=JSON.parse(localStorage.getItem("chronosCart")||"[]");

const money=n=>"₨"+n.toLocaleString("en-NP");
function productCard(p){return `<article class="product-card"><div class="product-img"><img class="product-photo" src="${p.image}" alt="${p.name}"></div><div class="product-info"><div class="category">${p.category}</div><h3>${p.name}</h3><div class="price">${money(p.price)}</div></div><button class="add" onclick="addToCart(${p.id})">+</button></article>`}

function renderProducts(list,el){if(!el)return;el.innerHTML=list.map(productCard).join("")}
function addToCart(id){const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...p,qty:1});saveCart();toggleCart(true)}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);saveCart()}
function saveCart(){localStorage.setItem("chronosCart",JSON.stringify(cart));renderCart()}
function renderCart(){const items=document.getElementById("cartItems"),count=document.getElementById("cartCount"),total=document.getElementById("cartTotal");if(!items)return;count.textContent=cart.reduce((a,x)=>a+x.qty,0);items.innerHTML=cart.length?cart.map(x=>`<div class="cart-item"><div><strong>${x.name}</strong><br><small>${x.qty} × ${money(x.price)}</small></div><button class="remove" onclick="removeFromCart(${x.id})">Remove</button></div>`).join(""):`<p style="color:#777">Your cart is empty.</p>`;total.textContent=money(cart.reduce((a,x)=>a+x.price*x.qty,0))}
function toggleCart(force){const panel=document.getElementById("cartPanel"),overlay=document.getElementById("overlay");if(!panel)return;const open=force===true?!panel.classList.contains("open"):!panel.classList.contains("open");panel.classList.toggle("open",open);overlay.classList.toggle("show",open)}
function toggleMenu(){document.getElementById("nav")?.classList.toggle("open")}

document.addEventListener("DOMContentLoaded",()=>{
renderCart();
renderProducts(products.slice(0,4),document.getElementById("featuredProducts"));
renderProducts(products,document.getElementById("allProducts"));
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const f=btn.dataset.filter;renderProducts(f==="all"?products:products.filter(p=>p.category===f),document.getElementById("allProducts"))}));

const contactForm=document.getElementById("contactForm");
if(contactForm){contactForm.addEventListener("submit",e=>{e.preventDefault();const note=document.getElementById("formNote");note.textContent="Thanks — your message has been sent. We'll get back to you soon.";contactForm.reset()});}
});