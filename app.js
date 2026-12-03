// Elegia website — language switch, services grid, forms → Supabase
const SUPABASE_URL = 'https://eyabhgekzrygnkpwckjw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_7IADm-bQlCG5ZXGIsNcqYQ_LrviyALV';
const LANGS = ['en', 'lv', 'ru'];

const T = {
  lv: {
    'nav.how':'Kā tas strādā','nav.services':'Pakalpojumi','nav.partners':'Partneriem','nav.contact':'Kontakti',
    'hero.over':'Bēru kārtošana mierīgi',
    'hero.h1':'Viss atvadām, sakārtots vienuviet.',
    'hero.lead':'Izvēlieties apbedīšanas biroju, zārku, ziedus, transportu un ceremoniju vienā lietotnē. Katru cenu redzat pirms izvēles, maksājat vienreiz, bet pārējo mēs saskaņojam ar uzticamiem vietējiem partneriem.',
    'hero.cta1':'Lejupielādēt lietotni','hero.cta2':'Kļūt par partneri','hero.note':'Sākam Latvijā · iPhone un Android',
    'how.over':'Kā tas strādā','how.h2':'Mazāk zvanu visgrūtākajās dienās.',
    'how.p':'Bēru kārtošana parasti nozīmē duci zvanu divās trīs dienās. Elegia to saliek vienā mierīgā, soli pa solim plānā.',
    's1.h':'Plānojiet','s1.p':'Ejiet soli pa solim savā tempā. To, kas nav vajadzīgs, varat izlaist.',
    's2.h':'Izvēlieties','s2.p':'Salīdziniet vietējo partneru piedāvājumus, cenas redzamas uzreiz.',
    's3.h':'Maksājiet vienreiz','s3.p':'Viens drošs maksājums par visu pasūtījumu. Katrs partneris saņem savu daļu.',
    's4.h':'Mēs saskaņojam','s4.p':'Partneri apstiprina savā lietotnē, jūs katru soli redzat savējā.',
    'svc.over':'Ko varat sakārtot','svc.h2':'No pirmā zvana līdz piemiņai.',
    'p1.o':'Skaidras cenas','p1.h':'Rēķinā nekādu pārsteigumu.','p1.p':'Katrai izvēlei cena redzama, pirms to pievienojat. Kopsumma vienmēr ir acu priekšā.',
    'p2.o':'Uzticami partneri','p2.h':'Vietējie profesionāļi, ko esam pārbaudījuši.','p2.p':'Apbedīšanas birojus, floristus un šoferus pārbaudām, pirms tie parādās lietotnē.',
    'p3.o':'Īsts atbalsts','p3.h':'Cilvēks, kad tas vajadzīgs.','p3.p':'Uz jautājumiem latviešu, angļu vai krievu valodā atbild mūsu komanda.',
    'app.over':'Lietotne','app.h2':'Drīzumā App Store un Google Play.',
    'app.p':'Elegia ir pēdējā testēšanā. Atstājiet e-pastu, un mēs paziņosim dienā, kad tā būs pieejama.','app.btn':'Paziņot man',
    'par.over':'Partneriem','par.h2':'Saņemiet pasūtījumus, tos nemeklējot.',
    'par.p':'Sadarbojamies ar apbedīšanas birojiem, floristiem, transporta uzņēmumiem, zālēm, mūziķiem un akmeņkaļiem.',
    'par.l1':'Jauni klienti bez reklāmas izmaksām',
    'par.l2':'Klients samaksā pirms pakalpojuma, un nauda nonāk tieši jūsu kontā',
    'par.l3':'Partneru lietotne telefonam un planšetei: pasūtījumi, cenas, jūsu katalogs',
    'par.l4':'Bez mēneša maksas. Komisija tikai no izpildītiem pasūtījumiem',
    'f.title':'Pieteikties sadarbībai','f.company':'Uzņēmuma nosaukums','f.category':'Joma','f.city':'Pilsēta',
    'f.name':'Kontaktpersona','f.phone':'Tālrunis','f.email':'E-pasts','f.msg':'Ko piedāvājat? (nav obligāti)',
    'f.consent':'Piekrītu, ka Elegia sazinās ar mani par šo pieteikumu, kā aprakstīts privātuma politikā.','f.send':'Nosūtīt pieteikumu',
    'c.funeral_home':'Apbedīšanas birojs','c.flowers':'Florists','c.transport':'Transports','c.venue':'Ceremonijas vai bēru mielasta vieta',
    'c.music':'Mūzika','c.memorial':'Pieminekļi','c.other':'Cits',
    'ct.over':'Kontakti','ct.h2':'Esam šeit, lai palīdzētu.','ct.p':'Rakstiet mums par pasūtījumu, sadarbību vai jebko citu.',
    'ct.op':'Pakalpojuma sniedzējs','ct.reg':'Reģ. Nr.','ct.vat':'PVN Nr.','ct.addr':'Adrese','ct.mail':'E-pasts',
    'ft.op':'IK AMR pakalpojums','ft.privacy':'Privātuma politika','ft.terms':'Noteikumi un atmaksa','ft.delete':'Dzēst manus datus',
    'ok.partner':'Paldies! Pieteikums saņemts, sazināsimies tuvāko darba dienu laikā.','ok.notify':'Paldies! Paziņosim, kad lietotne būs pieejama.',
    'err.req':'Lūdzu, aizpildiet obligātos laukus un atzīmējiet piekrišanu.','err.send':'Neizdevās nosūtīt. Lūdzu, mēģiniet vēlreiz vai rakstiet uz info@getelegia.com.'
  },
  ru: {
    'nav.how':'Как это работает','nav.services':'Услуги','nav.partners':'Партнёрам','nav.contact':'Контакты',
    'hero.over':'Организация похорон без лишней суеты',
    'hero.h1':'Всё для прощания — в одном месте.',
    'hero.lead':'Выберите похоронное бюро, гроб, цветы, транспорт и церемонию в одном приложении. Вы видите цену до выбора, платите один раз, а остальное мы согласуем с проверенными местными партнёрами.',
    'hero.cta1':'Скачать приложение','hero.cta2':'Стать партнёром','hero.note':'Запуск в Латвии · iPhone и Android',
    'how.over':'Как это работает','how.h2':'Меньше звонков в самые тяжёлые дни.',
    'how.p':'Организация похорон обычно означает десяток звонков за два-три дня. Elegia собирает всё в один спокойный пошаговый план.',
    's1.h':'Планируйте','s1.p':'Шаг за шагом, в своём темпе. Ненужное можно пропустить.',
    's2.h':'Выбирайте','s2.p':'Сравнивайте предложения местных партнёров, цены видны сразу.',
    's3.h':'Платите один раз','s3.p':'Один безопасный платёж за весь заказ. Каждый партнёр получает свою часть.',
    's4.h':'Мы координируем','s4.p':'Партнёры подтверждают в своём приложении, вы следите за каждым шагом в своём.',
    'svc.over':'Что можно организовать','svc.h2':'От первого звонка до поминок.',
    'p1.o':'Понятные цены','p1.h':'Никаких сюрпризов в счёте.','p1.p':'Цена каждой опции видна до того, как вы её добавите. Итог всегда перед глазами.',
    'p2.o':'Проверенные партнёры','p2.h':'Местные профессионалы, проверенные нами.','p2.p':'Похоронные бюро, флористов и водителей мы проверяем до появления в приложении.',
    'p3.o':'Живая поддержка','p3.h':'Человек, когда он нужен.','p3.p':'На вопросы на русском, латышском или английском отвечает наша команда.',
    'app.over':'Приложение','app.h2':'Скоро в App Store и Google Play.',
    'app.p':'Elegia на финальном тестировании. Оставьте e-mail, и мы сообщим в день запуска.','app.btn':'Сообщить мне',
    'par.over':'Партнёрам','par.h2':'Получайте заказы, не гоняясь за ними.',
    'par.p':'Мы работаем с похоронными бюро, флористами, транспортными компаниями, залами, музыкантами и мастерами памятников.',
    'par.l1':'Новые клиенты без затрат на рекламу',
    'par.l2':'Клиент платит до услуги, деньги поступают прямо на ваш счёт',
    'par.l3':'Приложение партнёра для телефона и планшета: заказы, цены, ваш каталог',
    'par.l4':'Без абонентской платы. Комиссия только с выполненных заказов',
    'f.title':'Подать заявку','f.company':'Название компании','f.category':'Сфера','f.city':'Город',
    'f.name':'Контактное лицо','f.phone':'Телефон','f.email':'E-mail','f.msg':'Что вы предлагаете? (необязательно)',
    'f.consent':'Я согласен(на), что Elegia свяжется со мной по этой заявке, как описано в политике конфиденциальности.','f.send':'Отправить заявку',
    'c.funeral_home':'Похоронное бюро','c.flowers':'Флорист','c.transport':'Транспорт','c.venue':'Зал для церемонии или поминок',
    'c.music':'Музыка','c.memorial':'Памятники','c.other':'Другое',
    'ct.over':'Контакты','ct.h2':'Мы готовы помочь.','ct.p':'Пишите нам о заказе, сотрудничестве или по любому другому вопросу.',
    'ct.op':'Оператор','ct.reg':'Рег. №','ct.vat':'НДС №','ct.addr':'Адрес','ct.mail':'E-mail',
    'ft.op':'сервис IK AMR','ft.privacy':'Политика конфиденциальности','ft.terms':'Условия и возвраты','ft.delete':'Удалить мои данные',
    'ok.partner':'Спасибо! Заявка получена, мы свяжемся с вами в ближайшие рабочие дни.','ok.notify':'Спасибо! Сообщим, когда приложение станет доступно.',
    'err.req':'Пожалуйста, заполните обязательные поля и отметьте согласие.','err.send':'Не удалось отправить. Попробуйте ещё раз или напишите на info@getelegia.com.'
  },
  en: {
    'ok.partner':'Thank you! We have your application and will be in touch within a few working days.','ok.notify':'Thank you! We will let you know when the app is available.',
    'err.req':'Please fill in the required fields and tick the consent box.','err.send':'Could not send. Please try again or write to info@getelegia.com.'
  }
};

