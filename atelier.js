'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),motionEase='cubic-bezier(.22,.75,.17,1)';
const num=n=>String(n).padStart(2,'0');
const el=(name,cls,txt)=>{const a=document.createElement(name);a.className=cls;if(txt)a.textContent=txt;return a};
let t0=performance.now();
function loader(t){const value=Math.min(100,Math.round((t-t0)/7));$('#intro b').textContent=String(value).padStart(3,'0');if(value<100)requestAnimationFrame(loader)}
requestAnimationFrame(loader);
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true});
function tick(){const d=new Date();$$('.time').forEach(t=>t.textContent=clock.format(d).toLowerCase().replace(/\s/g,''));$('#date').textContent=d.toLocaleDateString('en-GB',{timeZone:'Asia/Kolkata',day:'numeric',month:'long',year:'numeric'}).replace(/ (\d{4})$/,', $1')}
tick();setInterval(tick,15000);
function menu(visible){$('header').classList.toggle('open',visible);$('#menu').setAttribute('aria-expanded',String(visible));$('#menu').textContent=visible?'Close':'Menu'}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const cord=$('#cord'),root=document.documentElement;
function theme(on){root.classList.toggle('dark',on);cord.setAttribute('aria-checked',String(on));try{localStorage.setItem('parth-theme',on?'dark':'light')}catch{}}
try{theme(localStorage.getItem('parth-theme')==='dark')}catch{}
let pull;
cord.onpointerdown=e=>{pull=e.clientY;cord.setPointerCapture(e.pointerId)};
cord.onpointermove=e=>{if(pull===undefined)return;const y=Math.min(86,Math.max(0,e.clientY-pull));cord.style.setProperty('--pull',y+'px')};
cord.onpointerup=cord.onpointercancel=()=>{pull=undefined;cord.style.setProperty('--pull','0px')};
cord.onclick=()=>{
 const on=!root.classList.contains('dark');
 if(!reduce.matches && document.startViewTransition){
   const pos=cord.getBoundingClientRect(),x=pos.left+pos.width/2,y=pos.bottom-22;
   const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
   const change=document.startViewTransition(()=>theme(on));
   change.ready.then(()=>root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:980,easing:'cubic-bezier(.27,.61,.25,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
 }else theme(on);
 if(!reduce.matches)cord.animate([{transform:'translateY(-5px) rotate(0deg)'},{transform:'translateY(-3px) rotate(9deg)'},{transform:'rotate(-5deg)'},{transform:'rotate(2deg)'},{transform:'rotate(0deg)'}],{duration:1160,easing:'ease-out'})};
const roles=['UI/UX Designer','Graphic Designer','3D Artist','Game UI Designer','Motion Designer'];
const paper=$('.turning'),under=$('.under');
$('.rings').innerHTML='<i></i>'.repeat(12);
let role=0,flipping=false;
function drawPage(page,i){page.innerHTML=roles[i]+'<small>'+num(i+1)+' / 05</small>';page.style.fontSize=roles[i].length>15?'10.62cqw':'11.05cqw'}
function ready(){paper.classList.remove('flip');drawPage(paper,role);drawPage(under,(role+1)%5);flipping=false}
ready();
function flip(){
 if(flipping)return;
 flipping=true;role=(role+1)%5;
 if(reduce.matches)return ready();
 // Release the sheet one binding at a time, then curl it up and away.
 const frames=Array.from({length:25},(_,k)=>{
   const edge=['0% 0%'];
   for(let i=0;i<12;i++){
     const x=(4.4+i*8.29),cut=Math.max(0,Math.min(1,k-i-1));
     for(const [dx,dy] of [[-1.6,1],[-.94,6],[-.3,5],[.2,10],[.75,7],[1.47,2]])
       edge.push((x+dx)+'% '+(cut*dy)+'%');
   }
   const t=k/24,peel=Math.min(1,t*2),lift=Math.max(0,t*2-1);
   return {clipPath:'polygon('+edge.join(',')+',100% 0%,100% 100%,0% 100%)',
    transform:'translate3d('+(-6*lift)+'%,'+(4*peel-146*lift*lift)+'%,2px) rotateZ('+(-1.8*peel+9*lift)+'deg) rotateX('+(-24*peel-46*lift)+'deg)',
    opacity:Math.min(1,4*(1-t))};
 });
 paper.classList.add('tearing');
 const leaf=paper.animate(frames,{duration:970,easing:'cubic-bezier(.37,.07,.57,.99)'});
 leaf.onfinish=leaf.oncancel=()=>{paper.classList.remove('tearing');ready()};
}
$('#pad').onclick=flip;
setInterval(()=>{if(!document.hidden&&!reduce.matches&&scrollY<innerHeight*.8&&!$('dialog[open]'))flip()},3150);
const rooms=[
 ['UI/UX Design','UI/UX<br>Designer','#20304b',['UI/UX'],'Mobile apps, websites and prototypes',['Shopping and ordering flows','Automotive landing pages','Banking and account screens']],
 ['Game UI Design','Game UI<br>Designer','#4c333f',['Game UI'],'Play screens and visual identities',['Reward screens','Game logos','Start menus and controls']],
 ['3D & Motion','3D & Motion<br>Artist','#7c866e',['3D','Motion'],'Models, lighting and animation',['Interior scenes','Automotive lighting','Product motion graphics']],
 ['Graphic Design','Graphic<br>Designer','#aa542a',['Graphics'],'Identity, packaging and campaigns',['Brand identity and stationery','Packaging and posters','Social campaigns']],
 ['All projects','All projects','',['Graphics','UI/UX','Game UI','3D','Motion'],'The full collection from Behance',[]]
];
const idsFor=i=>projects.filter(p=>rooms[i][3].includes(p.cat)).map(p=>p.id);
const room=$('#room'),card=$('#card'),hire=$('#hire');
function closeable(d){d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(d===card||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})}
closeable(card);closeable(hire);
rooms.slice(0,4).forEach(([name,caption,color,cats,subtitle,list],i)=>{
 const door=el('button','portal'),ids=idsFor(i);
 door.style.setProperty('--paint',color);door.dataset.room=i;door.setAttribute('aria-label','Open '+name+' door');
 const numbers=['01','02','03','04'], finishes=['jade','arcade','orbit','printshop'];
 door.classList.add(finishes[i]);
 door.innerHTML='<span class="case"><span class="opening"><img alt="" loading="lazy" src="'+projects[ids[0]].src+'"></span><span class="door"><span class="inlay"><img src="assets/'+finishes[i]+'.svg" alt=""></span><i class="pull"></i><i class="key"></i></span></span><span class="plaque"><small>'+numbers[i]+'</small><strong>'+name+'</strong><span>'+num(ids.length)+' projects</span></span><span class="peek">'+list.join(' · ')+'</span>';
  $('#hall').append(door);
 $('.stats').innerHTML+='<span>'+name+'<em>'+'◆'.repeat(ids.length)+'</em>'+num(ids.length)+'</span>';
});
const rows=[
 [['Mobile experiences',[0,16,19],'From choosing a cinema seat to finding a pair of shoes, each app focuses on a different decision.','#242124'],['On the road',[9,14,12],'Product pages for vehicles and technology, with bold imagery and minimal controls.','#243645'],['Everyday interfaces',[13,25,26,22],'Streaming, ordering, file management and signing in. Four studies in navigation and information hierarchy.','#593e37']],
 [['Game screens',[10,11,8],'A reward screen, a start menu and a game identity. Colour and scale help the player spot what to do next.','#38254c']],
 [['Light and space',[1,5,2],'An isometric gaming room, a daylit interior and a keyboard model. Each scene explores a different surface and light source.','#24212c'],['Automotive scenes',[3,4,6],'Three settings for cars, from a studio lighting study to a moving shot on a desert road.','#162839'],['Product in motion',[7],'A sneaker animation built around changes in scale, angle and pace.','#573532']],
 [['Brand identities',[23,21,20],'Drinks, stationery and product imagery, with a different approach to colour and typography for each brand.','#262327'],['Campaign artwork',[17,15,18],'Posters and product launch graphics that use the silhouette of a shoe or a vehicle to frame the headline.','#55372e'],['Social graphics',[24,27],'Small-format digital campaigns with a clear order for the headline, image and call to action.','#243633']]
];
let opening=false;
function showRoom(i){
 $('#roomTitle').textContent=rooms[i][0];$('.roomhead p').textContent=rooms[i][4]+'. Select a print to see the project and its design notes.';
 const prints=$('#prints');prints.replaceChildren();
 const selection=i===4?rows.flat():rows[i],all=selection.flatMap(s=>s[1]);
 selection.forEach(([name,ids,desc,shade],k)=>{
 const section=el('section','printset');section.style.setProperty('--shade',shade);
 section.innerHTML='<div class="printhead"><div><small>'+num(k+1)+' &nbsp;·&nbsp; '+rooms[i][0]+'</small><h3>'+name+'</h3></div><p>'+desc+'</p></div>';
 for(let j=0;j<ids.length;j+=3){
  const line=el('div','line');
  ids.slice(j,j+3).forEach((id,n)=>{
   const p=projects[id],button=el('button','print');button.style.setProperty('--r',[1.2,-1.5,.5][n]+'deg');
   button.innerHTML='<img alt="" loading="lazy" src="'+p.src+'"><span>'+p.name+'</span>';button.onclick=()=>openProject(id,all,button);line.append(button)
  });section.append(line)
 }prints.append(section);
 });
 const next=(i+1)%4;$('#nextroom').textContent=rooms[next][0]+' →';$('#nextroom').onclick=()=>showRoom(next);
 if(!room.open)room.showModal();room.scrollTop=0;$('.return').focus({preventScroll:true});
}
$$('[data-room]').forEach(button=>button.onclick=()=>{
 if(opening)return;const i=Number(button.dataset.room);
 if(button.classList.contains('portal')&&!reduce.matches){
 opening=true;button.classList.add('enter');setTimeout(()=>{showRoom(i);opening=false;button.classList.remove('enter')},740)
 }else showRoom(i)
});
$$('.return').forEach(b=>b.onclick=()=>{room.close();location.hash='work';$('#work').scrollIntoView()});
const foil=$('#foil'), switchScreen=$('#switchScreen');
function switchView(tools){
 foil.classList.toggle('flipped',tools);
 switchScreen.textContent=tools?'Show my projects':'Show my toolkit';
 foil.setAttribute('aria-label',switchScreen.textContent);
}
$$('.profile,[data-card]').forEach(b=>b.onclick=()=>{switchView(false);card.showModal()});
foil.onclick=switchScreen.onclick=()=>switchView(!foil.classList.contains('flipped'));
const events=[
 ['2026','2026 — Present','Freelance Graphic Designer','Independent · Surat, India','I work directly with clients on logos, social media graphics and campaign artwork. I adapt each design for the screens and print formats where people will see it.'],
 ['2025','2024 — 2025','UI & 3D Graphic Designer','Tomato Technologies','I designed interfaces and 3D graphics for digital projects and carried the same visual identity into posters and flyers.'],
 ['2024','2024','UI/UX Design Training','Z Point Infotect','My interface work includes user flows, interactive prototypes and UI animation in Figma.'],
 ['2023','2023','Diploma in Mechanical Engineering','N. G. Patel Polytechnic','Before moving into visual design, I studied mechanical engineering.'],
 ['2019','2019','Secondary School','S.B.E.M. Mota','']
];
events.forEach(([year,date,title,org,body])=>{
 const a=el('article','');a.innerHTML='<small>'+date+'</small><h3>'+title+'</h3><strong>'+org+'</strong>'+(body?'<p>'+body+'</p>':'');$('.timeline').append(a)
});
$('.year').innerHTML=('<span>'+Array.from('0123456789',d=>'<b>'+d+'</b>').join('')+'</span>').repeat(4);
const articles=$$('.timeline article'),dial=$('.dial'),digits=$$('.year span');
let active=-1,scheduled=false;
function scrollUpdate(){
 scheduled=false;const y=scrollY,h=innerHeight;
 $('header').classList.toggle('fixed',y>20);$('.up').classList.toggle('visible',y>h*.6);
 const stacked=getComputedStyle($('#about')).display==='block';
 const target=stacked?dial.offsetHeight+(h-dial.offsetHeight)*.30:h*.42;
 const index=articles.reduce((acc,item,i)=>item.getBoundingClientRect().top<=target+16?i:acc,0);
 if(index===active)return;
 active=index;
 $('#about').dataset.year=events[index][0];
 articles.forEach((a,i)=>a.classList.toggle('on',i===index));
 digits.forEach((span,i)=>span.style.transform='translateY(-'+events[index][0][i]*100+'%)');
 $('.stamp').textContent=events[index][1];$('.dial .progress span').textContent=num(index+1)+' / 05';
 $('.dial .progress').style.setProperty('--value',(index+1)*20+'%');
}
function update(){if(!scheduled){scheduled=true;requestAnimationFrame(scrollUpdate)}}
addEventListener('scroll',update,{passive:true});addEventListener('resize',()=>{menu(false);update()});scrollUpdate();

