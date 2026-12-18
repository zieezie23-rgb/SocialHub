const platforms=[
 {id:"instagram_kasihinfo",name:"Instagram · kasihinfo.mase",type:"Akun Profesional",symbol:"◎",color:"#e75b91",hint:"Meta Graph API"},
 {id:"instagram_byzie",name:"Instagram · _by_zie_",type:"Akun Profesional",symbol:"◎",color:"#e75b91",hint:"Meta Graph API"},
 {id:"threads",name:"Threads",type:"Threads profile",symbol:"@",color:"#b7c2d8",hint:"Threads API"},
 {id:"youtube",name:"YouTube",type:"Channel",symbol:"▶",color:"#ff5968",hint:"YouTube Data API"},
 {id:"tiktok",name:"TikTok",type:"Creator account",symbol:"♪",color:"#f3f5fa",hint:"TikTok for Developers"}
];
const grid=document.getElementById("platformGrid");
const state=JSON.parse(localStorage.getItem("socialhub-state")||"{}");
function render(){
 grid.innerHTML=platforms.map(p=>{const connected=!!state[p.id];return `<article class="platform"><div class="platform-top"><div class="platform-logo" style="background:${p.color}18;color:${p.color}">${p.symbol}</div><div><h3>${p.name}</h3><span class="kind">${p.type}</span></div></div><div class="status">${connected?"● Konfigurasi tersimpan":"○ Belum terhubung"}</div><button data-platform="${p.id}">${connected?"Lihat konfigurasi":"Siapkan koneksi"}</button></article>`}).join("");
 document.querySelectorAll("[data-platform]").forEach(b=>b.addEventListener("click",()=>connect(b.dataset.platform)));
 document.getElementById("connected").textContent=`${platforms.filter(p=>state[p.id]).length}/5`;
}
function connect(id){
 const p=platforms.find(x=>x.id===id);
 toast(`Integrasi ${p.name} belum diaktifkan. Konfigurasi OAuth/API perlu disiapkan terlebih dahulu.`);
}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),3200)}
document.getElementById("today").textContent=new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"short",year:"numeric"}).format(new Date());
document.getElementById("refreshBtn").addEventListener("click",()=>toast("Belum ada koneksi API aktif. Hubungkan platform untuk sinkronisasi otomatis."));
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
