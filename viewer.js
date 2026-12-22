const dialog=$('#detail'),spread=$('.spread'),picture=$('.picture');
let group=[],current=0,lastFocus;
function zoom(on){spread.classList.toggle('zoom',on);picture.setAttribute('aria-pressed',String(on));picture.setAttribute('aria-label',on?'Fit artwork':'Enlarge artwork')}
function showProject(dir=0){
 zoom(false);const p=projects[group[current]];
 $('.project-count').textContent=(current+1)+' / '+group.length;
 $('.category').textContent=p.kind;
 $('#project-name').textContent=p.name;$('.overview').textContent=p.desc;$('.notes').textContent=p.detail;
 $('.picture img').src=p.src;$('.picture img').alt=p.title;
 $('.original').href=p.url;$('.original').textContent=p.cat==='Motion'?'Watch on Behance':p.id===0?'See prototype on Behance':'View project on Behance';
 dialog.scrollTop=0;
 if(dir&&!reduce.matches)spread.animate([{opacity:.15,transform:'translateX('+dir*38+'px)'},{opacity:1,transform:'none'}],{duration:430,easing:motionEase});
}
function openProject(id,ids,opener){
 group=ids;current=ids.indexOf(id);lastFocus=opener;showProject();dialog.showModal();$('.close').focus({preventScroll:true})
}
function change(n){current=(current+n+group.length)%group.length;showProject(n)}
$('.close').onclick=()=>dialog.close();$('.previous-project').onclick=()=>change(-1);$('.next-project').onclick=()=>change(1);
picture.onclick=()=>zoom(!spread.classList.contains('zoom'));
dialog.onclose=()=>lastFocus?.focus({preventScroll:true});
dialog.oncancel=e=>{if(spread.classList.contains('zoom')){e.preventDefault();zoom(false)}};
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 const n=e.key==='ArrowLeft'?-1:1;
 if(dialog.open){e.preventDefault();change(n)}
});
let touch;
picture.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
picture.addEventListener('touchend',e=>{if(!touch||spread.classList.contains('zoom'))return;const pt=e.changedTouches[0],dx=touch.clientX-pt.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(touch.clientY-pt.clientY)*1.6){if(e.cancelable)e.preventDefault();change(Math.sign(dx))}touch=null});
