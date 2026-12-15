'use strict';
const $=id=>document.getElementById(id);
const stock=$('stock');
function renderDecision(){
 const ids=['stock','on-order','demand','lead-time'];
 const inputs=ids.map($),values=inputs.map(x=>Number(x.value));
 const valid=inputs.every((x,i)=>x.value!==''&&x.validity.valid&&Number.isFinite(values[i]));
 inputs.forEach(x=>x.setAttribute('aria-invalid',String(!x.validity.valid||x.value==='')));
 $('scenario-error').textContent=valid?'':'Use whole numbers within the displayed input limits.';
 if(!valid){$('decision-tag').textContent='Check scenario inputs';$('order-result').textContent='—';$('decision-explanation').textContent='Enter valid assumptions to calculate a recommendation.';return;}
 const [onHand,onOrder,demand,lead]=values,position=onHand+onOrder,trigger=demand*lead+12,target=demand*(lead+7)+12;
 const order=demand>0&&position<=trigger?Math.ceil(Math.max(0,target-position)/6)*6:0;
 $('stock-value').textContent=onHand+' units';$('decision-tag').textContent=order?'Review an order':'No order suggested';
 $('order-result').textContent=order?order+' units':demand===0?'No demand assumed':'Above the trigger';
 $('decision-explanation').textContent=`Position ${position} · Reorder point ${trigger} · Target ${target} units. `+(demand===0?'Zero demand: review the demand assumption before buying.':order?'Rounded up to packs of 6.':'Position exceeds the reorder point.');
}
['stock','on-order','demand','lead-time'].forEach(id=>$(id).addEventListener('input',renderDecision));renderDecision();
$('reset-scenario').addEventListener('click',()=>{['stock','on-order','demand','lead-time'].forEach((id,i)=>$(id).value=[24,12,6,5][i]);renderDecision();});
$('menu-toggle').addEventListener('click',()=>{const open=$('menu-toggle').getAttribute('aria-expanded')!=='true';$('menu-toggle').setAttribute('aria-expanded',String(open));$('main-nav').classList.toggle('open',open);});
$('main-nav').addEventListener('click',e=>{if(e.target.closest('a')){$('main-nav').classList.remove('open');$('menu-toggle').setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('main-nav').classList.contains('open')){$('main-nav').classList.remove('open');$('menu-toggle').setAttribute('aria-expanded','false');$('menu-toggle').focus();}});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
 const filter=button.dataset.filter;
 document.querySelectorAll('.filter').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 let count=0;document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter;if(!card.hidden)count++;});
 $('filter-status').textContent=`Showing ${count} projects.`;
}));
$('logic-toggle').addEventListener('click',()=>{const expanded=$('logic-toggle').getAttribute('aria-expanded')==='true';$('logic-toggle').setAttribute('aria-expanded',String(!expanded));$('logic').hidden=expanded;$('logic-toggle').textContent=expanded?'Show the reasoning':'Hide the reasoning';});
try{if(localStorage.getItem('nikunj-theme')==='dark')document.body.classList.add('dark');}catch{}
function themeLabel(){const dark=document.body.classList.contains('dark');$('theme').textContent=dark?'Light mode':'Dark mode';$('theme').setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');}themeLabel();
$('theme').addEventListener('click',()=>{document.body.classList.toggle('dark');themeLabel();try{localStorage.setItem('nikunj-theme',document.body.classList.contains('dark')?'dark':'light');}catch{}});
$('copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('nikunjgalaiya0909@gmail.com');$('copy-status').textContent='Email address copied.';}catch{$('copy-status').textContent='Email: nikunjgalaiya0909@gmail.com';}});

