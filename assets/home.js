(function(){var els=document.querySelectorAll('.feat,.hrow,.grid .card,.tiles a,.about,.b-head,.bk a,.nw');
els.forEach(function(e,i){e.classList.add('rv');var p=e.parentElement?Array.prototype.indexOf.call(e.parentElement.children,e):0;e.style.transitionDelay=(Math.min(p,7)*70)+'ms'});
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.style.transitionDelay=''},1400)}})},{rootMargin:'0px 0px -8% 0px'});
els.forEach(function(e){io.observe(e)})})();
(function(){var ps=document.querySelectorAll('.plates a');if(!ps.length)return;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function count(b){var to=+b.dataset.to||+b.textContent,t0=null,d=1400;b.dataset.to=to;b.textContent='0';
 function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);b.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
ps.forEach(function(a,i){a.classList.add('pl-in');a.style.setProperty('--d',(i*160)+'ms');var b=a.querySelector('.kc b');if(b)b.dataset.to=b.textContent});
if(reduce||!('IntersectionObserver' in window)){ps.forEach(function(a){a.classList.add('go')});return}
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var a=x.target;io.unobserve(a);a.classList.add('go');var b=a.querySelector('.kc b');setTimeout(function(){count(b)},parseInt(getComputedStyle(a).getPropertyValue('--d'))||0)}})},{threshold:.35});
ps.forEach(function(a){io.observe(a)})})();
