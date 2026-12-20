const menuBtn=document.getElementById("menuBtn");
const navLinks=document.querySelector(".navlinks");
if(menuBtn&&navLinks){menuBtn.addEventListener("click",()=>navLinks.classList.toggle("open"));navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const revealItems=document.querySelectorAll(".section-heading,.skill,.project-card,.cert-card,.about-content,.hero-copy,.hero-art");
revealItems.forEach(el=>{el.style.opacity="0";el.style.transform="translateY(18px)";el.style.transition="opacity .65s ease,transform .65s ease";});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.style.opacity="1";entry.target.style.transform="translateY(0)";observer.unobserve(entry.target);}}),{threshold:.12});
revealItems.forEach(el=>observer.observe(el));
