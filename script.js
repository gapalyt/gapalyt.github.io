const root=document.documentElement,themeBtn=document.querySelector('#theme'),canvas=document.querySelector('canvas')
function draw(){
 if(!canvas)return
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(3,devicePixelRatio)
 canvas.width=w*d;canvas.height=h*d
 const c=canvas.getContext('2d')
 c.scale(w*d/700,h*d/480)
 const dark=root.classList.contains('dark')
 for(let j=0;j<65;j++)for(let i=0;i<109;i++){
 const u=i/108,v=j/64,x=20+u*590+v*80,
 y=250+145*v-175*Math.exp(-(((u-.68+.21*v)/.21)**2))*Math.cos(v*2.3)-85*Math.sin(u*7+v*4-.5)-100*u
 const a=Math.min(1,u*6,(1-u)*8,v*9,(1-v)*12)*(.48+.52*Math.sin(u*4)**2)
 c.fillStyle=dark?'rgba(107,165,255,'+a+')':'rgba(29,95,255,'+a+')'
 c.beginPath();c.arc(x,y,1.05+v*.98,0,7);c.fill()
 }
}
function apply(dark){
 root.classList.toggle('dark',dark)
 themeBtn.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">'+(dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>':'<path d="M21 14A9 9 0 0 1 10 3a8 8 0 0 0 11 11Z"/>')+'</svg>'
 draw()
}
apply(false)
try{apply(localStorage.theme==='dark')}catch{}
themeBtn.onclick=()=>{apply(!root.classList.contains('dark'));try{localStorage.theme=root.className}catch{}}
window.addEventListener('resize',draw)
const modal=document.querySelector('dialog')
modal.onclick=()=>modal.close()
document.querySelectorAll('article img').forEach((img,i)=>{
 img.alt=img.closest('figure')?.querySelector('figcaption')?.textContent||document.title+' 자료 '+(i+1)
 img.tabIndex=0
 img.onclick=e=>{e.preventDefault();modal.querySelector('img').src=img.src;modal.showModal()}
 img.onkeydown=e=>{if(e.key==='Enter')img.click()}
})
