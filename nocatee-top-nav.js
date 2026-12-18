/* Preserve attribution for tagged ChatGPT arrivals before cleaning the address bar. */
(function(){
  try {
    var landing=new URL(location.href);
    if(!landing.searchParams.getAll('utm_source').some(function(v){return v.toLowerCase()==='chatgpt.com';}))return;
    var original=landing.href,id='G-SXWZ2Z96S9';
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    if(!window.dataLayer.some(function(e){return e&&e[0]==='config'&&e[1]===id;})){
      if(!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')){
        var tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(tag);
        window.gtag('js',new Date());
      }
      window.gtag('config',id,{page_location:original,allow_google_signals:false,allow_ad_personalization_signals:false});
    }
    window.gtag('set',{page_location:original});
    window.gtag('get',id,'client_id',function(clientId){
      if(!clientId||location.href!==original)return;
      var clean=new URL(original);
      clean.search=clean.search.slice(1).split('&').filter(function(pair){return !new URLSearchParams(pair).getAll('utm_source').some(function(v){return v.toLowerCase()==='chatgpt.com';});}).join('&');
      history.replaceState(history.state,'',clean.pathname+clean.search+clean.hash);
    });
  }catch(e){/* Leave URL unchanged if tracking or History API is unavailable. */}
})();
(function(){'use strict';var toggle=document.querySelector('.ys-toggle'),menu=document.getElementById('ysMenu');if(!toggle||!menu)return;var groups=Array.from(menu.querySelectorAll('.ys-group'));function closeGroups(){groups.forEach(function(g){g.classList.remove('is-open');g.querySelector('.ys-parent').setAttribute('aria-expanded','false');});}function closeMenu(){menu.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');closeGroups();}toggle.addEventListener('click',function(){var open=menu.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');if(!open)closeGroups();});groups.forEach(function(g){var b=g.querySelector('.ys-parent');b.addEventListener('click',function(){var open=!g.classList.contains('is-open');closeGroups();g.classList.toggle('is-open',open);b.setAttribute('aria-expanded',String(open));});});document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMenu();toggle.focus();}});document.addEventListener('click',function(e){if(!e.target.closest('.ys-header'))closeMenu();});menu.querySelectorAll('a').forEach(function(a){try{var u=new URL(a.href,location.href);if(u.origin===location.origin&&u.pathname===location.pathname&&!u.hash)a.setAttribute('aria-current','page');}catch(e){}a.addEventListener('click',closeMenu);});window.matchMedia('(max-width:900px)').addEventListener('change',closeMenu);}());