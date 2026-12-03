(function(){
var P=window.PRODUCTS,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var money=function(n){return "$"+n.toFixed(2)};
var byId=function(id){return P.filter(function(p){return p.id===id})[0]};
var cart=[];try{cart=JSON.parse(localStorage.getItem("amore_cart")||"[]")}catch(e){}
function save(){localStorage.setItem("amore_cart",JSON.stringify(cart));badge()}
function badge(){var n=cart.reduce(function(a,i){return a+i.qty},0);$$(".cart-count").forEach(function(e){e.textContent=n;e.hidden=!n})}
function add(id,size,color,qty){var k=cart.filter(function(i){return i.id===id&&i.size===size&&i.color===color})[0];if(k)k.qty+=qty;else cart.push({id:id,size:size,color:color,qty:qty});save()}
function toast(t){var e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";e.setAttribute("role","status");document.body.appendChild(e)}e.textContent=t;e.className="show";clearTimeout(toast.t);toast.t=setTimeout(function(){e.className=""},2200)}
function card(p){return '<article class="pcard"><a class="pimg" href="product.html?id='+p.id+'"><img loading="lazy" src="img/'+p.img+'.jpg" alt="'+p.name+'">'+(p.badge?'<span class="bdg '+(p.badge==="Sale"?"sale":"")+'">'+p.badge+'</span>':"")+'</a><div class="pinfo"><h3><a href="product.html?id='+p.id+'">'+p.name+'</a></h3><p class="price">'+money(p.price)+(p.old?' <s>'+money(p.old)+'</s>':"")+'</p><div class="sw">'+p.colors.map(function(c){return '<i title="'+c[0]+'" style="background:'+c[1]+'"></i>'}).join("")+'</div></div></article>'}
// nav
var mb=$(".menu-btn"),nv=$("#nav");if(mb)mb.addEventListener("click",function(){var o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
badge();
var page=document.body.dataset.page;
if(page==="home"){
$("#featured").innerHTML=P.filter(function(p){return p.badge==="New"||p.id==="denim-jacket"}).slice(0,4).map(card).join("");
$("#sale").innerHTML=P.filter(function(p){return p.old}).slice(0,4).map(card).join("");
var f=$("#nl");if(f)f.addEventListener("submit",function(e){e.preventDefault();toast("Thanks for subscribing!");f.reset()});
}
if(page==="shop"){
var q=new URLSearchParams(location.search),st={cat:q.get("cat")||"All",f:q.get("for")||"all",size:"",sort:"featured",sale:q.get("sale")==="1",q:""};
var cats=["All","Tops","Bottoms","Outerwear","Dresses"],sizes=["XS","S","M","L","XL","XXL","28","30","32","34","36"];
$("#cats").innerHTML=cats.map(function(c){return '<button class="chip'+(c===st.cat?" on":"")+'" data-c="'+c+'">'+c+'</button>'}).join("");
$("#sizes").innerHTML=sizes.map(function(c){return '<button class="chip sm" data-s="'+c+'">'+c+'</button>'}).join("");
$("#for").value=st.f;$("#saleonly").checked=st.sale;
function draw(){var l=P.filter(function(p){return(st.cat==="All"||p.cat===st.cat)&&(st.f==="all"||p.for===st.f||p.for==="unisex")&&(!st.size||p.sizes.indexOf(st.size)>-1)&&(!st.sale||p.old)&&(!st.q||p.name.toLowerCase().indexOf(st.q)>-1)});
if(st.sort==="low")l.sort(function(a,b){return a.price-b.price});if(st.sort==="high")l.sort(function(a,b){return b.price-a.price});if(st.sort==="name")l.sort(function(a,b){return a.name.localeCompare(b.name)});
$("#grid").innerHTML=l.length?l.map(card).join(""):'<p class="empty">No products match these filters.</p>';$("#count").textContent=l.length+" product"+(l.length===1?"":"s")}
$("#cats").addEventListener("click",function(e){var b=e.target.closest("[data-c]");if(!b)return;st.cat=b.dataset.c;$$("#cats .chip").forEach(function(x){x.classList.toggle("on",x===b)});draw()});
$("#sizes").addEventListener("click",function(e){var b=e.target.closest("[data-s]");if(!b)return;var on=b.classList.contains("on");$$("#sizes .chip").forEach(function(x){x.classList.remove("on")});st.size=on?"":b.dataset.s;if(!on)b.classList.add("on");draw()});
$("#for").addEventListener("change",function(e){st.f=e.target.value;draw()});
$("#sort").addEventListener("change",function(e){st.sort=e.target.value;draw()});
$("#saleonly").addEventListener("change",function(e){st.sale=e.target.checked;draw()});
$("#search").addEventListener("input",function(e){st.q=e.target.value.toLowerCase();draw()});
draw();}
if(page==="product"){
var id=new URLSearchParams(location.search).get("id"),p=byId(id)||P[0],size="",color=p.colors[0][0],qty=1;
document.title=p.name+" | Amore";
$("#pd").innerHTML='<div class="gal"><div class="main"><img id="mainimg" src="img/'+p.img+'.jpg" alt="'+p.name+'"></div><div class="thumbs">'+[0,1,2].map(function(i){return '<button class="th'+(i===0?" on":"")+'" data-z="'+i+'" aria-label="View '+(i+1)+'"><img src="img/'+p.img+'.jpg" alt="" style="object-position:'+["50% 50%","50% 15%","50% 85%"][i]+'"></button>'}).join("")+'</div></div>'+
'<div class="det"><p class="crumb"><a href="shop.html">Shop</a> / '+p.cat+'</p><h1>'+p.name+'</h1><p class="price big">'+money(p.price)+(p.old?' <s>'+money(p.old)+'</s> <span class="bdg sale inline">Save '+Math.round((1-p.price/p.old)*100)+'%</span>':"")+'</p><p>'+p.desc+'</p>'+
'<h4>Color: <span id="cname">'+color+'</span></h4><div class="colors">'+p.colors.map(function(c,i){return '<button class="cs'+(i===0?" on":"")+'" data-c="'+c[0]+'" title="'+c[0]+'" aria-label="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join("")+'</div>'+
'<h4>Size</h4><div class="sizes">'+p.sizes.map(function(s){return '<button class="chip sm" data-s="'+s+'">'+s+'</button>'}).join("")+'</div><p id="err" class="err" role="alert"></p>'+
'<div class="buy"><div class="qty"><button data-d="-1" aria-label="Less">&minus;</button><span id="q">1</span><button data-d="1" aria-label="More">+</button></div><button class="btn wide" id="addbtn">Add to cart</button></div>'+
'<ul class="perks"><li>Free shipping over $75</li><li>30-day free returns</li><li>Secure checkout</li></ul></div>';
$("#pd").addEventListener("click",function(e){var t=e.target;
var z=t.closest("[data-z]");if(z){$$(".th").forEach(function(x){x.classList.remove("on")});z.classList.add("on");var i=+z.dataset.z,m=$("#mainimg");m.style.transform=["scale(1)","scale(1.8) translateY(14%)","scale(1.8) translateY(-14%)"][i];return}
var s=t.closest("[data-s]");if(s){$$(".sizes .chip").forEach(function(x){x.classList.remove("on")});s.classList.add("on");size=s.dataset.s;$("#err").textContent="";return}
var c=t.closest("[data-c]");if(c){$$(".cs").forEach(function(x){x.classList.remove("on")});c.classList.add("on");color=c.dataset.c;$("#cname").textContent=color;return}
var d=t.closest("[data-d]");if(d){qty=Math.max(1,Math.min(10,qty+ +d.dataset.d));$("#q").textContent=qty;return}
if(t.id==="addbtn"){if(!size){$("#err").textContent="Please choose a size.";return}add(p.id,size,color,qty);toast("Added to cart");}});
$("#related").innerHTML=P.filter(function(x){return x.id!==p.id}).slice(0,4).map(card).join("");}
function totals(){var sub=cart.reduce(function(a,i){return a+byId(i.id).price*i.qty},0),ship=sub===0||sub>=75?0:6,tot=sub+ship;return{sub:sub,ship:ship,tot:tot}}
function summary(el){var t=totals();el.innerHTML='<div><span>Subtotal</span><b>'+money(t.sub)+'</b></div><div><span>Shipping</span><b>'+(t.ship?money(t.ship):"Free")+'</b></div><div class="tot"><span>Total</span><b>'+money(t.tot)+'</b></div>'}
if(page==="cart"){
function dr(){var l=$("#items");if(!cart.length){l.innerHTML='<div class="empty"><p>Your cart is empty.</p><a class="btn" href="shop.html">Start shopping</a></div>';$("#side").hidden=true;return}$("#side").hidden=false;
l.innerHTML=cart.map(function(i,n){var p=byId(i.id);return '<div class="line"><a href="product.html?id='+p.id+'"><img src="img/'+p.img+'.jpg" alt="'+p.name+'"></a><div class="li"><h3><a href="product.html?id='+p.id+'">'+p.name+'</a></h3><p class="muted">'+i.color+' / '+i.size+'</p><div class="qty"><button data-n="'+n+'" data-d="-1" aria-label="Less">&minus;</button><span>'+i.qty+'</span><button data-n="'+n+'" data-d="1" aria-label="More">+</button></div></div><div class="lr"><b>'+money(p.price*i.qty)+'</b><button class="rm" data-r="'+n+'">Remove</button></div></div>'}).join("");summary($("#sum"))}
$("#items").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.r!==undefined)cart.splice(+b.dataset.r,1);else if(b.dataset.d){var i=cart[+b.dataset.n];i.qty=Math.max(1,Math.min(10,i.qty+ +b.dataset.d))}save();dr()});dr();}
if(page==="checkout"){
if(!cart.length){$("#co").innerHTML='<div class="empty"><p>Your cart is empty.</p><a class="btn" href="shop.html">Start shopping</a></div>'}
else{summary($("#sum"));$("#mini").innerHTML=cart.map(function(i){var p=byId(i.id);return '<div class="mi"><img src="img/'+p.img+'.jpg" alt=""><span>'+p.name+'<small>'+i.color+' / '+i.size+' x '+i.qty+'</small></span><b>'+money(p.price*i.qty)+'</b></div>'}).join("");
$("#form").addEventListener("submit",function(e){e.preventDefault();var f=e.target,ok=true;$$("[required]",f).forEach(function(i){var bad=!i.value.trim()||(i.type==="email"&&!/^\S+@\S+\.\S+$/.test(i.value));i.classList.toggle("bad",bad);if(bad)ok=false});if(!ok){$("#msg").textContent="Please complete the highlighted fields.";return}
var num="AM-"+Math.floor(100000+Math.random()*900000);cart=[];save();$("#co").innerHTML='<div class="done"><div class="tick">&#10003;</div><h1>Thank you for your order!</h1><p>Order <b>'+num+'</b> is confirmed. A confirmation will be sent to '+f.email.value+'.</p><p class="muted">This is a demo store: no payment was taken and nothing will ship.</p><a class="btn" href="index.html">Back to home</a></div>'})}}
})();
