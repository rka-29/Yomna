// SPLASH
const splash=document.getElementById('splash');
if(splash){
document.body.style.overflow='hidden';
window.addEventListener('load',()=>{
setTimeout(()=>{
splash.classList.add('is-hidden');
document.body.style.overflow='';
},2600);
});
}

// NAV SCROLL
const nav=document.getElementById('nav');
if(nav){
window.addEventListener('scroll',()=>{
nav.classList.toggle('scrolled',window.scrollY>20);
});
}

// MOBILE MENU
const navToggle=document.getElementById('navToggle');
const navLinks=document.getElementById('navLinks');
if(navToggle&&navLinks){
navToggle.addEventListener('click',()=>{
navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link=>{
link.addEventListener('click',()=>{
navLinks.classList.remove('open');
});
});
}

// FAQ
document.querySelectorAll('.faq-item').forEach(item=>{
const button=item.querySelector('.faq-q');
const answer=item.querySelector('.faq-a');
if(!button||!answer)return;

button.addEventListener('click',()=>{
const isOpen=item.classList.contains('open');

document.querySelectorAll('.faq-item').forEach(otherItem=>{
otherItem.classList.remove('open');
const otherAnswer=otherItem.querySelector('.faq-a');
if(otherAnswer){
otherAnswer.style.maxHeight=null;
}
});

if(!isOpen){
item.classList.add('open');
answer.style.maxHeight=answer.scrollHeight+'px';
}
});
});

// GENERAL REVEAL ON SCROLL
const revealTargets=document.querySelectorAll('.feature-card,.tl-item,.price-card');

revealTargets.forEach(element=>{
element.style.opacity='0';
element.style.transform='translateY(18px)';
element.style.transition='opacity .65s ease,transform .65s ease';
});

if('IntersectionObserver' in window){
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.style.opacity='1';
entry.target.style.transform='translateY(0)';
observer.unobserve(entry.target);
}
});
},{threshold:.12});

revealTargets.forEach(element=>{
observer.observe(element);
});
}else{
revealTargets.forEach(element=>{
element.style.opacity='1';
element.style.transform='translateY(0)';
});
}

// INTEGRATIONS ANIMATION
const integrationsSection=document.querySelector('.integrations');

if(integrationsSection){
const integrationsObserver=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
integrationsSection.classList.add('animate-integrations');
integrationsObserver.unobserve(integrationsSection);
}
});
},{threshold:.28});

integrationsObserver.observe(integrationsSection);
}

// LANGUAGE TOGGLE
const translatableEls=document.querySelectorAll('[data-ar]');
const langToggle=document.getElementById('langToggle');
const titles={ar:'يومنا — وضوح ليومك',en:'Yomna — Clarity for your day'};
const menuLabels={ar:'فتح القائمة',en:'Open menu'};

function applyLang(lang){
document.documentElement.lang=lang;
document.documentElement.dir=lang==='ar'?'rtl':'ltr';
document.title=titles[lang];

translatableEls.forEach(el=>{
const value=lang==='ar'?el.dataset.ar:el.dataset.en;
if(value!==undefined){
el.textContent=value;
}
});

const placeholderEls=document.querySelectorAll('[data-ar-placeholder]');
placeholderEls.forEach(el=>{
const value=lang==='ar'?el.dataset.arPlaceholder:el.dataset.enPlaceholder;
if(value!==undefined){
el.setAttribute('placeholder',value);
}
});

if(navToggle){
navToggle.setAttribute('aria-label',menuLabels[lang]);
}
if(langToggle){
const langLabel=langToggle.querySelector('.lang-label');
if(langLabel){
langLabel.textContent=lang==='ar'?'EN':'AR';
}
langToggle.setAttribute('aria-label',lang==='ar'?'Switch to English':'التبديل إلى العربية');
}

try{
window.localStorage.setItem('yomna-lang',lang);
}catch(e){}
}

let currentLang='en';
try{
const saved=window.localStorage.getItem('yomna-lang');
if(saved==='ar'||saved==='en'){
currentLang=saved;
}
}catch(e){}

applyLang(currentLang);

if(langToggle){
langToggle.addEventListener('click',()=>{
langToggle.classList.add('spin');
const langLabel=langToggle.querySelector('.lang-label');
if(langLabel){
langLabel.classList.add('flip');
setTimeout(()=>{langLabel.classList.remove('flip');},500);
}
setTimeout(()=>{langToggle.classList.remove('spin');},650);
currentLang=currentLang==='ar'?'en':'ar';
applyLang(currentLang);
});
}

// THEME TOGGLE
const themeToggle=document.getElementById('themeToggle');
const themeAriaLabels={light:'Switch to dark mode',dark:'Switch to light mode'};

function applyTheme(theme){
document.documentElement.setAttribute('data-theme',theme);
if(themeToggle){
themeToggle.setAttribute('data-theme',theme);
themeToggle.setAttribute('aria-label',themeAriaLabels[theme]);
}
try{
window.localStorage.setItem('yomna-theme',theme);
}catch(e){}
}

let currentTheme='light';
try{
const savedTheme=window.localStorage.getItem('yomna-theme');
if(savedTheme==='light'||savedTheme==='dark'){
currentTheme=savedTheme;
}
}catch(e){}

applyTheme(currentTheme);

if(themeToggle){
themeToggle.addEventListener('click',()=>{
themeToggle.classList.add('pulse');
setTimeout(()=>{themeToggle.classList.remove('pulse');},400);
currentTheme=currentTheme==='light'?'dark':'light';
applyTheme(currentTheme);
});
}

// WAITLIST FORM
const waitlistBtn=document.getElementById('waitlistBtn');
const waitlistEmail=document.getElementById('waitlistEmail');
if(waitlistBtn&&waitlistEmail){
waitlistBtn.addEventListener('click',()=>{
const email=waitlistEmail.value.trim();
const isValid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
if(!isValid){
waitlistEmail.focus();
return;
}
waitlistEmail.value='';
waitlistBtn.querySelector('span:last-child').textContent=
currentLang==='ar'?'تم الانضمام ✓':'You\'re on the list ✓';
setTimeout(()=>{
waitlistBtn.querySelector('span:last-child').textContent=
currentLang==='ar'?'انضم لقائمة الانتظار':'Join Waitlist';
},2500);
});
}

// CONTACT FORM
const contactSubmit=document.getElementById('contactSubmit');
if(contactSubmit){
contactSubmit.addEventListener('click',()=>{
const fields=document.querySelectorAll('.contact-field input,.contact-field textarea');
let allFilled=true;
fields.forEach(field=>{
if(!field.value.trim()){
allFilled=false;
field.focus();
}
});
if(!allFilled)return;
const label=contactSubmit.querySelector('span');
if(label){
label.textContent=currentLang==='ar'?'تم الإرسال ✓':'Message Sent ✓';
}
fields.forEach(field=>{field.value='';});
setTimeout(()=>{
if(label){
label.textContent=currentLang==='ar'?'إرسال الرسالة':'Send Message';
}
},2500);
});
}