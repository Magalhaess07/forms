// ENTRAR NO CONVITE
document.getElementById("enterBtn").addEventListener("click", () => {
  document.getElementById("home").style.display = "none";
  document.getElementById("timeline").classList.remove("hidden");
});

// MENU SUAVE
document.querySelectorAll(".page-nav a").forEach(link=>{
  link.addEventListener("click", e=>{
    e.preventDefault();
    const destino = document.querySelector(link.getAttribute("href"));
    destino.classList.remove("hidden");
    destino.scrollIntoView({behavior:"smooth"});
  });
});

// CONTADOR
function startCountdown(){
  const alvo = new Date("Dec 20, 2025 19:00:00").getTime();
  const div = document.getElementById("contador");

  setInterval(()=>{
    const now = Date.now();
    let diff = alvo - now;

    if(diff<=0){
      div.innerHTML = "🎉 Chegou o grande dia!";
      return;
    }

    let d = Math.floor(diff/(1000*60*60*24));
    let h = Math.floor(diff%(1000*60*60*24)/(1000*60*60));
    let m = Math.floor(diff%(1000*60*60)/(1000*60));
    let s = Math.floor(diff%(1000*60)/1000);

    div.textContent = `${d}d ${h}h ${m}m ${s}s`;
  },1000);
}
startCountdown();

// CARROSSEL
let track = document.querySelector(".carousel-track");
let imgs = document.querySelectorAll(".carousel img");
let index = 0;

document.getElementById("nextBtn").onclick = ()=>{
  index = (index + 1) % imgs.length;
  track.style.transform = `translateX(-${index * 100}%)`;
}

document.getElementById("prevBtn").onclick = ()=>{
  index = (index - 1 + imgs.length) % imgs.length;
  track.style.transform = `translateX(-${index * 100}%)`;
}