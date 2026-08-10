const repairStyles=document.createElement('link');repairStyles.rel='stylesheet';repairStyles.href='fixes.css';document.head.append(repairStyles);const checkoutScript=document.createElement('script');checkoutScript.src='checkout.js';document.head.append(checkoutScript);const authScript=document.createElement('script');authScript.src='auth.js';document.head.append(authScript);
let products=[
 {id:1,brand:'NIKE',name:'Кросівки для бігу Pegasus 41',price:4999,old:5999,tag:'−17%',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80'},
 {id:2,brand:'AQUASTIC',name:'Жилет для плавання Flow',price:2899,tag:'Новинка',image:'https://images.unsplash.com/photo-1560089000-7433a4ebbd64?auto=format&fit=crop&w=700&q=80'},
 {id:3,brand:'ADIDAS',name:'Спортивний костюм Essentials',price:3299,old:4099,tag:'−20%',image:'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=700&q=80'},
 {id:4,brand:'THE NORTH FACE',name:'Рюкзак Borealis 28 л',price:3699,image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80'},
 {id:5,brand:'PUMA',name:'Футболка RS-X для тренувань',price:1299,image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80'},
 {id:6,brand:'JOMA',name:'Футбольний м’яч Pro Match',price:1599,tag:'Хіт',image:'https://images.unsplash.com/photo-1614632537190-23e4146777db?auto=format&fit=crop&w=700&q=80'},
 {id:7,brand:'REIMA',name:'Дитяча куртка для активного руху',price:2499,old:3199,tag:'−22%',image:'https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/6/4/6438557373218_40-jpg/kurtka-gibridna-ditjacha-reima-vaeltava-black-2082837.jpg'},
 {id:8,brand:'KARRIMOR',name:'Туристичний намет Alpine 2',price:5799,tag:'Новинка',image:'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=80'},
 {id:9,brand:'NIKE',name:'Спортивні шкарпетки Everyday 3 пари',price:599,keywords:'шкарпетки аксесуари',image:'https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=700&q=80'},
 {id:10,brand:'ADIDAS',name:'Боксерські рукавички Speed 100',price:2199,keywords:'бокс єдиноборства рукавички',tag:'Хіт',image:'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=700&q=80'},
 {id:11,brand:'VENUM',name:'Шолом для боксу Elite',price:2899,keywords:'бокс єдиноборства шолом',image:'https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=700&q=80'},
 {id:12,brand:'GREEN HILL',name:'Кімоно для карате Kata',price:1899,keywords:'карате кімоно єдиноборства',image:'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=700&q=80'},
 {id:13,brand:'MOOTO',name:'Добок для тхеквондо Basic',price:2299,keywords:'тхеквондо добок єдиноборства',tag:'Новинка',image:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80'},
 {id:14,brand:'ADIDAS',name:'Захист гомілки для тхеквондо',price:1199,keywords:'тхеквондо карате захист єдиноборства',image:'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=700&q=80'},
 {id:15,brand:'EVERLAST',name:'Бинти для боксу 4 м',price:399,keywords:'бокс бинти єдиноборства',image:'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=700&q=80'},
 {id:16,brand:'DOMYOS',name:'Килимок для йоги Comfort',price:899,keywords:'йога пілатес фітнес килимок',image:'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=700&q=80'},
 {id:17,brand:'SALOMON',name:'Палиці для скандинавської ходьби',price:1799,keywords:'туризм спорт аксесуари',image:'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=700&q=80'},
 {id:18,brand:'ARENA',name:'Окуляри для плавання Tracks',price:799,keywords:'плавання окуляри аксесуари',image:'https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/3/4/3468333251099_40-jpg/okuljari-dlja-plavannja-arena-tracks-black-smoke-black-400393.jpg'},
 {id:19,brand:'PUMA',name:'Спортивна пляшка Training',price:499,keywords:'пляшки аксесуари фітнес',image:'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=700&q=80'},
 {id:20,brand:'NIKE',name:'Дитячі шкарпетки Sport 3 пари',price:449,keywords:'шкарпетки діти дитячі аксесуари',image:'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=700&q=80'},
 {"id":21,"brand":"VENUM","name":"Боксерські рукавички VENUM Challenger 4.0 Black Bronze","price":4018,"tag":"Хіт","image":"image/box.jpg","keywords":"бокс єдиноборства рукавички"}
];
window.SPORT_PRODUCTS=products;
const money=n=>new Intl.NumberFormat('uk-UA').format(n)+' ₴';
function card(p){return `<article class="product-card"><a href="product.html?id=${p.id}" class="product-image"><img src="${p.image}" alt="${p.name}">${p.tag?`<span class="badge">${p.tag}</span>`:''}</a><button class="wish" data-favorite="${p.id}" aria-label="Додати в обране">♡</button><div class="product-info"><span class="product-brand">${p.brand}</span><a href="product.html?id=${p.id}" class="product-name">${p.name}</a><span class="price">${money(p.price)}</span>${p.old?`<span class="old-price">${money(p.old)}</span>`:''}</div></article>`}
const menuSearch={
 'Кросівки для бігу':'кросівки','Одяг для тренувань':'тренування','М’ячі та ігри':'м’яч','Туризм і кемпінг':'туризм','Велосипедний спорт':'велосипед','Йога та пілатес':'йога',
 'Легінси':'легінси','Спортивні костюми':'костюм','Топи та футболки':'футболка','Куртки й жилети':'куртка','Купальники':'плавання','Шорти':'шорти',
 'Худі та світшоти':'худі','Футболки':'футболка','Штани':'штани','Куртки':'куртка','Рюкзаки':'рюкзак','Сумки':'сумки','Окуляри':'окуляри',
 'Пляшки та термоси':'пляшка','Шапки й рукавички':'рукавички','Шкарпетки':'шкарпетки','Годинники':'годинник','Намети':'намет','Спальні мішки':'спальний мішок','Килимки':'килимок','Похідний посуд':'туризм'
};
document.querySelectorAll('.mega-menu a').forEach(link=>{const label=link.textContent.trim();if(link.getAttribute('href')==='catalog.html'&&menuSearch[label])link.href='catalog.html?search='+encodeURIComponent(menuSearch[label])});
document.querySelectorAll('.brands a,.brands-only a').forEach(link=>{const brand=link.textContent.trim();link.href='catalog.html?search='+encodeURIComponent(brand)});
const normalize=value=>value.toLocaleLowerCase('uk-UA').replace(/[’']/g,'').split(/[^a-zа-яіїєґ0-9]+/iu).filter(Boolean).map(word=>word.replace(/[аеиіиіїйоуюяь]+$/u,'')).filter(Boolean);
const params=new URLSearchParams(location.search), rawQuery=params.get('search')||'', queryTokens=normalize(rawQuery);
const matchesSearch=product=>{if(!queryTokens.length)return true;const words=normalize(`${product.name} ${product.brand} ${product.keywords||''}`);return queryTokens.some(token=>words.some(word=>word.startsWith(token)||token.startsWith(word)))};
document.querySelectorAll('[data-products]').forEach(el=>{const catalog=el.closest('.catalog-products');let shown=catalog?products:products.slice(0,4);if(queryTokens.length)shown=products.filter(matchesSearch);el.innerHTML=shown.length?shown.map(card).join(''):'<p>За вашим запитом товарів не знайдено.</p>';if(catalog&&rawQuery){const heading=catalog.querySelector('h1');if(heading)heading.textContent=`Пошук: ${rawQuery}`}});
function getCart(){return JSON.parse(localStorage.getItem('sportana-cart')||'[]')};function setCart(v){localStorage.setItem('sportana-cart',JSON.stringify(v));updateCount()};function updateCount(){document.querySelectorAll('.cart-count').forEach(x=>x.textContent=getCart().reduce((s,i)=>s+i.qty,0))}updateCount();
document.querySelectorAll('[data-search]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const q=form.querySelector('input').value.trim();location.href='catalog.html'+(q?'?search='+encodeURIComponent(q):'')}));
const productId=Number(new URLSearchParams(location.search).get('id'))||1;const current=products.find(p=>p.id===productId)||products[0];
const detail=document.querySelector('[data-product-detail]');if(detail){const boxingGlove=/бокс|рукавички/iu.test(`${current.name} ${current.keywords||''}`);const options=boxingGlove?['8 oz','10 oz','12 oz','14 oz','16 oz']:['S','M','L','XL'];detail.innerHTML=`<div class="product-main-image"><img src="${current.image}" alt="${current.name}"></div><div class="product-detail"><span class="product-brand">${current.brand}</span><h1>${current.name}</h1><div class="price">${money(current.price)} ${current.old?`<span class="old-price">${money(current.old)}</span>`:''}</div><p>Легкий та зручний спортивний товар для щоденних тренувань і активного відпочинку.</p><b>${boxingGlove?'Оберіть вагу':'Оберіть розмір'}</b><div class="sizes ${boxingGlove?'sizes-ounces':''}">${options.map(option=>`<button type="button" data-size="${option}" aria-pressed="false">${option}</button>`).join('')}</div><button class="button add-cart" data-add="${current.id}">Додати до кошика</button><ul class="feature-list"><li>✓ Безкоштовна доставка від 2000 ₴</li><li>✓ Обмін або повернення протягом 14 днів</li><li>✓ Оригінальна продукція</li></ul></div>`}
document.addEventListener('click',e=>{const size=e.target.closest('.sizes [data-size]');if(size){detail?.querySelectorAll('[data-size]').forEach(button=>{button.classList.toggle('is-selected',button===size);button.setAttribute('aria-pressed',String(button===size))});return}const add=e.target.closest('[data-add]');if(add){const selectedSize=detail?.querySelector('[data-size].is-selected')?.dataset.size;if(!selectedSize){alert('Будь ласка, оберіть розмір.');return}const id=Number(add.dataset.add),cart=getCart(),found=cart.find(x=>x.id===id&&x.size===selectedSize);found?found.qty++:cart.push({id,qty:1,size:selectedSize});setCart(cart);add.textContent='Додано ✓';setTimeout(()=>add.textContent='Додати до кошика',1200)}const remove=e.target.closest('[data-remove]');if(remove){const id=Number(remove.dataset.remove),size=remove.dataset.size;setCart(getCart().filter(x=>x.id!==id||String(x.size||'')!==size));renderCart()}});
function renderCart(){const list=document.querySelector('[data-cart-list]');if(!list)return;const totals=document.querySelectorAll('[data-total]'),cart=getCart();if(!cart.length){list.innerHTML='<h2>Ваш кошик порожній</h2><p><a href="catalog.html">Перейти до покупок →</a></p>';totals.forEach(x=>x.textContent='0 ₴');return}let total=0;list.innerHTML=cart.map(x=>{const p=products.find(k=>k.id===x.id);total+=p.price*x.qty;const size=x.size?`<p>Розмір: ${x.size}</p>`:'';return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div class="cart-item-info"><b>${p.brand}</b><p>${p.name}</p>${size}<span class="price">${money(p.price)}</span><p>Кількість: ${x.qty}</p><button class="remove" data-remove="${p.id}" data-size="${x.size||''}">Видалити</button></div></div>`}).join('');totals.forEach(x=>x.textContent=money(total))}renderCart();

const findProducts=query=>{
  const tokens=normalize(query);
  if(!tokens.length)return products;
  return products.filter(product=>{
    const words=normalize(`${product.name} ${product.brand} ${product.keywords||''}`);
    return tokens.every(token=>words.some(word=>word.startsWith(token)||token.startsWith(word)));
  });
};
const catalogGrid=document.querySelector('.catalog-products [data-products]');
const catalogTitle=document.querySelector('.catalog-products h1');
const catalogCount=document.querySelector('.catalog-products .product-brand');
const productCategories={1:['shoes'],2:['equipment'],3:['women','men'],4:['equipment'],5:['women','men'],6:['equipment'],7:['kids'],8:['equipment'],9:['shoes','kids'],10:['equipment'],11:['equipment'],12:['equipment'],13:['equipment'],14:['equipment'],15:['equipment'],16:['equipment'],17:['equipment'],18:['equipment'],19:['equipment'],20:['kids','shoes'],21:['equipment']};
const navigationCategories={
  running:[1],fitness:[3,5,16,19],swim:[2,18],football:[6],
  women:[3,5],men:[3,5],kids:[7,20],accessories:[4,9,18,19],
  equipment:[2,4,6,8,10,11,12,13,14,15,16,17,18,19,21]
};
const navigationCategory=params.get('category');
const filteredCatalogProducts=query=>{
  let found=findProducts(query);
  if(navigationCategory&&navigationCategories[navigationCategory])found=found.filter(product=>navigationCategories[navigationCategory].includes(product.id));
  if(params.get('new')==='1')found=found.filter(product=>product.tag==='Новинка');
  if(params.get('sale')==='1')found=found.filter(product=>Boolean(product.old));
  const categories=[...document.querySelectorAll('[data-filter-category]:checked')].map(input=>input.dataset.filterCategory);
  const brands=[...document.querySelectorAll('[data-filter-brand]:checked')].map(input=>input.dataset.filterBrand);
  const prices=[...document.querySelectorAll('[data-filter-price]:checked')].map(input=>input.dataset.filterPrice);
  if(categories.length)found=found.filter(product=>categories.some(category=>(productCategories[product.id]||[]).includes(category)));
  if(brands.length)found=found.filter(product=>brands.includes(product.brand));
  if(prices.length)found=found.filter(product=>prices.some(price=>price==='under-2000'?product.price<2000:product.price>=2000));
  const sort=document.querySelector('.sort')?.selectedIndex;
  if(sort===1)found.sort((a,b)=>a.price-b.price);
  if(sort===2)found.sort((a,b)=>b.price-a.price);
  return found;
};
const renderCatalogSearch=query=>{
  if(!catalogGrid)return;
  const found=filteredCatalogProducts(query);
  catalogGrid.innerHTML=found.length?found.map(card).join(''):'<p>За вашим запитом товарів не знайдено.</p>';
  if(catalogTitle)catalogTitle.textContent=query?`Пошук: ${query}`:'Каталог товарів';
  if(catalogCount)catalogCount.textContent=`Знайдено ${found.length} товарів`;
};
document.querySelectorAll('[data-filter-category],[data-filter-brand],[data-filter-price],.sort').forEach(control=>{
  control.addEventListener('change',()=>renderCatalogSearch(document.querySelector('[data-search] input')?.value||''));
});
if(catalogGrid)renderCatalogSearch(rawQuery);
document.querySelectorAll('[data-search]').forEach(form=>{
  const input=form.querySelector('input');
  if(rawQuery)input.value=rawQuery;
  const results=document.createElement('div');
  results.className='search-results';
  form.append(results);
  const renderSuggestions=query=>{
    if(catalogGrid){ renderCatalogSearch(query); return; }
    const text=query.trim();
    if(!text){ results.classList.remove('is-visible'); return; }
    const found=findProducts(text).slice(0,5);
    results.innerHTML=found.length
      ?found.map(product=>`<a class="search-result" href="product.html?id=${product.id}"><img src="${product.image}" alt=""><span><b>${product.brand}</b><strong>${product.name}</strong></span><strong>${money(product.price)}</strong></a>`).join('')
      :'<div class="search-empty">За вашим запитом товарів не знайдено.</div>';
    results.classList.add('is-visible');
  };
  input.addEventListener('input',()=>renderSuggestions(input.value));
  input.addEventListener('blur',()=>setTimeout(()=>results.classList.remove('is-visible'),150));
});

fetch('products.json')
  .then(response=>{if(!response.ok)throw new Error('Не вдалося завантажити products.json');return response.json()})
  .then(data=>{
    if(!Array.isArray(data))throw new Error('Невірний формат products.json');
    products=data;
    window.SPORT_PRODUCTS=products;
    document.querySelectorAll('[data-products]').forEach(el=>{
      const catalog=el.closest('.catalog-products');
      const shown=queryTokens.length?products.filter(matchesSearch):(catalog?products:products.slice(0,4));
      el.innerHTML=shown.length?shown.map(card).join(''):'<p>За вашим запитом товарів не знайдено.</p>';
    });
    if(catalogGrid)renderCatalogSearch(document.querySelector('[data-search] input')?.value||'');
  })
  .catch(error=>console.warn(error.message));
