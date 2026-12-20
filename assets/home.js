(function(){var els=document.querySelectorAll('.feat,.hrow,.grid .card,.tiles a,.about,.b-head,.bk a,.nw,.cb a');
els.forEach(function(e,i){e.classList.add('rv');var p=e.parentElement?Array.prototype.indexOf.call(e.parentElement.children,e):0;e.style.transitionDelay=(Math.min(p,7)*70)+'ms'});
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.style.transitionDelay=''},1400)}})},{rootMargin:'0px 0px -8% 0px'});
els.forEach(function(e){io.observe(e)})})();