const SERVICES = [
  ['care',     {en:['Care & preparation','Collection, care and dressing'],lv:['Aprūpe','Pārvešana, sagatavošana, apģērbšana'],ru:['Подготовка','Перевозка, подготовка, облачение']}, 'M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z'],
  ['coffin',   {en:['Coffin & urn','Wood, finish and interior'],lv:['Zārks un urna','Koks, apdare, iekšpuse'],ru:['Гроб и урна','Дерево, отделка, обивка']}, 'M8 2h8l3 6-3 14H8L5 8z'],
  ['ceremony', {en:['Ceremony','Hall, officiant, candles'],lv:['Ceremonija','Zāle, vadītājs, sveces'],ru:['Церемония','Зал, ведущий, свечи']}, 'M12 2v5M9 7h6v15H9zM12 11v7'],
  ['cemetery', {en:['Cemetery','Grave, digging, burial'],lv:['Kapsēta','Kaps, rakšana, apbedīšana'],ru:['Кладбище','Место, копка, захоронение']}, 'M6 22V10a6 6 0 0 1 12 0v12zM3 22h18'],
  ['transport',{en:['Transport','Hearse, bus, airport transfers'],lv:['Transports','Katafalks, autobuss, transferi'],ru:['Транспорт','Катафалк, автобус, трансферы']}, 'M3 16V9h11l4 4h3v3zM7 19a2 2 0 1 0 0-.1M17 19a2 2 0 1 0 0-.1'],
  ['flowers',  {en:['Flowers & wreaths','Choose flowers, tones, ribbon'],lv:['Ziedi un vainagi','Ziedi, toņi, lente'],ru:['Цветы и венки','Цветы, тона, лента']}, 'M12 22V12M12 12a4 4 0 1 1 4-4 4 4 0 1 1-4 4zM12 12a4 4 0 1 0-4-4'],
  ['music',    {en:['Music','Organ, strings, singer'],lv:['Mūzika','Ērģeles, stīgas, dziedātājs'],ru:['Музыка','Орган, струнные, вокал']}, 'M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3'],
  ['reception',{en:['Memorial meal','Venue and catering'],lv:['Bēru mielasts','Vieta un ēdināšana'],ru:['Поминки','Зал и кейтеринг']}, 'M4 10h16M6 10v10M18 10v10M8 4v6M12 4v6M16 4v6'],
  ['memorial', {en:['Memorial','Headstone, engraving, care'],lv:['Piemiņa','Piemineklis, gravēšana, kopšana'],ru:['Память','Памятник, гравировка, уход']}, 'M7 22V8a5 5 0 0 1 10 0v14zM4 22h16M10 12h4'],
  ['help',     {en:['Paperwork & help','Certificates, notices, advice'],lv:['Dokumenti','Apliecības, sludinājumi, padoms'],ru:['Документы','Справки, объявления, советы']}, 'M6 2h9l4 4v16H6zM9 10h7M9 14h7M9 18h5']
];

