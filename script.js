const menuBtn=document.querySelector(".menu-btn"),navLinks=document.querySelector(".nav-links");
menuBtn.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuBtn.setAttribute("aria-expanded",open)});
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));

document.querySelectorAll(".faq-q").forEach(q=>q.addEventListener("click",()=>{
  const answer=q.nextElementSibling;
  const open=answer.classList.toggle("open");
  q.querySelector("span").textContent=open?"−":"+";
}));

const form=document.getElementById("bookingForm"),toast=document.getElementById("toast");
form.addEventListener("submit",e=>{
  e.preventDefault();
  toast.classList.add("show");
  form.reset();
  setTimeout(()=>toast.classList.remove("show"),4500);
});
document.getElementById("year").textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.style.opacity="1";entry.target.style.transform="translateY(0)";observer.unobserve(entry.target)}
  })
},{threshold:.12});
document.querySelectorAll(".service-card,.why-grid>div,.steps>div,.review-grid blockquote,.gallery-grid img").forEach(el=>{
  el.style.opacity="0";el.style.transform="translateY(18px)";el.style.transition="opacity .65s ease, transform .65s ease";
  observer.observe(el);
});
