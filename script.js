// Open the site at the top, including direct links with a URL fragment.
// In-page section links still work normally after the page has loaded.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const startAtTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
startAtTop();
window.addEventListener('DOMContentLoaded', startAtTop, { once: true });
window.addEventListener('load', () => {
  startAtTop();
  requestAnimationFrame(startAtTop);
}, { once: true });
window.addEventListener('pageshow', () => {
  startAtTop();
  requestAnimationFrame(startAtTop);
});

// The RECRUITER EU brand in the header always returns to the page top.
document.querySelector('.site-header .brand')?.addEventListener('click', (event) => {
  event.preventDefault();
  if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
});

const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

const setHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
setHeader();
window.addEventListener('scroll', setHeader, { passive: true });

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  const labels = {uk:['Відкрити меню','Закрити меню'],cs:['Otevřít nabídku','Zavřít nabídku'],pl:['Otwórz menu','Zamknij menu'],en:['Open menu','Close menu'],ro:['Deschide meniul','Închide meniul']};
  menuButton.setAttribute('aria-label', labels[window.recruiterCurrentLanguage || 'uk'][open ? 1 : 0]);
  document.body.style.overflow = open ? 'hidden' : '';
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}));

document.getElementById('year').textContent = '2021';

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll('.section-heading, .about-grid, .job-card, .employers-grid, .contact-grid').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

const phoneDialog = document.getElementById('phone-choice');
const phoneClose = phoneDialog.querySelector('.phone-dialog-close');
let lastPhoneTrigger = null;
document.querySelectorAll('.phone-choice-trigger').forEach(trigger => {
  trigger.addEventListener('click', event => {
    event.preventDefault();
    lastPhoneTrigger = trigger;
    if (nav.classList.contains('open')) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    if (!phoneDialog.open) phoneDialog.showModal();
  });
});
phoneClose.addEventListener('click', () => phoneDialog.close());
phoneDialog.addEventListener('click', event => {
  if (event.target === phoneDialog) phoneDialog.close();
});
phoneDialog.addEventListener('close', () => lastPhoneTrigger?.focus());

const whatsappDialog = document.getElementById('whatsapp-choice');
document.querySelectorAll('.whatsapp-choice-trigger').forEach(trigger => {
  trigger.addEventListener('click', event => {
    event.preventDefault();
    if (!whatsappDialog.open) whatsappDialog.showModal();
  });
});
whatsappDialog.querySelector('.phone-dialog-close').addEventListener('click', () => whatsappDialog.close());
whatsappDialog.addEventListener('click', event => {
  if (event.target === whatsappDialog) whatsappDialog.close();
});

document.querySelectorAll('.channel-choice-trigger').forEach(trigger => {
  const dialog = document.querySelector(trigger.getAttribute('href'));
  trigger.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
  });
  dialog.querySelector('.phone-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector('.choose-call').addEventListener('click', () => {
    dialog.close();
    lastPhoneTrigger = trigger;
    phoneDialog.showModal();
  });
});


