const translations = {
en: {
navCompany:"Company",navProducts:"Products",navPrinciples:"Principles",navContact:"Contact",letsTalk:"Let’s talk",productFamily:"AN OXVEN PRODUCT",contactLink:"A direct line is coming soon.",
heroEyebrow:"INDEPENDENT TECHNOLOGY COMPANY",heroKicker:"Ideas deserve thoughtful engineering.",heroTitle:"Technology<br>that moves <em>life forward.</em>",heroCopy:"We build a connected ecosystem of digital products — each with its own purpose, united by one ambition.",heroSide:"BUILT AROUND WHAT MATTERS",ecosystemLabel:"THE OXVEN ECOSYSTEM",ecosystemAI:"Intelligence",ecosystemMessenger:"Connection",ecosystemMusic:"Expression",
labelCompany:"01 / THE COMPANY",introTitle:"One vision.<br><em>Many possibilities.</em>",introText:"OXVEN is an independent technology company building a family of digital products. We bring technology, design and product thinking together to create experiences that work better as part of a bigger picture.",introText2:"Each product has a distinct role. Together, they reflect one belief: technology should be useful, accessible and made around real human needs.",
labelProducts:"02 / OUR WORK",productsTitle:"A growing<br><em>product universe.</em>",productsLead:"Different products. Shared standards. One growing ecosystem designed to make everyday digital life better.",aiDesc:"Research and development in local, multilingual artificial intelligence.",messengerDesc:"A communication experience designed around people and their conversations.",musicDesc:"A considered music-listening experience and product exploration.",inDevelopment:"IN DEVELOPMENT",portfolioNote:"Product names and development status are presented for portfolio context. Availability may vary.",
labelPrinciples:"03 / WHAT GUIDES US",principlesTitle:"Built with care.<br><em>Made to matter.</em>",principle1Title:"Ownership",principle1Text:"We take responsibility for the products and experiences we create.",principle2Title:"Clarity",principle2Text:"We make deliberate decisions and keep the experience understandable.",principle3Title:"Craft",principle3Text:"We care about the details, from the first interaction to the underlying system.",principle4Title:"Continuity",principle4Text:"We build for steady improvement, not short-lived attention.",
labelContact:"04 / GET IN TOUCH",contactKicker:"HAVE A QUESTION OR AN IDEA?",contactTitle:"Let's make<br><em>something matter.</em>",contactNote:"Contact details will be published here soon.",footerCopy:"Independent technology company.",backTop:"BACK TO TOP ↑"
},
ru: {
navCompany:"Компания",navProducts:"Продукты",navPrinciples:"Принципы",navContact:"Контакты",letsTalk:"Связаться",productFamily:"ПРОДУКТ OXVEN",contactLink:"Скоро здесь появится канал связи.",
heroEyebrow:"НЕЗАВИСИМАЯ ТЕХНОЛОГИЧЕСКАЯ КОМПАНИЯ",heroKicker:"Хорошие идеи заслуживают продуманной инженерии.",heroTitle:"Технологии,<br>которые меняют <em>жизнь.</em>",heroCopy:"Мы создаём единую экосистему цифровых продуктов — у каждого своё назначение, но всех объединяет общая идея.",heroSide:"СОСРЕДОТОЧЕНЫ НА ГЛАВНОМ",ecosystemLabel:"ЭКОСИСТЕМА OXVEN",ecosystemAI:"Интеллект",ecosystemMessenger:"Общение",ecosystemMusic:"Впечатления",
labelCompany:"01 / О КОМПАНИИ",introTitle:"Единое видение.<br><em>Много возможностей.</em>",introText:"OXVEN — независимая технологическая компания, которая создаёт собственную линейку цифровых продуктов. Мы объединяем технологии, дизайн и продуктовое мышление, чтобы создавать решения, которые становятся частью единой экосистемы.",introText2:"У каждого продукта своя задача. Вместе они воплощают нашу идею: технологии должны быть полезными, доступными и созданными вокруг реальных потребностей людей.",
labelProducts:"02 / НАШИ ПРОЕКТЫ",productsTitle:"Растущая<br><em>экосистема продуктов.</em>",productsLead:"Разные продукты. Общие стандарты. Растущая экосистема, которая делает цифровую жизнь удобнее.",aiDesc:"Исследования и разработка локального многоязычного искусственного интеллекта.",messengerDesc:"Коммуникационный продукт, в центре которого — люди и их общение.",musicDesc:"Развитие продуманного музыкального опыта и цифрового продукта.",inDevelopment:"В РАЗРАБОТКЕ",portfolioNote:"Названия и статусы проектов приведены для знакомства с портфелем. Доступность продуктов может отличаться.",
labelPrinciples:"03 / НАШИ ПРИНЦИПЫ",principlesTitle:"Создаём с заботой.<br><em>Делаем значимым.</em>",principle1Title:"Ответственность",principle1Text:"Мы отвечаем за продукты и пользовательский опыт, которые создаём.",principle2Title:"Ясность",principle2Text:"Принимаем осознанные решения и делаем взаимодействие понятным.",principle3Title:"Мастерство",principle3Text:"Внимательны к деталям — от первого касания до внутренней архитектуры.",principle4Title:"Развитие",principle4Text:"Создаём продукты для последовательного улучшения, а не мимолётного внимания.",
labelContact:"04 / КОНТАКТЫ",contactKicker:"ЕСТЬ ВОПРОС ИЛИ ИДЕЯ?",contactTitle:"Давайте создадим<br><em>что-то значимое.</em>",contactNote:"Контактная информация появится здесь в ближайшее время.",footerCopy:"Независимая технологическая компания.",backTop:"НАВЕРХ ↑"
}
};
let language = "en";
const switcher = document.querySelector(".language-switch");
function setLanguage(next) {
 language = next;
 document.documentElement.lang = next;
 document.querySelectorAll("[data-i18n]").forEach(el => { const key=el.dataset.i18n; if(translations[next][key]) el.textContent=translations[next][key]; });
 document.querySelectorAll("[data-i18n-html]").forEach(el => { const key=el.dataset.i18nHtml; if(translations[next][key]) el.innerHTML=translations[next][key]; });
 document.querySelector(".lang-current").textContent=next.toUpperCase();
 document.querySelector(".lang-other").textContent=next==="en"?"RU":"EN";
 switcher.setAttribute("aria-label",next==="en"?"Переключить на русский":"Switch to English");
 document.title=next==="en"?"OXVEN — Independent Technology Company":"OXVEN — Независимая технологическая компания";
}
switcher.addEventListener("click",()=>setLanguage(language==="en"?"ru":"en"));
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton.addEventListener("click",()=>{const open=menuButton.getAttribute("aria-expanded")==="true";menuButton.setAttribute("aria-expanded",String(!open));nav.classList.toggle("is-open",!open);menuButton.setAttribute("aria-label",open?"Open menu":"Close menu");});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("is-open");menuButton.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
setLanguage("en");

const themeButton=document.querySelector(".theme-switch");
function applyTheme(theme){
 document.body.dataset.theme=theme;
 const dark=theme==="dark";
 themeButton.querySelector(".theme-label").textContent=dark?"LIGHT":"DARK";
 themeButton.querySelector(".theme-icon").textContent=dark?"☼":"◐";
 themeButton.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");
 document.querySelector('meta[name="theme-color"]').setAttribute("content",dark?"#201b1a":"#f6f1e9");
}
const savedTheme=localStorage.getItem("oxven-theme");
applyTheme(savedTheme==="dark"?"dark":"light");
themeButton.addEventListener("click",()=>{
 const next=document.body.dataset.theme==="dark"?"light":"dark";
 localStorage.setItem("oxven-theme",next);
 applyTheme(next);
});
