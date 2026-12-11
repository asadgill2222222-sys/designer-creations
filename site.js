const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
toggle.onclick = () => {menu.showModal();toggle.setAttribute('aria-expanded','true')};
menu.querySelector('.close').onclick = () => menu.close();
menu.onclose = () => {toggle.setAttribute('aria-expanded','false');toggle.focus()};
menu.onkeydown = event => {
  if(event.key !== 'Tab') return;
  const items = menu.querySelectorAll('button,a');
  const edge = event.shiftKey ? items[0] : items[items.length-1];
  if(document.activeElement === edge){
    event.preventDefault();
    (event.shiftKey ? items[items.length-1] : items[0]).focus();
  }
};
const hero=document.querySelector('.hero'), closing=document.querySelector('.closing .primary'), floating=document.querySelector('.float');
function updateFloat(){
  const visible=hero.getBoundingClientRect().bottom<=0 && closing.getBoundingClientRect().top>innerHeight;
  floating.hidden=!visible;
  floating.inert=!visible;
}
new IntersectionObserver(updateFloat).observe(hero);
new IntersectionObserver(updateFloat).observe(closing);
for(const list of document.querySelectorAll('.entries')){
  for(const row of list.querySelectorAll(".entry")){
    const preview=()=>list.style.setProperty('--preview','url("'+row.querySelector('img').src+'")');
    if(row===list.firstElementChild)preview();
    row.onmouseenter=row.onfocus=preview;
  }
}