let lang = 'en';
const EN = {};
document.querySelectorAll('[data-i18n]').forEach(el => EN[el.dataset.i18n] = el.textContent);
const t = k => (T[lang] && T[lang][k]) || T.en[k] || EN[k] || k;

function apply(l) {
  lang = LANGS.includes(l) ? l : 'en';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('.langs button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
  document.querySelectorAll('[data-lang]').forEach(el => el.classList.toggle('show', el.dataset.lang === lang));
  const grid = document.getElementById('svcGrid');
  if (grid) grid.innerHTML = SERVICES.map(([, n, d]) =>
    `<div class="svc"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg><h3>${n[lang][0]}</h3><p>${n[lang][1]}</p></div>`).join('');
  try { localStorage.setItem('elegia_lang', lang); } catch (e) {}
  const u = new URL(location); u.searchParams.set('lang', lang); history.replaceState(null, '', u);
}

// Pages generated per language (index, lv, ru, guides) carry hreflang links:
// there the switcher links to the other page; legal pages switch in place.
const STATIC = document.documentElement.dataset.static === '1';
const alts = {};
document.querySelectorAll('link[rel=alternate][hreflang]').forEach(l => { if (LANGS.includes(l.hreflang)) alts[l.hreflang] = l.href; });
const box = document.querySelector('.langs');

if (STATIC) {
  lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'en';
  if (box) box.innerHTML = LANGS.map(l => alts[l]
    ? `<a class="${l === lang ? 'on' : ''}" href="${alts[l]}" hreflang="${l}" lang="${l}">${l.toUpperCase()}</a>` : '').join('');
  try { localStorage.setItem('elegia_lang', lang); } catch (e) {}
} else {
  if (box) box.innerHTML = LANGS.map(l => `<button data-l="${l}">${l.toUpperCase()}</button>`).join('');
  box && box.addEventListener('click', e => { if (e.target.dataset.l) apply(e.target.dataset.l); });
  let start = new URLSearchParams(location.search).get('lang');
  if (!start) { try { start = localStorage.getItem('elegia_lang'); } catch (e) {} }
  if (!start) { const n = (navigator.language || 'en').slice(0, 2); start = n === 'lv' ? 'lv' : n === 'ru' ? 'ru' : 'en'; }
  apply(start);
}
// Legal pages open in the visitor's language.
document.querySelectorAll('a[href^="privacy.html"],a[href^="terms.html"]').forEach(a => a.addEventListener('click', () => {
  const u = new URL(a.href, location); u.searchParams.set('lang', lang); a.href = u.pathname.split('/').pop() + u.search + u.hash;
}));
const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

async function save(row) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/web_leads`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row)
  });
  if (!r.ok) throw new Error(await r.text());
}

function wire(id, msgId, kind, build) {
  const f = document.getElementById(id); if (!f) return;
  const m = document.getElementById(msgId);
  f.addEventListener('submit', async e => {
    e.preventDefault();
    m.className = 'msg'; m.textContent = '';
    if (f.website.value) return;                       // bot trap
    if (!f.checkValidity()) { m.className = 'msg err'; m.textContent = t('err.req'); return; }
    const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
    try {
      await save({ kind, lang, ...build(f) });
      f.reset(); m.className = 'msg ok'; m.textContent = t('ok.' + kind);
    } catch (err) { console.log(err); m.className = 'msg err'; m.textContent = t('err.send'); }
    btn.disabled = false;
  });
}
wire('partnerForm', 'partnerMsg', 'partner', f => ({
  company: f.company.value.trim(), category: f.category.value, city: f.city.value.trim(),
  contact_name: f.contact_name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(),
  message: f.message.value.trim()
}));
wire('notify', 'notifyMsg', 'notify', f => ({ email: f.email.value.trim() }));