const questions=[
 ['What do you need?',['App or website UI/UX','Brand or graphic design','3D modelling and rendering','Game UI design','Motion graphics','Something else']],
 ['What’s your budget?',['I have a budget in mind','I’d like an estimate','Still deciding']],
 ['When would you like to start?',['As soon as possible','Within a month','In 1 to 3 months','I’m flexible']],
 ['Who is this for?',['An established business','A startup','An agency','A personal project']],
 ['How can I reach you?',[]]
];
let q=0,answers={};
const form=$('#hire form'),fields=$('#fields');
function renderForm(){
 form.hidden=false;$('#draft').hidden=true;
 $('#hire .progress span').textContent=(q+1)+' of 5';
 $('#hire .progress').style.setProperty('--value',(q+1)*20+'%');
 $('#prev').hidden=!q;$('#hire [type=submit]').innerHTML=q===4?'Write email <i>↗</i>':'Next <i>↗</i>';
 const [title,choices]=questions[q];
 fields.innerHTML='<h3 tabindex="-1">'+title+'</h3>';
 if(q<4){
 choices.forEach((value,i)=>{
  const label=el('label','');const radio=el('input','');radio.type='radio';radio.name='q'+q;radio.value=value;radio.required=true;radio.checked=answers[radio.name]===value;label.append(radio,value);fields.append(label);
 });
 if(q===1){
 const budget=el('input','');budget.type='text';budget.name='amount';budget.maxLength=60;budget.placeholder='Amount and currency, e.g. ₹15,000';budget.setAttribute('aria-label','Budget amount and currency');
 const toggle=()=>{budget.hidden=fields.querySelector('input:checked')?.value!==choices[0];budget.required=!budget.hidden};
 fields.append(budget);fields.onchange=toggle;toggle();
 }else fields.onchange=null;
 }else{
 fields.innerHTML+='<input name="client" autocomplete="name" required placeholder="Your name" aria-label="Your name" maxlength="80"><input name="email" type="email" autocomplete="email" required placeholder="Your email" aria-label="Your email" maxlength="120"><input name="phone" autocomplete="tel" type="tel" maxlength="30" placeholder="Phone (optional)" aria-label="Phone"><input name="company" maxlength="80" placeholder="Company or website (optional)" aria-label="Company or website"><textarea name="description" placeholder="About the project" aria-label="About the project" maxlength="850" required></textarea>';
 }
 for(const input of fields.querySelectorAll('input:not([type=radio]),textarea'))input.value=answers[input.name]||'';
 hire.scrollTop=0;fields.querySelector('h3').focus({preventScroll:true})
}
$$('[data-hire]').forEach(b=>b.onclick=()=>{hire.showModal();renderForm()});
function remember(){Object.assign(answers,Object.fromEntries(new FormData(form)))}
$('#prev').onclick=()=>{remember();q=Math.max(0,q-1);renderForm()};
$('#edit').onclick=renderForm;
form.onsubmit=e=>{
 e.preventDefault();remember();
 if(q<4){q++;renderForm();return}
 const a=answers;
 const body=['Hi Parth,','',a.description,'','Project: '+a.q0,'Budget: '+(a.q1===questions[1][1][0]?a.amount:a.q1),'Start: '+a.q2,'For: '+a.q3,a.company?'Company: '+a.company:'','',a.client,a.email,a.phone].join('\n');
 const url='mailto:Patel2001Parth@gmail.com?subject='+encodeURIComponent('Project enquiry — '+a.q0)+'&body='+encodeURIComponent(body);
 $('#resend').href=url;$('#draft textarea').value=body;form.hidden=true;$('#draft').hidden=false;hire.scrollTop=0;location.href=url;
};
