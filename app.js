const meals=[
{id:1,name:'Garden Vegetable Rice',category:'Lunch',price:90,rating:'4.8',desc:'A comforting bowl of rice tossed with seasonal vegetables and gentle spices.',img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85'},
{id:2,name:'Soft Idli (2 pcs)',category:'Breakfast',price:35,rating:'4.9',desc:'Soft steamed idlis served with coconut chutney and sambar.',img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'},
{id:3,name:'Homestyle Chapati',category:'Dinner',price:50,rating:'4.7',desc:'Fresh whole-wheat chapatis, soft and comforting.',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80'},
{id:4,name:'Traditional Pongal',category:'Breakfast',price:55,rating:'4.8',desc:'Warm pongal seasoned with pepper, cumin and cashews.',img:'https://rajamathangivenpongalvilas.com/assets/items/cat-2.png'},
{id:5,name:'Lemon Rice',category:'Lunch',price:65,rating:'4.6',desc:'Tangy lemon rice with peanuts and curry leaves.',img:'https://images.pexels.com/photos/4595316/pexels-photo-4595316.jpeg?auto=compress&dpr=1&h=750&w=1260' },
{id:6,name:'Fresh Veggie Bowl',category:'Dinner',price:110,rating:'4.9',desc:'A colourful bowl with grains, vegetables and a fresh dressing.',img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80'}];
const $=(s)=>document.querySelector(s), read=(k,d=[])=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, save=(k,v)=>localStorage.setItem(k,JSON.stringify(v)), rupee=n=>'₹'+n;
function cart(){return read('nutriCart',[])}function count(){return cart().reduce((a,x)=>a+x.qty,0)}
function header(){let active=document.body.dataset.page;let links=[['Home','index.html','home'],['About','about.html','about'],['Explore Meals','meals.html','meals'],['Surplus Food','surplus.html','surplus'],['Impact','impact.html','impact'],['Contact','contact.html','contact']];$('#header').innerHTML=`<nav class="navbar navbar-expand-lg sticky-top"><div class="container"><a class="navbar-brand" href="index.html"><span class="brand-symbol">✿</span>NutriServe</a><button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="nav"><ul class="navbar-nav mx-auto">${links.map(x=>`<li class="nav-item"><a class="nav-link ${active===x[2]?'active':''}" href="${x[1]}">${x[0]}</a></li>`).join('')}</ul><div class="d-flex align-items-center gap-2 mt-3 mt-lg-0"><button id="themeToggle" class="theme-btn" aria-label="Toggle dark mode">${document.body.classList.contains('dark')?'☀':'☾'}</button><a class="btn btn-soft btn-sm" href="cart.html">Cart <span id="cartCount">${count()}</span></a><a class="btn btn-brand btn-sm" href="login.html">Sign in</a></div></div></div></nav>`;$('#themeToggle').onclick=toggleTheme}
function footer(){$('#footer').innerHTML=`<footer class="footer"><div class="container"><div class="row g-4"><div class="col-lg-5"><div class="footer-brand">✿ NutriServe</div><p class="mt-3">Order smart. Share more. Waste less.<br>A community-first food platform concept.</p></div><div class="col-6 col-lg-2"><b>Explore</b><div class="d-grid gap-2 mt-3"><a href="meals.html">Meals</a><a href="surplus.html">Surplus food</a><a href="impact.html">Our impact</a></div></div><div class="col-6 col-lg-2"><b>Community</b><div class="d-grid gap-2 mt-3"><a href="provider.html">Provider dashboard</a><a href="request-food.html">Request food</a><a href="about.html">About us</a></div></div><div class="col-lg-3"><b>Need a hand?</b><p class="mt-3">Questions or feedback?</p><a href="contact.html">Contact & FAQs ↗</a></div></div><div class="footer-bottom">© 2026 NutriServe. Student project prototype.</div></div></footer>`}
function toggleTheme(){document.body.classList.toggle('dark');localStorage.setItem('nutriTheme',document.body.classList.contains('dark')?'dark':'light');let b=$('#themeToggle');if(b)b.textContent=document.body.classList.contains('dark')?'☀':'☾'}

function showCartMessage() {
    let box = document.getElementById('cartMessage');

    if (!box) {
        box = document.createElement('div');
        box.id = 'cartMessage';

        Object.assign(box.style, {
            position: 'fixed',
            bottom: '25px',
            right: '25px',
            zIndex: '5000',
            background: 'var(--green)',
            color: 'white',
            padding: '18px',
            borderRadius: '14px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
            maxWidth: '300px'
        });

        document.body.appendChild(box);
    }

    box.innerHTML = `
        <strong>✓ Added to your cart!</strong>
        <div class="d-flex gap-2 mt-3">
            <a href="cart.html"
               class="btn btn-light btn-sm">
               View Cart
            </a>
            <button id="continueShopping"
                    class="btn btn-outline-light btn-sm">
                Continue Shopping
            </button>
        </div>
    `;

    document.getElementById('continueShopping').onclick = () => {
        box.remove();
    };
}

function requireSignIn() {
    if (localStorage.getItem('nutriSignedIn') === 'true') {
        return true;
    }

    let currentPage =
        location.pathname.split('/').pop() + location.search;

    localStorage.setItem('nutriReturnTo', currentPage);

    window.location.href = 'login.html';

    return false;
}

function add(id) {
    if (!requireSignIn()) return;

    let c = cart();
    let item = c.find(x => x.id === id);

    item ? item.qty++ : c.push({id, qty: 1});

    save('nutriCart', c);
    updateCount();
    showCartMessage();
}

function card(m){return `<div class="col-sm-6 col-lg-4"><article class="meal-card"><a href="meal-details.html?id=${m.id}"><img src="${m.img}" alt="${m.name}"></a><div class="meal-body"><div class="meal-meta"><span>${m.category}</span><span>★ ${m.rating}</span></div><h3 class="mt-2">${m.name}</h3><p class="small">${m.desc}</p><div class="d-flex justify-content-between align-items-center"><b class="price">${rupee(m.price)}</b><button class="btn btn-brand btn-sm" data-add="${m.id}">Add +</button></div></div></article></div>`}
function bindAdds(root=document){root.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>add(Number(b.dataset.add)))}
function mealsPage(){let grid=$('#mealGrid');if(!grid)return;let draw=()=>{let q=$('#mealSearch').value.toLowerCase(),cat=$('#mealCategory').value,sort=$('#mealSort').value,list=meals.filter(m=>(m.name+' '+m.desc).toLowerCase().includes(q)&&(cat==='all'||m.category===cat));if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);grid.innerHTML=list.map(card).join('');$('#noMeals').classList.toggle('d-none',!!list.length);bindAdds(grid)};['mealSearch','mealCategory','mealSort'].forEach(id=>$('#'+id).addEventListener('input',draw));draw()}
function homeMeals(){let el=$('#homeMeals');if(el){el.innerHTML=meals.slice(0,3).map(card).join('');bindAdds(el)}}
function details(){let el=$('#mealDetail');if(!el)return;let id=Number(new URLSearchParams(location.search).get('id'))||1,m=meals.find(x=>x.id===id)||meals[0];el.innerHTML=`<div class="col-lg-6"><img class="w-100 rounded-4" style="height:420px;object-fit:cover" src="${m.img}" alt="${m.name}"></div><div class="col-lg-6"><span class="eyebrow">${m.category} · ★ ${m.rating}</span><h1>${m.name}</h1><p>${m.desc}</p><h3 class="price">${rupee(m.price)}</h3><div class="notice my-4">Please confirm ingredients, allergens and preparation details with the provider before ordering.</div><button id="detailAdd" class="btn btn-brand btn-lg">Add to cart ↗</button> <a class="btn btn-soft btn-lg" href="meals.html">Back to meals</a></div>`;$('#detailAdd').onclick=()=>add(m.id)}

function renderCart() {
    let el = $('#cartItems');
    if (!el) return;

    let c = cart();

    if (!c.length) {
        el.innerHTML = `
            <div class="text-center p-5 rounded-4"
                 style="background:var(--cream)">
                Your cart is empty.
                <a class="text-link" href="meals.html">
                    Explore meals ↗
                </a>
            </div>
        `;

        $('#cartSubtotal').textContent = '₹0';
        $('#cartFee').textContent = '₹0';
        $('#cartTotal').textContent = '₹0';
        $('#checkoutBtn').disabled = true;

        return;
    }

    $('#checkoutBtn').disabled = false;
    $('#checkoutBtn').onclick = () => {
    if (!requireSignIn()) return;

    if (confirm('Place this demo order?')) {
        localStorage.removeItem('nutriCart');
        alert('Demo order placed successfully!');
        location.reload();
    }
};

    el.innerHTML = c.map(x => {
        let m = meals.find(y => y.id === x.id);

        return `
            <div class="cart-row">
                <img src="${m.img}" alt="${m.name}">
                <div class="cart-info">
                    <b>${m.name}</b>
                    <small>${rupee(m.price)} each</small>
                </div>
                <div class="qty">
                    <button data-minus="${m.id}">−</button>
                    ${x.qty}
                    <button data-plus="${m.id}">+</button>
                </div>
                <b>${rupee(m.price * x.qty)}</b>
                <button class="btn btn-sm btn-outline-danger"
                        data-remove="${m.id}">×</button>
            </div>
        `;
    }).join('');

    let sub = c.reduce(
        (s, x) => s + meals.find(m => m.id === x.id).price * x.qty,
        0
    );

    let fee = sub ? 10 : 0;

    $('#cartSubtotal').textContent = rupee(sub);
    $('#cartFee').textContent = rupee(fee);
    $('#cartTotal').textContent = rupee(sub + fee);

    el.querySelectorAll('[data-plus]').forEach(b =>
        b.onclick = () => changeQty(+b.dataset.plus, 1)
    );

    el.querySelectorAll('[data-minus]').forEach(b =>
        b.onclick = () => changeQty(+b.dataset.minus, -1)
    );

    el.querySelectorAll('[data-remove]').forEach(b =>
        b.onclick = () => {
            save('nutriCart', cart().filter(
                x => x.id !== +b.dataset.remove
            ));
            renderCart();
            updateCount();
        }
    );
}

function changeQty(id,d){let c=cart(),x=c.find(i=>i.id===id);x.qty+=d;if(x.qty<=0)c=c.filter(i=>i.id!==id);save('nutriCart',c);renderCart();updateCount()}function updateCount(){let n=$('#cartCount');if(n)n.textContent=count()}
function surplusData(){return read('nutriSurplus',[{food:'Fresh vegetable rice',qty:18,deadline:'Today · 6:00 PM',location:'Community Kitchen, Central Area',notes:'Prepared today and stored appropriately.'},{food:'Idli and sambar packs',qty:12,deadline:'Today · 5:30 PM',location:'Green Leaf Kitchen',notes:'Freshly prepared; collection details to be confirmed.'},{food:'Chapati meal packs',qty:10,deadline:'Today · 7:00 PM',location:'Neighbourhood Food Hub',notes:'Sealed meal packs; follow provider storage instructions.'}])}

function surplusPage(){
    let grid = $('#surplusGrid');
    if(!grid) return;

    let data = surplusData();

    let images = [
        'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85',
        'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80'
    ];

    grid.innerHTML = data.map((x,i) => `
        <div class="col-md-6 col-lg-4">
            <article class="surplus-card">
                <img
                    src="${images[i % images.length]}"
                    alt="${x.food}"
                    class="surplus-food-image"
                >

                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="feature-icon">♧</div>
                    <span class="badge text-bg-success">Available</span>
                </div>

                <h3>${x.food}</h3>
                <p>${x.notes}</p>
                <p class="mb-1"><b>${x.qty} servings</b></p>
                <small class="d-block text-secondary">Collection: ${x.deadline}</small>
                <small class="d-block text-secondary mb-3">${x.location}</small>

                <a class="btn btn-brand" href="request-food.html?item=${i}">
                    Request food ↗
                </a>
            </article>
        </div>
    `).join('');
}

function requestPage(){let form=$('#requestForm');if(!form)return;let list=$('#requestListing'),data=surplusData();list.innerHTML=data.map((x,i)=>`<option value="${x.food}">${x.food} (${x.qty} servings)</option>`).join('');let history=read('nutriRequests');$('#requestHistory').innerHTML=history.length?history.map(x=>`<div class="panel mb-3"><b>${x.listing}</b><p class="mb-1">${x.name} · ${x.quantity} servings</p><span class="badge text-bg-success">${x.status}</span></div>`).join(''):'<p class="text-secondary">Your submitted requests will appear here.</p>';form.onsubmit=e=>{e.preventDefault();let x=Object.fromEntries(new FormData(form));x.status='Submitted';let h=read('nutriRequests');h.unshift(x);save('nutriRequests',h);$('#requestMessage').innerHTML='<div class="alert alert-success">Your demo request has been submitted!</div>';form.reset();requestPage()}}
function providerPage(){if(!$('#providerStats'))return;let s=surplusData(),r=read('nutriRequests');$('#providerStats').innerHTML=[['Active listings',s.length],['Requests received',r.length],['Meals listed','6'],['Demo status','Active']].map(x=>`<div class="col-6 col-lg-3"><div class="stat-card"><span>${x[0]}</span><strong>${x[1]}</strong></div></div>`).join('');$('#providerListings').innerHTML=s.map(x=>`<div class="py-3 border-bottom"><b>${x.food}</b><small class="d-block text-secondary">${x.qty} servings · ${x.location}</small></div>`).join('');$('#providerRequests').innerHTML=r.length?r.map(x=>`<div class="py-2 border-bottom"><b>${x.listing}</b><small class="d-block text-secondary">${x.name} · ${x.quantity} servings</small><span class="badge text-bg-success">${x.status}</span></div>`).join(''):'<p class="text-secondary">No requests yet.</p>';let f=$('#surplusForm');f.onsubmit=e=>{e.preventDefault();let x=Object.fromEntries(new FormData(f));x.qty=Number(x.quantity);x.deadline=new Date(x.deadline).toLocaleString();let a=surplusData();a.unshift(x);save('nutriSurplus',a);$('#surplusMessage').innerHTML='<div class="alert alert-success">Your demo surplus listing has been added.</div>';f.reset();providerPage()}}
function faqPage(){let acc=$('#faqAccordion');if(!acc)return;let data=[['General','What is NutriServe?','NutriServe is a community platform concept combining meal ordering and surplus food sharing.'],['General','Who can use NutriServe?','Customers, food providers and participating community organisations can use the relevant parts of the platform.'],['Ordering','How do I place a meal order?','Browse Explore Meals, add your choice to the cart and use the demo checkout.'],['Ordering','Can I change cart quantities?','Yes. Use the plus and minus buttons in your cart. The bill updates automatically.'],['Surplus','How can providers list food?','Use the Provider Dashboard form and enter quantity, deadline, location and food-safety notes.'],['Surplus','Can expired food be listed?','No. Expired or unsafe food must never be offered or distributed.'],['Requests','How do I track a request?','Submitted requests appear in the Request Food page history and the provider dashboard.'],['Payments','Are payments real?','No. This college prototype simulates checkout and does not collect payments.'],['Technical','Does it use a database?','This version uses browser LocalStorage. A live service would need a secure backend and database.']];let draw=q=>{let f=data.filter(x=>x.join(' ').toLowerCase().includes(q));acc.innerHTML=f.map((x,i)=>`<div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button ${i?'collapsed':''}" data-bs-toggle="collapse" data-bs-target="#faq${i}">${x[1]}</button></h2><div id="faq${i}" class="accordion-collapse collapse ${i===0?'show':''}" data-bs-parent="#faqAccordion"><div class="accordion-body"><small class="text-success fw-bold">${x[0]}</small><br>${x[2]}</div></div></div>`).join('')||'<p>No matching questions found.</p>'};draw('');$('#faqSearch').oninput=e=>draw(e.target.value.toLowerCase())}
function impactPage(){if(!$('#impactMeals'))return;$('#impactMeals').textContent=1240+read('nutriRequests').filter(x=>x.status==='Distributed').length;}

function contactForm() {
    let f = $('#contactForm');

    if (f) {
        f.onsubmit = e => {
            e.preventDefault();
            $('#contactMessage').innerHTML =
                '<div class="alert alert-success">Thank you! Your demo message has been recorded on this screen.</div>';
            f.reset();
        };
    }

   
let l = $('#loginForm');

if (l) {
    l.onsubmit = e => {
        e.preventDefault();

        localStorage.setItem('nutriSignedIn', 'true');

        let returnPage =
            localStorage.getItem('nutriReturnTo') || 'index.html';

        localStorage.removeItem('nutriReturnTo');

        window.location.href = returnPage;
    };
}

}

document.addEventListener('DOMContentLoaded',()=>{if(localStorage.getItem('nutriTheme')==='dark')document.body.classList.add('dark');header();footer();homeMeals();mealsPage();details();renderCart();surplusPage();requestPage();providerPage();faqPage();impactPage();contactForm();let intro=$('#intro');if(intro){let hide=()=>{intro.classList.add('gone');setTimeout(()=>intro.remove(),800)};$('#skipIntro').onclick=hide;setTimeout(hide,4200)}});
