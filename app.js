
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
