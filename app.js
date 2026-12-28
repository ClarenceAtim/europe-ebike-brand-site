
(function(){"use strict";
var ham=document.getElementById('hamburger'),drawer=document.getElementById('drawer'),
scrim=document.getElementById('scrim'),closeBtn=document.getElementById('drawerClose');
function setDrawer(open){if(!drawer)return;drawer.classList.toggle('open',open);
drawer.setAttribute('aria-hidden',open?'false':'true');
if(ham){ham.setAttribute('aria-expanded',open?'true':'false');ham.setAttribute('aria-label',open?'Close menu':'Open menu');}
if(scrim)scrim.classList.toggle('show',open);}
if(ham)ham.addEventListener('click',function(){setDrawer(!drawer.classList.contains('open'));});
if(closeBtn)closeBtn.addEventListener('click',function(){setDrawer(false);});
if(scrim)scrim.addEventListener('click',function(){setDrawer(false);});
if(drawer)drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setDrawer(false);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setDrawer(false);});
})();
/* Colour swatches: switch the model photo per colour (2026-12-28). */
document.addEventListener('click',function(e){
var sw=e.target.closest('[data-swatch]');if(!sw)return;
var card=sw.closest('.model');if(!card)return;
var img=card.querySelector('[data-card-img]');if(img)img.src=sw.dataset.img;
card.querySelectorAll('[data-swatch]').forEach(function(b){var on=b===sw;
b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');});
var lbl=card.querySelector('[data-color-name]');if(lbl)lbl.textContent='Colour: '+sw.dataset.color;});
