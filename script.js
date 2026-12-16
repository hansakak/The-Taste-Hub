// QUICK SETUP: Replace the WhatsApp number below with your number.
const CONFIG = {
  whatsappNumber: "947XXXXXXXX", // Sri Lankan format: 947XXXXXXXX (no + or spaces)
  currency: "LKR"
};

const menu = window.CROWN_MENU || [];
const categories=["All","Rice","Kottu","Noodles","Pasta","Burgers","Milkshakes","Coffees"];
let activeCategory="All", cart={};
const money=n=>`LKR ${n.toLocaleString("en-LK")}`;
function renderCategories(){document.getElementById("categories").innerHTML=categories.map(c=>`<button class="category-chip ${c===activeCategory?"active":""}" data-cat="${c}">${c}</button>`).join("");document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{activeCategory=b.dataset.cat;renderCategories();renderMenu()})}
function renderMenu(){const q=document.getElementById("searchInput").value.toLowerCase();const list=menu.filter(x=>(activeCategory==="All"||x.category===activeCategory)&&(x.name.toLowerCase().includes(q)||x.description.toLowerCase().includes(q)));document.getElementById("menuCount").textContent=`${list.length} delicious choices`;document.getElementById("foodGrid").innerHTML=list.map(x=>`<article class="food-card"><div class="food-photo"><img loading="lazy" src="${x.image}" alt="${x.name}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80'"></div><div class="food-info"><h3>${x.name}</h3><p>${x.description}</p><div class="food-bottom"><span class="price">${money(x.price)}</span><button class="add-btn" data-add="${x.name}" aria-label="Add ${x.name}">+</button></div></div></article>`).join("")||"<p>No matching items found.</p>";document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addItem(b.dataset.add))}
function addItem(name){cart[name]=(cart[name]||0)+1;updateCart()}
function changeQty(name,delta){cart[name]=(cart[name]||0)+delta;if(cart[name]<=0)delete cart[name];updateCart()}
function total(){return Object.entries(cart).reduce((s,[n,q])=>s+menu.find(x=>x.name===n).price*q,0)}
function updateCart(){let count=Object.values(cart).reduce((a,b)=>a+b,0);document.getElementById("cartCount").textContent=count;document.getElementById("cartTotal").textContent=money(total());document.getElementById("modalTotal").textContent=money(total());const el=document.getElementById("cartItems");el.innerHTML=count?Object.entries(cart).map(([n,q])=>{let item=menu.find(x=>x.name===n);return `<div class="cart-row"><div><b>${n}</b><small>${money(item.price)} each · ${money(item.price*q)}</small></div><div class="qty"><button data-q="${n}" data-d="-1">−</button><b>${q}</b><button data-q="${n}" data-d="1">+</button></div></div>`}).join(""):'<div class="empty-cart">Your cart is looking a little empty.<br><span>Add something delicious!</span></div>';document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>changeQty(b.dataset.q,Number(b.dataset.d)));document.getElementById("checkoutBtn").disabled=!count}
function toggleCart(open){document.getElementById("cartDrawer").classList.toggle("show",open);document.getElementById("cartBackdrop").classList.toggle("show",open)}
document.getElementById("openCart").onclick=()=>toggleCart(true);document.getElementById("closeCart").onclick=()=>toggleCart(false);document.getElementById("cartBackdrop").onclick=()=>toggleCart(false);
document.getElementById("checkoutBtn").onclick=()=>{if(!Object.keys(cart).length)return;toggleCart(false);document.getElementById("checkoutModal").classList.add("show")};
function closeModal(){document.getElementById("checkoutModal").classList.remove("show")}
document.getElementById("closeCheckout").onclick=closeModal;document.getElementById("checkoutModal").onclick=e=>{if(e.target.id==="checkoutModal")closeModal()};
document.getElementById("checkoutForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const lines=Object.entries(cart).map(([n,q])=>`• ${n} x ${q} = ${money(menu.find(x=>x.name===n).price*q)}`).join("%0A");const msg=`Hello The Crown Taste! I'd like to place an order.%0A%0A${lines}%0A%0A*Total: ${money(total())}*%0A%0AName: ${encodeURIComponent(f.get("customer"))}%0APhone: ${encodeURIComponent(f.get("phone"))}%0AOrder type: ${encodeURIComponent(f.get("orderType"))}%0AAddress / notes: ${encodeURIComponent(f.get("address")||"Not provided")}`;if(CONFIG.whatsappNumber.includes("X")){alert("Please add your WhatsApp number in script.js first (CONFIG.whatsappNumber).");return}window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`,"_blank");};
document.getElementById("searchInput").addEventListener("input",renderMenu);
document.getElementById("themeToggle").onclick=()=>{const next=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=next;document.getElementById("themeToggle").textContent=next==="light"?"☾":"☀";localStorage.setItem("crown-theme",next)};
const saved=localStorage.getItem("crown-theme");if(saved){document.documentElement.dataset.theme=saved;document.getElementById("themeToggle").textContent=saved==="light"?"☾":"☀"}
document.getElementById("contactWhatsapp").href=`https://wa.me/${CONFIG.whatsappNumber}`;
document.getElementById("year").textContent=new Date().getFullYear();
renderCategories();renderMenu();updateCart();