/* Four-language site localization; original Ukrainian content remains the source of truth. */
(() => {
  const translations = {"Перейти до змісту":{"cs":"Přejít na obsah","pl":"Przejdź do treści","en":"Skip to content"},"Про компанію":{"cs":"O společnosti","pl":"O firmie","en":"About us"},"Вакансії":{"cs":"Volná místa","pl":"Oferty pracy","en":"Jobs"},"Роботодавцям":{"cs":"Pro zaměstnavatele","pl":"Dla pracodawców","en":"For employers"},"Контакти":{"cs":"Kontakty","pl":"Kontakt","en":"Contact"},"Зателефонувати":{"cs":"Zavolat","pl":"Zadzwoń","en":"Call us"},"Робота, що змінює життя":{"cs":"Práce, která mění život","pl":"Praca, która zmienia życie","en":"Work that changes lives"},"Оберіть зручний додаток, щоб переглянути наші оголошення та актуальні вакансії.":{"cs":"Vyberte si aplikaci, ve které si chcete prohlédnout naše inzeráty a aktuální pracovní nabídky.","pl":"Wybierz aplikację, w której chcesz zobaczyć nasze ogłoszenia i aktualne oferty pracy.","en":"Choose an app to view our announcements and current job openings."},"Ваша надійна робота":{"cs":"Vaše spolehlivá práce","pl":"Twoja pewna praca","en":"Your reliable job"},"у Чехії та країнах ЄС":{"cs":"v Česku a zemích EU","pl":"w Czechach i krajach UE","en":"in Czechia and EU countries"},"Допомагаємо кандидатам знайти гідну роботу, а компаніям — відповідальних і вмотивованих працівників.":{"cs":"Pomáháme uchazečům najít dobrou práci a firmám zodpovědné a motivované zaměstnance.","pl":"Pomagamy kandydatom znaleźć dobrą pracę, a firmom odpowiedzialnych i zmotywowanych pracowników.","en":"We help candidates find good jobs and companies find reliable, motivated employees."},"Переглянути вакансії":{"cs":"Zobrazit nabídky","pl":"Zobacz oferty","en":"View jobs"},"Знайти працівників":{"cs":"Najít zaměstnance","pl":"Znajdź pracowników","en":"Find staff"},"напрямів роботи":{"cs":"pracovních oborů","pl":"branż zatrudnienia","en":"job sectors"},"країни на зв’язку":{"cs":"země v kontaktu","pl":"kraje w kontakcie","en":"countries connected"},"супровід кандидата":{"cs":"podpora uchazeče","pl":"wsparcie kandydata","en":"candidate support"},"Гортайте":{"cs":"Posuňte","pl":"Przewiń","en":"Scroll"},"Про RECRUITER EU":{"cs":"O RECRUITER EU","pl":"O RECRUITER EU","en":"About RECRUITER EU"},"Поєднуємо людей":{"cs":"Spojujeme lidi","pl":"Łączymy ludzi","en":"Connecting people"},"і можливості":{"cs":"a příležitosti","pl":"i możliwości","en":"and opportunities"},"Ми — рекрутингова компанія, що спеціалізується на працевлаштуванні в Чехії та підборі надійного персоналу для бізнесу.":{"cs":"Jsme personální společnost specializující se na zaměstnání v Česku a nábor spolehlivých pracovníků pro firmy.","pl":"Jesteśmy firmą rekrutacyjną specjalizującą się w zatrudnieniu w Czechach i doborze rzetelnych pracowników dla firm.","en":"We are a recruitment company specializing in jobs in Czechia and reliable staffing for businesses."},"Говоримо зрозуміло, підбираємо вакансії відповідно до досвіду та супроводжуємо на кожному етапі — від першої розмови до виходу на роботу.":{"cs":"Komunikujeme srozumitelně, hledáme práci podle zkušeností a pomáháme od prvního rozhovoru až po nástup.","pl":"Komunikujemy jasno, dobieramy pracę do doświadczenia i wspieramy od pierwszej rozmowy do rozpoczęcia pracy.","en":"We communicate clearly, match jobs to experience, and support candidates from first contact to their first day."},"Чесність":{"cs":"Poctivost","pl":"Uczciwość","en":"Honesty"},"Відкрито розповідаємо про умови, оплату та вимоги.":{"cs":"Otevřeně vysvětlujeme podmínky, mzdu a požadavky.","pl":"Otwarcie wyjaśniamy warunki, wynagrodzenie i wymagania.","en":"We explain conditions, pay, and requirements openly."},"Підтримка":{"cs":"Podpora","pl":"Wsparcie","en":"Support"},"Залишаємося поруч до успішного працевлаштування.":{"cs":"Pomáháme až do úspěšného nástupu do práce.","pl":"Pomagamy aż do rozpoczęcia pracy.","en":"We support you until you start your job."},"Результат":{"cs":"Výsledek","pl":"Rezultat","en":"Results"},"Шукаємо точну відповідність між людиною та роботою.":{"cs":"Hledáme správné propojení lidí a práce.","pl":"Dobieramy właściwych ludzi do odpowiedniej pracy.","en":"We match the right people with the right jobs."},"Актуальні напрями":{"cs":"Aktuální obory","pl":"Aktualne branże","en":"Current sectors"},"Знайдіть свою вакансію":{"cs":"Najděte si práci","pl":"Znajdź pracę","en":"Find your job"},"Оберіть сферу — ми уточнимо актуальні пропозиції, умови та допоможемо з наступними кроками.":{"cs":"Vyberte si obor. Ověříme aktuální nabídky, podmínky a poradíme s dalším postupem.","pl":"Wybierz branżę. Sprawdzimy aktualne oferty i warunki oraz pomożemy w kolejnych krokach.","en":"Choose a sector. We'll check current openings and conditions and help with next steps."},"Готелі та ресторани":{"cs":"Hotely a restaurace","pl":"Hotele i restauracje","en":"Hotels and restaurants"},"Покоївки, кухарі, офіціанти, помічники на кухню":{"cs":"Pokojské, kuchaři, číšníci, pomocníci v kuchyni","pl":"Pokojowe, kucharze, kelnerzy, pomoc kuchenna","en":"Housekeepers, chefs, waiters, kitchen assistants"},"Виробництво":{"cs":"Výroba","pl":"Produkcja","en":"Manufacturing"},"Заводи":{"cs":"Továrny","pl":"Fabryki","en":"Factories"},"Оператори лінії, комплектувальники, контроль якості":{"cs":"Operátoři linek, kompletace, kontrola kvality","pl":"Operatorzy linii, kompletacja, kontrola jakości","en":"Line operators, pickers, quality control"},"Логістика":{"cs":"Logistika","pl":"Logistyka","en":"Logistics"},"Склади":{"cs":"Sklady","pl":"Magazyny","en":"Warehouses"},"Пакувальники, працівники складу, оператори техніки":{"cs":"Baliči, skladníci, obsluha techniky","pl":"Pakowacze, magazynierzy, operatorzy sprzętu","en":"Packers, warehouse workers, equipment operators"},"Ремесла":{"cs":"Řemesla","pl":"Rzemiosło","en":"Trades"},"Будівництво":{"cs":"Stavebnictví","pl":"Budownictwo","en":"Construction"},"Майстри, підсобні працівники, оздоблювальники":{"cs":"Řemeslníci, pomocní dělníci, dokončovací práce","pl":"Fachowcy, pomocnicy, prace wykończeniowe","en":"Skilled workers, laborers, finishers"},"Сезонна робота":{"cs":"Sezónní práce","pl":"Praca sezonowa","en":"Seasonal work"},"Ферми":{"cs":"Farmy","pl":"Farmy","en":"Farms"},"Догляд за тваринами, збір урожаю, сортування":{"cs":"Péče o zvířata, sklizeň, třídění","pl":"Opieka nad zwierzętami, zbiory, sortowanie","en":"Animal care, harvesting, sorting"},"На природі":{"cs":"V přírodě","pl":"Na świeżym powietrzu","en":"Outdoors"},"Лісове господарство":{"cs":"Lesnictví","pl":"Leśnictwo","en":"Forestry"},"Посадка, догляд за лісом, допоміжні роботи":{"cs":"Výsadba, péče o les, pomocné práce","pl":"Sadzenie, pielęgnacja lasu, prace pomocnicze","en":"Planting, forest maintenance, general labor"},"Технічні професії":{"cs":"Technické profese","pl":"Zawody techniczne","en":"Technical jobs"},"Автосервіси":{"cs":"Autoservisy","pl":"Serwisy samochodowe","en":"Auto repair"},"Автомеханіки, шиномонтажники, помічники":{"cs":"Automechanici, pneuservis, pomocníci","pl":"Mechanicy, wulkanizatorzy, pomocnicy","en":"Mechanics, tire fitters, assistants"},"Громадське харчування":{"cs":"Gastronomie","pl":"Gastronomia","en":"Food service"},"Піцерії":{"cs":"Pizzerie","pl":"Pizzerie","en":"Pizzerias"},"Піцайоло, кухарі, кур’єри, працівники залу":{"cs":"Pizzaři, kuchaři, kurýři, obsluha","pl":"Pizzaiolo, kucharze, kurierzy, obsługa sali","en":"Pizza chefs, cooks, couriers, servers"},"Швидкий старт":{"cs":"Rychlý nástup","pl":"Szybki start","en":"Quick start"},"Фастфуд":{"cs":"Rychlé občerstvení","pl":"Fast food","en":"Fast food"},"Каса, кухня, видача замовлень, прибирання":{"cs":"Pokladna, kuchyně, výdej jídel, úklid","pl":"Kasa, kuchnia, wydawanie zamówień, sprzątanie","en":"Cashier, kitchen, order pickup, cleaning"},"Транспорт":{"cs":"Doprava","pl":"Transport","en":"Transport"},"Водії":{"cs":"Řidiči","pl":"Kierowcy","en":"Drivers"},"Водії різних категорій для локальних і міжнародних маршрутів":{"cs":"Řidiči různých skupin pro vnitrostátní i mezinárodní trasy","pl":"Kierowcy różnych kategorii na trasy krajowe i międzynarodowe","en":"Drivers of various license categories for local and international routes"},"Для роботодавців":{"cs":"Pro zaměstnavatele","pl":"Dla pracodawców","en":"For employers"},"Працівники, на яких можна покластися":{"cs":"Zaměstnanci, na které je spoleh","pl":"Pracownicy, na których można polegać","en":"Staff you can rely on"},"Беремо на себе пошук і первинний відбір кандидатів, щоб ваша команда швидше отримала потрібних людей.":{"cs":"Zajišťujeme vyhledávání a předvýběr uchazečů, aby vaše firma rychleji získala potřebné lidi.","pl":"Zajmujemy się wyszukiwaniem i wstępną selekcją kandydatów, aby Twoja firma szybciej znalazła pracowników.","en":"We handle sourcing and initial screening so your team can hire the people it needs faster."},"Обговорити потребу":{"cs":"Probrat potřeby","pl":"Omów potrzeby","en":"Discuss staffing needs"},"Аналіз потреби":{"cs":"Analýza potřeb","pl":"Analiza potrzeb","en":"Needs analysis"},"Уточнюємо профіль, обсяг роботи, графік та очікування.":{"cs":"Upřesníme profil, rozsah práce, směny a očekávání.","pl":"Ustalamy profil, zakres pracy, grafik i oczekiwania.","en":"We clarify roles, workload, schedules, and expectations."},"Пошук і відбір":{"cs":"Vyhledávání a výběr","pl":"Wyszukiwanie i selekcja","en":"Search and selection"},"Знаходимо кандидатів і перевіряємо їхню мотивацію та досвід.":{"cs":"Hledáme uchazeče a ověřujeme jejich motivaci a zkušenosti.","pl":"Znajdujemy kandydatów i sprawdzamy ich motywację i doświadczenie.","en":"We find candidates and assess their motivation and experience."},"Вихід на роботу":{"cs":"Nástup do práce","pl":"Rozpoczęcie pracy","en":"Starting work"},"Координуємо комунікацію та супроводжуємо старт співпраці.":{"cs":"Koordinujeme komunikaci a pomáháme se zahájením spolupráce.","pl":"Koordynujemy komunikację i wspieramy rozpoczęcie współpracy.","en":"We coordinate communication and support the start of employment."},"Готові до нового кроку?":{"cs":"Připraveni na další krok?","pl":"Gotowi na kolejny krok?","en":"Ready for the next step?"},"Напишіть або зателефонуйте — підберемо рішення для кандидата чи роботодавця.":{"cs":"Napište nebo zavolejte. Najdeme řešení pro uchazeče i zaměstnavatele.","pl":"Napisz lub zadzwoń. Znajdziemy rozwiązanie dla kandydata lub pracodawcy.","en":"Message or call us. We'll help candidates and employers find the right solution."},"Чехія":{"cs":"Česko","pl":"Czechy","en":"Czechia"},"Україна":{"cs":"Ukrajina","pl":"Ukraina","en":"Ukraine"},"Ви також можете переглянути наші актуальні вакансії на сторінці Facebook.":{"cs":"Aktuální nabídky práce najdete také na naší stránce na Facebooku.","pl":"Aktualne oferty pracy znajdziesz też na naszej stronie na Facebooku.","en":"You can also view our current vacancies on our Facebook page."},"Зазвичай відповідаємо в робочий час.":{"cs":"Obvykle odpovídáme v pracovní době.","pl":"Zwykle odpowiadamy w godzinach pracy.","en":"We usually respond during business hours."},"Люди для бізнесу. Робота для людей.":{"cs":"Lidé pro firmy. Práce pro lidi.","pl":"Ludzie dla firm. Praca dla ludzi.","en":"People for business. Jobs for people."},"Нагору ↑":{"cs":"Nahoru ↑","pl":"Do góry ↑","en":"Back to top ↑"},"Працевлаштування та рекрутинг у Чехії":{"cs":"Zaměstnání a nábor v Česku","pl":"Zatrudnienie i rekrutacja w Czechach","en":"Jobs and recruitment in Czechia"},"Оберіть номер телефону":{"cs":"Vyberte telefonní číslo","pl":"Wybierz numer telefonu","en":"Choose a phone number"},"Натисніть на номер, щоб зателефонувати.":{"cs":"Klepnutím na číslo zavoláte.","pl":"Kliknij numer, aby zadzwonić.","en":"Tap a number to call."},"Оберіть номер WhatsApp":{"cs":"Vyberte číslo WhatsApp","pl":"Wybierz numer WhatsApp","en":"Choose a WhatsApp number"},"Оберіть країну. У WhatsApp відкриється контакт або чат — натисніть значок телефону, щоб зателефонувати.":{"cs":"Vyberte zemi. V aplikaci WhatsApp se otevře kontakt nebo chat. Pro volání klepněte na ikonu telefonu.","pl":"Wybierz kraj. WhatsApp otworzy kontakt lub czat. Aby zadzwonić, naciśnij ikonę telefonu.","en":"Choose a country. WhatsApp will open the contact or chat; tap the phone icon to call."},"Viber — оберіть дію":{"cs":"Viber — vyberte akci","pl":"Viber — wybierz działanie","en":"Viber — choose an action"},"Telegram — оберіть дію":{"cs":"Telegram — vyberte akci","pl":"Telegram — wybierz działanie","en":"Telegram — choose an action"},"Переглянути оголошення про роботу або зателефонувати нам.":{"cs":"Prohlédněte si nabídky práce nebo nám zavolejte.","pl":"Zobacz oferty pracy lub zadzwoń do nas.","en":"Browse job posts or call us."},"📢 Перейти до оголошень":{"cs":"📢 Zobrazit nabídky","pl":"📢 Zobacz ogłoszenia","en":"📢 View job posts"},"Відкрити групу Viber":{"cs":"Otevřít skupinu Viber","pl":"Otwórz grupę Viber","en":"Open Viber group"},"Відкрити канал Telegram":{"cs":"Otevřít kanál Telegram","pl":"Otwórz kanał Telegram","en":"Open Telegram channel"},"☎ Зателефонувати":{"cs":"☎ Zavolat","pl":"☎ Zadzwoń","en":"☎ Call us"},"Обрати номер Чехії або України":{"cs":"Vybrat české nebo ukrajinské číslo","pl":"Wybierz numer czeski lub ukraiński","en":"Choose Czech or Ukrainian number"},"Відкрити меню":{"cs":"Otevřít nabídku","pl":"Otwórz menu","en":"Open menu"},"Закрити меню":{"cs":"Zavřít nabídku","pl":"Zamknij menu","en":"Close menu"},"Закрити":{"cs":"Zavřít","pl":"Zamknij","en":"Close"},"Дізнатися про роботу →":{"cs":"Zjistit více o práci →","pl":"Dowiedz się więcej o pracy →","en":"Learn about job opportunities →"},"🇨🇿 Чехія":{"cs":"🇨🇿 Česko","pl":"🇨🇿 Czechy","en":"🇨🇿 Czechia"},"🇺🇦 Україна":{"cs":"🇺🇦 Ukrajina","pl":"🇺🇦 Ukraina","en":"🇺🇦 Ukraine"},"RECRUITER EU — робота та персонал у Чехії":{"cs":"RECRUITER EU — práce a zaměstnanci v Česku","pl":"RECRUITER EU — praca i personel w Czechach","en":"RECRUITER EU — jobs and staffing in Czechia"}};
  Object.assign(translations, {"RECRUITER EU — на головну":{"cs":"RECRUITER EU — domů","pl":"RECRUITER EU — strona główna","en":"RECRUITER EU — home"},"Логотип RECRUITER":{"cs":"Logo RECRUITER","pl":"Logo RECRUITER","en":"RECRUITER logo"},"Головна навігація":{"cs":"Hlavní navigace","pl":"Nawigacja główna","en":"Main navigation"},"Команда працівників різних професій у Чехії":{"cs":"Tým pracovníků různých profesí v Česku","pl":"Zespół pracowników różnych zawodów w Czechach","en":"Team of workers in various professions in Czechia"},"Переваги":{"cs":"Výhody","pl":"Korzyści","en":"Benefits"},"Далі до розділу про компанію":{"cs":"Přejít na sekci o společnosti","pl":"Przejdź do sekcji o firmie","en":"Go to about section"},"Обрати номер WhatsApp для дзвінка":{"cs":"Vybrat číslo WhatsApp pro volání","pl":"Wybierz numer WhatsApp do połączenia","en":"Choose WhatsApp number to call"},"Обрати дію Viber":{"cs":"Vybrat akci Viber","pl":"Wybierz działanie Viber","en":"Choose Viber action"},"Обрати дію Telegram":{"cs":"Vybrat akci Telegram","pl":"Wybierz działanie Telegram","en":"Choose Telegram action"},"Переглянути вакансії RECRUITER EU у Facebook":{"cs":"Zobrazit nabídky RECRUITER EU na Facebooku","pl":"Zobacz oferty RECRUITER EU na Facebooku","en":"View RECRUITER EU jobs on Facebook"},"Зателефонувати RECRUITER EU":{"cs":"Zavolat RECRUITER EU","pl":"Zadzwoń do RECRUITER EU","en":"Call RECRUITER EU"},"Готелі та ресторани — дізнатися більше":{"cs":"Hotely a restaurace — více informací","pl":"Hotele i restauracje — dowiedz się więcej","en":"Hotels and restaurants — learn more"},"Заводи — дізнатися більше":{"cs":"Továrny — více informací","pl":"Fabryki — dowiedz się więcej","en":"Factories — learn more"},"Склади — дізнатися більше":{"cs":"Sklady — více informací","pl":"Magazyny — dowiedz się więcej","en":"Warehouses — learn more"},"Будівництво — дізнатися більше":{"cs":"Stavebnictví — více informací","pl":"Budownictwo — dowiedz się więcej","en":"Construction — learn more"},"Ферми — дізнатися більше":{"cs":"Farmy — více informací","pl":"Farmy — dowiedz się więcej","en":"Farms — learn more"},"Лісове господарство — дізнатися більше":{"cs":"Lesnictví — více informací","pl":"Leśnictwo — dowiedz się więcej","en":"Forestry — learn more"},"Автосервіси — дізнатися більше":{"cs":"Autoservisy — více informací","pl":"Serwisy samochodowe — dowiedz się więcej","en":"Auto repair — learn more"},"Піцерії — дізнатися більше":{"cs":"Pizzerie — více informací","pl":"Pizzerie — dowiedz się więcej","en":"Pizzerias — learn more"},"Фастфуд — дізнатися більше":{"cs":"Rychlé občerstvení — více informací","pl":"Fast food — dowiedz się więcej","en":"Fast food — learn more"},"Водії — дізнатися більше":{"cs":"Řidiči — více informací","pl":"Kierowcy — dowiedz się więcej","en":"Drivers — learn more"}});
  const romanian = {
    "Перейти до змісту": "Sari la conținut",
    "Про компанію": "Despre companie",
    "Вакансії": "Locuri de muncă",
    "Роботодавцям": "Pentru angajatori",
    "Контакти": "Contact",
    "Зателефонувати": "Sună-ne",
    "Робота, що змінює життя": "Munca ce schimbă vieți",
    "Оберіть зручний додаток, щоб переглянути наші оголошення та актуальні вакансії.": "Alegeți aplicația în care doriți să vedeți anunțurile și locurile noastre de muncă disponibile.",
    "Ваша надійна робота": "Un loc de muncă sigur",
    "у Чехії та країнах ЄС": "în Cehia și în țările UE",
    "Допомагаємо кандидатам знайти гідну роботу, а компаніям — відповідальних і вмотивованих працівників.": "Îi ajutăm pe candidați să găsească un loc de muncă bun, iar pe angajatori să găsească oameni serioși și motivați.",
    "Переглянути вакансії": "Vezi locurile de muncă",
    "Знайти працівників": "Găsește angajați",
    "напрямів роботи": "domenii de activitate",
    "країни на зв’язку": "țări în care suntem prezenți",
    "супровід кандидата": "sprijin individual pentru candidați",
    "Гортайте": "Derulează",
    "Про RECRUITER EU": "Despre RECRUITER EU",
    "Поєднуємо людей": "Punem oamenii în legătură",
    "і можливості": "cu oportunitățile potrivite",
    "Ми — рекрутингова компанія, що спеціалізується на працевлаштуванні в Чехії та підборі надійного персоналу для бізнесу.": "Suntem o companie de recrutare specializată în găsirea locurilor de muncă în Cehia și în recrutarea de personal pentru companii.",
    "Говоримо зрозуміло, підбираємо вакансії відповідно до досвіду та супроводжуємо на кожному етапі — від першої розмови до виходу на роботу.": "Comunicăm clar, vă propunem locuri de muncă potrivite experienței dumneavoastră și vă sprijinim de la prima discuție până în prima zi de lucru.",
    "Чесність": "Onestitate",
    "Відкрито розповідаємо про умови, оплату та вимоги.": "Vă prezentăm deschis condițiile, salariul și cerințele.",
    "Підтримка": "Sprijin",
    "Залишаємося поруч до успішного працевлаштування.": "Vă suntem alături până la începerea activității.",
    "Результат": "Rezultate",
    "Шукаємо точну відповідність між людиною та роботою.": "Găsim locul de muncă potrivit pentru fiecare persoană.",
    "Актуальні напрями": "Domenii de activitate",
    "Знайдіть свою вакансію": "Găsește-ți locul de muncă",
    "Оберіть сферу — ми уточнимо актуальні пропозиції, умови та допоможемо з наступними кроками.": "Alegeți un domeniu. Vă spunem ce posturi sunt disponibile și în ce condiții, apoi vă ajutăm cu pașii următori.",
    "Готелі та ресторани": "Hoteluri și restaurante",
    "Покоївки, кухарі, офіціанти, помічники на кухню": "Cameriste, bucătari, ospătari și ajutori de bucătar",
    "Виробництво": "Producție",
    "Заводи": "Fabrici",
    "Оператори лінії, комплектувальники, контроль якості": "Operatori de linie, pregătitori de comenzi și controlori de calitate",
    "Логістика": "Logistică",
    "Склади": "Depozite",
    "Пакувальники, працівники складу, оператори техніки": "Ambalatori, lucrători în depozit și operatori de utilaje",
    "Ремесла": "Meserii",
    "Будівництво": "Construcții",
    "Майстри, підсобні працівники, оздоблювальники": "Meseriași, muncitori auxiliari și lucrători în finisaje",
    "Сезонна робота": "Muncă sezonieră",
    "Ферми": "Ferme",
    "Догляд за тваринами, збір урожаю, сортування": "Îngrijirea animalelor, recoltare și sortare",
    "На природі": "În aer liber",
    "Лісове господарство": "Silvicultură",
    "Посадка, догляд за лісом, допоміжні роботи": "Plantare, îngrijirea pădurilor și lucrări auxiliare",
    "Технічні професії": "Meserii tehnice",
    "Автосервіси": "Service-uri auto",
    "Автомеханіки, шиномонтажники, помічники": "Mecanici auto, vulcanizatori și ajutoare",
    "Громадське харчування": "Alimentație publică",
    "Піцерії": "Pizzerii",
    "Піцайоло, кухарі, кур’єри, працівники залу": "Pizzari, bucătari, curieri și personal de servire",
    "Швидкий старт": "Începere rapidă",
    "Фастфуд": "Fast-food",
    "Каса, кухня, видача замовлень, прибирання": "Casă de marcat, bucătărie, predarea comenzilor și curățenie",
    "Транспорт": "Transport",
    "Водії": "Șoferi",
    "Водії різних категорій для локальних і міжнародних маршрутів": "Șoferi cu permise de diferite categorii pentru curse locale și internaționale",
    "Для роботодавців": "Pentru angajatori",
    "Працівники, на яких можна покластися": "Personal pe care vă puteți baza",
    "Беремо на себе пошук і первинний відбір кандидатів, щоб ваша команда швидше отримала потрібних людей.": "Ne ocupăm de căutarea și selecția inițială a candidaților, ca să găsiți mai repede oamenii de care aveți nevoie.",
    "Обговорити потребу": "Discută cu noi despre recrutare",
    "Аналіз потреби": "Stabilirea cerințelor",
    "Уточнюємо профіль, обсяг роботи, графік та очікування.": "Stabilim profilul căutat, volumul de muncă, programul și așteptările.",
    "Пошук і відбір": "Căutare și selecție",
    "Знаходимо кандидатів і перевіряємо їхню мотивацію та досвід.": "Găsim candidați și le evaluăm experiența și motivația.",
    "Вихід на роботу": "Începerea activității",
    "Координуємо комунікацію та супроводжуємо старт співпраці.": "Coordonăm comunicarea și oferim sprijin la începutul colaborării.",
    "Готові до нового кроку?": "Gata pentru următorul pas?",
    "Напишіть або зателефонуйте — підберемо рішення для кандидата чи роботодавця.": "Scrieți-ne sau sunați-ne. Îi ajutăm atât pe candidați, cât și pe angajatori să găsească soluția potrivită.",
    "Чехія": "Cehia",
    "Україна": "Ucraina",
    "Ви також можете переглянути наші актуальні вакансії на сторінці Facebook.": "Puteți vedea și pe Facebook locurile de muncă disponibile.",
    "Зазвичай відповідаємо в робочий час.": "De obicei răspundem în timpul programului de lucru.",
    "Люди для бізнесу. Робота для людей.": "Personal pentru companii. Locuri de muncă pentru oameni.",
    "Нагору ↑": "Înapoi sus ↑",
    "Працевлаштування та рекрутинг у Чехії": "Locuri de muncă și recrutare în Cehia",
    "Оберіть номер телефону": "Alegeți un număr de telefon",
    "Натисніть на номер, щоб зателефонувати.": "Apăsați pe un număr pentru a suna.",
    "Оберіть номер WhatsApp": "Alegeți un număr de WhatsApp",
    "Оберіть країну. У WhatsApp відкриється контакт або чат — натисніть значок телефону, щоб зателефонувати.": "Alegeți țara. În WhatsApp se va deschide contactul sau conversația. Apăsați pe pictograma telefonului pentru a suna.",
    "Viber — оберіть дію": "Viber: alegeți o acțiune",
    "Telegram — оберіть дію": "Telegram: alegeți o acțiune",
    "Переглянути оголошення про роботу або зателефонувати нам.": "Consultați anunțurile de angajare sau sunați-ne.",
    "📢 Перейти до оголошень": "📢 Vezi anunțurile",
    "Відкрити групу Viber": "Deschide grupul Viber",
    "Відкрити канал Telegram": "Deschide canalul Telegram",
    "☎ Зателефонувати": "☎ Sună-ne",
    "Обрати номер Чехії або України": "Alegeți numărul din Cehia sau din Ucraina",
    "Відкрити меню": "Deschide meniul",
    "Закрити меню": "Închide meniul",
    "Закрити": "Închide",
    "Дізнатися про роботу →": "Află mai multe despre locurile de muncă →",
    "🇨🇿 Чехія": "🇨🇿 Cehia",
    "🇺🇦 Україна": "🇺🇦 Ucraina",
    "RECRUITER EU — робота та персонал у Чехії": "RECRUITER EU: locuri de muncă și recrutare în Cehia",
    "RECRUITER EU — на головну": "RECRUITER EU: pagina principală",
    "Логотип RECRUITER": "Sigla RECRUITER",
    "Головна навігація": "Navigare principală",
    "Команда працівників різних професій у Чехії": "O echipă de lucrători din diferite domenii în Cehia",
    "Переваги": "Avantaje",
    "Далі до розділу про компанію": "Mergi la secțiunea despre companie",
    "Обрати номер WhatsApp для дзвінка": "Alegeți un număr de WhatsApp pentru a suna",
    "Обрати дію Viber": "Alegeți o acțiune în Viber",
    "Обрати дію Telegram": "Alegeți o acțiune în Telegram",
    "Переглянути вакансії RECRUITER EU у Facebook": "Vezi locurile de muncă RECRUITER EU pe Facebook",
    "Зателефонувати RECRUITER EU": "Sună la RECRUITER EU",
    "Готелі та ресторани — дізнатися більше": "Hoteluri și restaurante: află mai multe",
    "Заводи — дізнатися більше": "Fabrici: află mai multe",
    "Склади — дізнатися більше": "Depozite: află mai multe",
    "Будівництво — дізнатися більше": "Construcții: află mai multe",
    "Ферми — дізнатися більше": "Ferme: află mai multe",
    "Лісове господарство — дізнатися більше": "Silvicultură: află mai multe",
    "Автосервіси — дізнатися більше": "Service-uri auto: află mai multe",
    "Піцерії — дізнатися більше": "Pizzerii: află mai multe",
    "Фастфуд — дізнатися більше": "Fast-food: află mai multe",
    "Водії — дізнатися більше": "Șoferi: află mai multe",
    "RECRUITER EU — повернутися нагору": "RECRUITER EU: înapoi sus",
    "Website language": "Limba site-ului",
    "Наші вакансії в соціальних мережах": "Locurile noastre de muncă pe rețelele sociale",
    "Instagram RECRUITER EU — вакансії": "Locuri de muncă RECRUITER EU pe Instagram",
    "TikTok RECRUITER EU — вакансії": "Locuri de muncă RECRUITER EU pe TikTok",
    "Facebook RECRUITER EU — вакансії": "Locuri de muncă RECRUITER EU pe Facebook",
    "Прапор Європейського Союзу": "Drapelul Uniunii Europene",
    "Email": "E-mail"
  };
  const originals = new WeakMap();
  const attrOriginals = new WeakMap();
  const translate = (value, lang) => lang === 'ro' ? (romanian[value] || value) : lang === 'uk' ? value : (translations[value]?.[lang] || value);
  const titleOriginal = document.title;
  const description = document.querySelector('meta[name="description"]');
  const descriptionOriginal = description?.content || '';
  function applyLanguage(lang) {
    if (!['uk','cs','pl','en','ro'].includes(lang)) lang = 'uk';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest('script,style')) continue;
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const source = originals.get(node);
      const core = source.trim();
      if (!core) continue;
      const translated = translate(core, lang);
      node.nodeValue = source.replace(core, translated);
    }
    document.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(el => {
      if (!attrOriginals.has(el)) {
        const orig = {};
        ['aria-label','title','placeholder','alt'].forEach(name => {if(el.hasAttribute(name)) orig[name] = el.getAttribute(name);});
        attrOriginals.set(el, orig);
      }
      for (const [name,value] of Object.entries(attrOriginals.get(el))) el.setAttribute(name, name === 'alt' && lang !== 'ro' ? value : translate(value,lang));
    });
    document.documentElement.lang = lang;
    document.title = translate(titleOriginal, lang);
    if (description) description.content = lang === 'uk' ? descriptionOriginal : ({
      cs:'RECRUITER EU — nabídky práce v Česku a profesionální nábor zaměstnanců.',
      pl:'RECRUITER EU — oferty pracy w Czechach i profesjonalna rekrutacja pracowników.',
      en:'RECRUITER EU — jobs in Czechia and professional recruitment services.',
      ro:'RECRUITER EU — locuri de muncă în Cehia și servicii de recrutare pentru companii.'
    }[lang]);
    document.querySelectorAll('.language-switcher button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    try { localStorage.setItem('recruiter-language', lang); } catch {}
    window.recruiterCurrentLanguage = lang;
  }
  document.querySelectorAll('.language-switcher button').forEach(btn => btn.addEventListener('click', () => {
    const changed = btn.dataset.lang !== window.recruiterCurrentLanguage;
    applyLanguage(btn.dataset.lang);
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
    if (changed) startAtTop();
  }));
  const supportedLanguages = ['uk','cs','pl','en','ro'];
  function preferredLanguage(languages, fallback) {
    return [...languages, fallback]
      .map(value => String(value || '').toLowerCase().split(/[-_]/)[0])
      .find(value => supportedLanguages.includes(value)) || 'uk';
  }
  let requested = null;
  let saved = null;
  try { requested = new URLSearchParams(window.location.search).get('lang'); } catch {}
  try { saved = localStorage.getItem('recruiter-language'); } catch {}
  const initial = supportedLanguages.includes(requested) ? requested
    : supportedLanguages.includes(saved) ? saved
    : preferredLanguage(navigator.languages || [], navigator.language);
  applyLanguage(initial);
})();
