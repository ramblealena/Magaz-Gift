/* Items and the product card shared by the home page and the item page.
   Names and prices are from «Товарная таблица». salo: demo numbers (−1000 ₽), real salo prices are not known yet.
   img: put the item photo into shared/assets/ and set its file name. */
const ITEMS = [
  {name: 'Унисекс сорочка горловая хлопок бумага короткое лево длинное право не брак Авиа продажи', price: 8490, salo: 7490},
  {name: 'Накидка на туловище с карманом для головы хит Авиа продажи', price: 10490, salo: 9490},
  {name: 'Одежда карман на ноги тепло ходить летать Авиа продажи', price: 10990, salo: 9990},
  {name: 'Мешок на тело без рук в кармане на молнии Авиа продажи', price: 10990, salo: 9990},
  {name: 'Мешок с карманами тканевый компактный Авиа продажи', price: 7490, salo: 6490},
  {name: 'Чехлы для ступней тканевые гламур карманные пятки Авиа продажи', price: 2590, salo: 1590},
  {name: 'Ткань попная прикрыть унисекс срам карманом хлопчатая бумага 100% Авиа продажи', price: 3490, salo: 2490},
];
const SOLD = [1, 3];   // sold out in the «Часть раскупили» scenario
const CARD_ASSETS = new URL('assets/', document.currentScript.src).href;
const rub = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f') + '\u00a0₽';   // narrow no-break space

/* ctx: {mode: 'mobile'|'desktop', who: 'regular'|'salo', stock: 'all'|'some'} — kept in the link to the item page */
function productCard(i, ctx) {
  const it = ITEMS[i], sold = ctx.stock === 'some' && SOLD.includes(i), a = document.createElement('a');
  a.className = 'pcard' + (sold ? ' pcard-sold' : '');
  a.href = '../item-page/index.html?' + new URLSearchParams({mode: ctx.mode, item: i, sc: sold ? 'sold' : ctx.who, who: ctx.who, stock: ctx.stock});
  const price = sold ? '<span class="pcard-price">Раскупили</span>'
    : ctx.who === 'salo' ? `<span class="pcard-salo"><span class="pcard-price pcard-flag">${rub(it.salo)}</span><s class="pcard-old">${rub(it.price)}</s></span>`
    : `<span class="pcard-price">${rub(it.price)}</span>`;
  a.innerHTML = `<span class="pcard-photo"><img class="chair" src="${CARD_ASSETS + (it.img || 'chair.webp')}" alt=""></span><span class="pcard-info"><span class="pcard-name"></span>${price}</span>`;
  a.querySelector('.pcard-name').textContent = it.name;
  return a;
}
