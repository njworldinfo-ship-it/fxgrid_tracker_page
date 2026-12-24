const m=document.getElementById('menu'),n=document.getElementById('nav');
function set(o){n.classList.toggle('open',o);m.setAttribute('aria-expanded',o)}
m.onclick=()=>set(!n.classList.contains('open'));
n.onclick=e=>{if(e.target.tagName==='A')set(false)};
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
const boxes=document.querySelectorAll('.demo input');
boxes.forEach(b=>b.onchange=()=>document.getElementById('bar').value=[...boxes].filter(x=>x.checked).length);