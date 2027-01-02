// PUTS THE PACKET BOXES (boxes.js) AT THE TOP OF EACH NOTES BOX. Works on the AB, BC and Algebra 2 pages.
(()=>{
const $=i=>document.getElementById(i),note=$('note');
if(!note||typeof BOXES==='undefined')return;
const pk=document.createElement('div');pk.id='pk';note.insertBefore(pk,$('key'));
const opts={delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false,
  preProcess:q=>'\\displaystyle '+q.replace(/\\R(?![a-zA-Z])/g,'\\textcolor{#d9201f}').replace(/\\B(?![a-zA-Z])/g,'\\textcolor{#1769b5}')};
let id=null;
const show=()=>{
  const l=self.LAB&&LAB.cur;if(!l||l.id===id)return;id=l.id;
  const bx=BOXES[id]||[];
  pk.innerHTML=bx.map(([c,t,h])=>`<section class="pk pk-${c}">${t?`<h4>${t}</h4>`:''}<div class="pk-b">${h}</div></section>`).join('');
  pk.hidden=!bx.length;
  if(self.renderMathInElement)renderMathInElement(pk,opts);
};
new MutationObserver(show).observe($('ti'),{childList:true,characterData:true,subtree:true});show();
})();
