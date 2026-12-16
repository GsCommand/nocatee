const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'public'),quote='https://hydrosealpavers.com/get-a-quote';
const review="<section class=\"nc-customer-proof\" aria-labelledby=\"nc-customer-proof-title\"><div class=\"nc-customer-proof-inner\"><span class=\"nc-customer-kicker\">Customer proof</span><h2 id=\"nc-customer-proof-title\">Trusted by HydroSeal customers.</h2><div class=\"nc-customer-review-grid\"><article class=\"nc-customer-review\"><div class=\"nc-customer-stars\" aria-label=\"5 out of 5 stars\">★★★★★</div><p>“HydroSeal made our paver driveway look brand new. The color came back to life, the joints were properly sanded, and the finish was smooth and professional.”</p><strong><svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 256 262\"><path d=\"M255.68 133.5c0-10.79-.97-18.68-3.06-26.89H130.55v47.73h71.62c-1.44 11.86-9.17 29.71-26.34 41.7l-.24 1.6 38.31 29.68 2.65.26c24.31-22.42 38.13-55.43 38.13-94.08\" fill=\"#4285F4\"></path><path d=\"M130.55 261c34.98 0 64.32-11.54 85.76-31.38l-40.72-31.54c-10.9 7.62-25.52 12.97-45.04 12.97-34.25 0-63.32-22.42-73.67-53.41l-1.51.13-39.84 30.83-.52 1.45C36.36 232.1 79.97 261 130.55 261\" fill=\"#34A853\"></path><path d=\"M56.88 157.64c-2.69-7.89-4.24-16.34-4.24-25.14s1.55-17.25 4.1-25.14l-.07-1.69L16.34 74.34l-1.32.63C6 92.98.84 112.76.84 132.5s5.16 39.52 14.18 57.53z\" fill=\"#FBBC05\"></path><path d=\"M130.55 53.95c24.62 0 41.25 10.68 50.69 19.61l37-36.1C194.73 15.61 165.53 1 130.55 1 79.97 1 36.36 29.9 15.02 74.97l41.65 32.33c10.49-30.98 39.56-53.35 73.88-53.35\" fill=\"#EB4335\"></path></svg><span>Scott M. · Google</span></strong></article><article class=\"nc-customer-review\"><div class=\"nc-customer-stars\" aria-label=\"5 out of 5 stars\">★★★★★</div><p>“Outstanding results on our driveway, porch, and flower-bed pavers. Greg was professional, communicated clearly, and provided excellent customer service.”</p><strong><svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 256 262\"><path d=\"M255.68 133.5c0-10.79-.97-18.68-3.06-26.89H130.55v47.73h71.62c-1.44 11.86-9.17 29.71-26.34 41.7l-.24 1.6 38.31 29.68 2.65.26c24.31-22.42 38.13-55.43 38.13-94.08\" fill=\"#4285F4\"></path><path d=\"M130.55 261c34.98 0 64.32-11.54 85.76-31.38l-40.72-31.54c-10.9 7.62-25.52 12.97-45.04 12.97-34.25 0-63.32-22.42-73.67-53.41l-1.51.13-39.84 30.83-.52 1.45C36.36 232.1 79.97 261 130.55 261\" fill=\"#34A853\"></path><path d=\"M56.88 157.64c-2.69-7.89-4.24-16.34-4.24-25.14s1.55-17.25 4.1-25.14l-.07-1.69L16.34 74.34l-1.32.63C6 92.98.84 112.76.84 132.5s5.16 39.52 14.18 57.53z\" fill=\"#FBBC05\"></path><path d=\"M130.55 53.95c24.62 0 41.25 10.68 50.69 19.61l37-36.1C194.73 15.61 165.53 1 130.55 1 79.97 1 36.36 29.9 15.02 74.97l41.65 32.33c10.49-30.98 39.56-53.35 73.88-53.35\" fill=\"#EB4335\"></path></svg><span>Jane J. · Google</span></strong></article><article class=\"nc-customer-review\"><div class=\"nc-customer-stars\" aria-label=\"5 out of 5 stars\">★★★★★</div><p>“They took their time, paid attention to every detail, and were thorough from start to finish. Our pavers look brand new and exceeded expectations.”</p><strong><svg aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 256 262\"><path d=\"M255.68 133.5c0-10.79-.97-18.68-3.06-26.89H130.55v47.73h71.62c-1.44 11.86-9.17 29.71-26.34 41.7l-.24 1.6 38.31 29.68 2.65.26c24.31-22.42 38.13-55.43 38.13-94.08\" fill=\"#4285F4\"></path><path d=\"M130.55 261c34.98 0 64.32-11.54 85.76-31.38l-40.72-31.54c-10.9 7.62-25.52 12.97-45.04 12.97-34.25 0-63.32-22.42-73.67-53.41l-1.51.13-39.84 30.83-.52 1.45C36.36 232.1 79.97 261 130.55 261\" fill=\"#34A853\"></path><path d=\"M56.88 157.64c-2.69-7.89-4.24-16.34-4.24-25.14s1.55-17.25 4.1-25.14l-.07-1.69L16.34 74.34l-1.32.63C6 92.98.84 112.76.84 132.5s5.16 39.52 14.18 57.53z\" fill=\"#FBBC05\"></path><path d=\"M130.55 53.95c24.62 0 41.25 10.68 50.69 19.61l37-36.1C194.73 15.61 165.53 1 130.55 1 79.97 1 36.36 29.9 15.02 74.97l41.65 32.33c10.49-30.98 39.56-53.35 73.88-53.35\" fill=\"#EB4335\"></path></svg><span>Sophia K. · Google</span></strong></article></div><p class=\"nc-review-source\">Read more reviews of HydroSeal on <a href=\"https://share.google/4ddHhmrSn3woAYR6h\" target=\"_blank\" rel=\"noopener noreferrer\">Google</a>.</p></div></section>";
const pages=['index.html','nocatee-driveway-paver-sealing.html','nocatee-pool-deck-paver-sealing.html','nocatee-travertine-sealing.html','nocatee-paver-joint-sand.html','paver-sealing-cost-calculator.html','warranty.html','privacy-policy.html'];
const cardData=[
 ['/nocatee-driveway-paver-sealing','Driveway Paver Sealing','Deep cleaning, joint restoration and compatible protection.','/nocatee-driveway-resealed-pavers.jpg',450,600],
 ['/nocatee-pool-deck-paver-sealing','Pool Deck & Patio Sealing','Moisture-aware preparation for pool decks and lanais.','/resealed-pavers.webp',1600,1067],
 ['/nocatee-travertine-sealing','Travertine Sealing','Stone-compatible cleaning and breathable protection.','/travertine-sealing-nocatee.webp',3024,2947],
 ['/nocatee-paver-joint-sand','Joint Sand Restoration','Evaluate joint loss and restore compatible sand.','/nocatee-paver-sealing-hydroseal.webp',1534,1025],
 ['/paver-sealing-cost-calculator','Paver Sealing Cost Calculator','Estimate your project from material, size and condition.','/nocatee-paver-sealing-hydroseal.webp',1534,1025],
 ['/warranty','2-Year Warranty','Review written terms for qualifying work.','/resealed-pavers.webp',1600,1067]
];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function blockAt(h,i){const open=h.slice(i).match(/^<([a-z0-9]+)\b[^>]*>/i);if(!open)throw Error('Block missing at '+i);const tag=open[1],re=new RegExp('<\\/?'+tag+'\\b[^>]*>','gi');re.lastIndex=i;let d=0,m;while((m=re.exec(h))){if(m[0].startsWith('</'))d--;else d++;if(d===0)return h.slice(i,re.lastIndex);}throw Error('Unclosed '+tag);}
function find(h,re,required=true){const m=re.exec(h);if(!m){if(required)throw Error('Cannot find '+re);return '';}return blockAt(h,m.index);}
const pic=(src,w,ht,alt,cls='nc-photo')=>'<img class="'+cls+'" src="'+src+'" width="'+w+'" height="'+ht+'" alt="'+esc(alt)+'" loading="lazy" decoding="async">';
const title=(k,t)=>'<div class="section-heading"><p class="eyebrow">'+esc(k)+'</p><h2>'+esc(t)+'</h2></div>';
const cards=(list)=>'<div class="nc-photo-cards">'+list.map(([url,t,p,src,w,ht])=>'<article><a href="'+url+'" aria-label="'+esc(t)+'">'+pic(src,w,ht,'','nc-card-photo')+'</a><div class="nc-card-copy"><h3>'+esc(t)+'</h3><p>'+esc(p)+'</p><a href="'+url+'">Explore '+esc(t)+' →</a></div></article>').join('')+'</div>';
function footer(home){return '<footer class="site-footer nc-footer"><nav aria-label="Footer services">'+cardData.slice(0,5).map(([url,t])=>'<a href="'+url+'">'+esc(t)+'</a>').join('<span aria-hidden="true">·</span>')+'<span aria-hidden="true">·</span><a href="/learning-center">Learning Center</a><span aria-hidden="true">·</span><a href="/about">About</a><span aria-hidden="true">·</span><a href="/warranty">Warranty</a><span aria-hidden="true">·</span><a href="/privacy-policy">Privacy</a></nav><p>© 2026 HydroSeal · Nocatee Paver Sealing · Serving Nocatee, Ponte Vedra &amp; St. Johns County, FL</p>'+(home?'<div class="nc-footer-resources"><a href="https://www.tridentprotects.com/masterlocator" target="_blank" rel="noopener noreferrer">Trident Contractor Locator</a><span aria-hidden="true">·</span><a href="/sitemap.xml">Sitemap</a></div>':'')+'</footer>';}
function wrapCert(h){const cert=find(h,/<div class="cert-container social-cert-container"[^>]*>/i,false);if(!cert)return h;return h.replace(cert,'<div class="nc-certifications">'+cert+'</div>');}
function moveFaq(h){const idx=h.indexOf('<details');if(idx<0)return h;let start=-1;for(const m of h.slice(0,idx).matchAll(/<section\b[^>]*>/gi))start=m.index;if(start<0)throw Error('FAQ section not found');const faq=blockAt(h,start);if(!faq.includes('<details'))throw Error('Wrong FAQ');const normalized=faq.replace(/^<section\b[^>]*>/,'<section class="section nc-faq faq-section" aria-label="Frequently asked questions">').replace(/<details\b([^>]*)>/g,(m,a)=>'<details'+a.replace(/\sname="[^"]*"/g,'')+' name="nc-faq-accordion">');h=h.replace(faq,'');return h.replace('</main>',normalized+'</main>');}
function moveGallery(h){const gallery=find(h,/<section\b[^>]*class="section gallery-embed"[^>]*aria-label="(?:Recent paver sealing projects in Nocatee|DriveWay Gallery|Driveway Gallery)"[^>]*>/i,false);if(!gallery)return h;h=h.replace(gallery,'');const g=gallery.replace(/aria-label="Driveway Gallery"/i,'aria-label="Recent HydroSeal projects"');const marker=/<div class="ys-feature-wrap"[^>]*>/;const f=find(h,marker);return h.replace(f,f+g);}
function stripEmpty(h){return h.replace(/<article class="section (?:pool-article|travertine-article)">\s*<\/article>/g,'');}
function related(h,name){const current='/'+name.replace(/\.html$/,'');const list=cardData.filter(x=>x[0]!==current).slice(0,3);const block='<section class="section nc-related">'+title('Homeowner resources','Explore related paver services')+cards(list)+'</section>';const marker='<section class="section nc-faq faq-section"';return h.includes(marker)?h.replace(marker,block+marker):h.replace('</main>',block+'</main>');}
const conditions={
 'nocatee-driveway-paver-sealing.html':{heading:'Professional driveway paver sealing starts with the surface condition',kicker:'Nocatee driveway restoration',intro:'Reclaimed irrigation, traffic, existing coatings and Florida rain all influence the preparation needed for a lasting finish.',pic:cardData[0],items:[['Deep cleaning','Address organic growth, tire marks and irrigation staining before applying protection.'],['Joint-sand restoration','Inspect low joints and restore the appropriate material after cleaning and agreed repairs.'],['Corrective restoration','Evaluate failed coatings, uneven appearance and settlement before deciding whether stripping or repairs are needed.']]},
 'nocatee-pool-deck-paver-sealing.html':{heading:'Why pool decks and screened lanais need different preparation',kicker:'Wet-area planning',intro:'Shade, splash-out, airflow and drainage affect cleaning, dry-down, joint work and finish selection.',pic:cardData[1],items:[['Pool deck cleaning','Remove buildup from the surface and evaluate coping, cage edges and shaded areas.'],['Joint-sand restoration','Inspect depleted joints around drains and edges without ignoring water movement.'],['Pool-suitable protection','Select a compatible sealer and plan for wet-use conditions and curing.']]},
 'nocatee-travertine-sealing.html':{heading:'Travertine should not be treated like ordinary concrete pavers',kicker:'Stone-safe chemistry',intro:'Stone-specific chemistry, controlled cleaning and an appropriate protection system matter for outdoor calcium-based stone.',pic:cardData[2],items:[['Stone-safe cleaning','Choose cleaning chemistry and pressure for natural stone.'],['Fill and surface evaluation','Identify open voids, fill loss, stains and previous coatings.'],['Breathable protection','Match the selected treatment to moisture, exposure and desired finish.']]},
 'nocatee-paver-joint-sand.html':{heading:'Joint restoration is a separate part of surface preparation',kicker:'Joint sand and interlock',intro:'Evaluate the existing joint system, drainage and surface before choosing joint material and a compatible sealer.',pic:cardData[3],items:[['Inspect joint depth','Review runoff, previous material and moving or rocking pavers.'],['Restore suitable sand','Remove unsuitable material and replace depleted joints as appropriate.'],['Stabilize and protect','Select a compatible treatment without masking structural problems.']]}
};
function condition(c){const [,,,,w,ht]=c.pic;return '<section class="section nc-condition"><div><p class="eyebrow">'+esc(c.kicker)+'</p><h2>'+esc(c.heading)+'</h2><p>'+esc(c.intro)+'</p><div class="nc-condition-stack">'+c.items.map(([a,b],i)=>'<article class="nc-condition-card"><span class="nc-number">'+String(i+1).padStart(2,'0')+'</span><div><h3>'+esc(a)+'</h3><p>'+esc(b)+'</p></div></article>').join('')+'</div></div>'+pic(c.pic[3],w,ht,'Representative HydroSeal paver surface')+'</section>';}
function insertAfterTop(h,block){const marker=find(h,/<div class="ys-feature-wrap"[^>]*>/);const gallery=find(h,/<section\b[^>]*class="section gallery-embed"[^>]*aria-label="(?:Recent HydroSeal projects|Recent paver sealing projects in Nocatee)"[^>]*>/i,false);return gallery?h.replace(gallery,gallery+block):h.replace(marker,marker+block);}
function arrangeHome(h){
 const intro=find(h,/<section class="section"><div class="section-heading"><h2>Paver cleaning and sealing built for Nocatee conditions/);
 const heading=find(intro,/<div class="section-heading">/);
 const rest=intro.slice(intro.indexOf(heading)+heading.length,-'</section>'.length);
 h=h.replace(intro,'<section class="section nc-home-intro">'+heading+'<div class="nc-intro-grid"><div>'+rest+'</div>'+pic('/nocatee-driveway-resealed-pavers.jpg',450,600,'Representative finished driveway pavers')+'</div></section>');
 const service=find(h,/<section id="services" class="section">/);
 const svcHeading=find(service,/<div class="section-heading">/);
 const oldCards=[...service.matchAll(/<article class="card service-card">([\s\S]*?)<\/article>/g)];
 if(oldCards.length!==3)throw Error('Service card count');
 const chtml='<div class="nc-photo-cards">'+oldCards.map((m,i)=>'<article><a href="'+cardData[i][0]+'" aria-label="'+esc(cardData[i][1])+'">'+pic(cardData[i][3],cardData[i][4],cardData[i][5],'','nc-card-photo')+'</a><div class="nc-card-copy">'+m[1]+'</div></article>').join('')+'</div>';
 h=h.replace(service,'<section id="services" class="section nc-service-photos">'+svcHeading+chtml+'</section>');
 const split=find(h,/<section class="section split">/);
 let cols=[...split.matchAll(/<div>/g)];const first=blockAt(split,cols[0].index);const second=blockAt(split,cols[1].index);
 const ps=[...first.matchAll(/<p><strong>[\s\S]*?<\/p>/g)].map(x=>x[0]);if(ps.length!==6)throw Error('Local conditions count '+ps.length);
 const newFirst=first.replace(ps.join(''),'<div class="nc-local-cards">'+ps.map(p=>'<article class="nc-local-card">'+p+'</article>').join('')+'</div>');
 h=h.replace(split,'<section class="section nc-local-process">'+newFirst+second+'</section>');
 const price=find(h,/<section class="section pricing-section">/);h=h.replace(price,price.replace('class="section pricing-section"','class="section pricing-section nc-pricing-section"'));
 const areas=find(h,/<section id="areas" class="section">/);const hood=find(areas,/<div class="hood-grid">/);const ns=[...hood.matchAll(/<span>([\s\S]*?)<\/span>/g)].map(m=>m[1]);h=h.replace(areas,areas.replace(hood,'<div class="nc-community-grid">'+ns.map(n=>'<article class="nc-community-card"><h3>'+n+'</h3><p>Paver sealing service area</p></article>').join('')+'</div>'));
 // Move the project gallery immediately after the introductory photo section, as on Yulee.
 const gal=find(h,/<section class="section gallery-embed" aria-label="Recent paver sealing projects in Nocatee">/);h=h.replace(gal,'');const ni=find(h,/<section class="section nc-home-intro">/);h=h.replace(ni,ni+gal);
 const fq='<section class="section nc-faq faq-section"';h=h.replace(fq,review+fq);return h;
}
function arrangeService(h,name){
 h=moveGallery(h);h=insertAfterTop(h,condition(conditions[name])+review);
 h=h.replace(/class="section (driveway-guide|pool-article|travertine-article)"/g,'class="section nc-service-article $1"');
 if(name==='nocatee-paver-joint-sand.html'){
  const split=find(h,/<section class="section split">/);h=h.replace(split,split.replace('class="section split"','class="section nc-local-process"'));
 }else{
  const sec=name.includes('driveway')?find(h,/<section class="driveway-guide__section" id="pricing">/):[...h.matchAll(/<section class="article-block">/g)].map(m=>blockAt(h,m.index)).find(s=>s.includes('<table')&&s.includes('Straightforward estimates'));
  if(!sec)throw Error(name+': pricing section missing');
  const tag=sec.match(/^<section\b[^>]*>/)[0],inner=sec.slice(tag.length,-10);
  const c='<aside class="nc-quote-box"><p class="eyebrow">Plan your project</p><h3>Get a preliminary project estimate</h3><p>Choose the approximate area, material and current condition in our existing cost calculator. Final pricing is confirmed after reviewing the actual surface.</p><a class="button primary" href="/paver-sealing-cost-calculator">Use the pricing calculator</a><p><a href="'+quote+'">Request a written quote</a></p></aside>';
  h=h.replace(sec,tag+'<div class="nc-price-grid"><div class="nc-price-panel">'+inner+'</div>'+c+'</div></section>');
 }
 return related(h,name);
}
function policy(h,name){
 h=h.replace('<article class="policy-document" id="policy-details">','<article class="policy-document nc-policy-document" id="policy-details">');
 if(name==='warranty.html'){
  h=h.replace(/<section class="policy-section">\s*<h2>What is covered<\/h2>/,'<section class="policy-section nc-covered"><h2>What is covered</h2>');
  h=h.replace(/<section class="policy-section">\s*<h2>Exclusions<\/h2>/,'<section class="policy-section nc-excluded"><h2>Exclusions</h2>');
  h=h.replace(/<section class="policy-section">\s*<h2>Warranty claim process<\/h2>/,'<section class="policy-section nc-claim"><h2>Warranty claim process</h2>');
 }return h;
}
for(const name of pages){
 const file=path.join(dir,name),original=fs.readFileSync(file,'utf8');let h=original;
 const schema=[...original.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi)].map(m=>m[0]);
 const faqOriginal=[...original.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/gi)].map(m=>m[1]);
 const tables=[...original.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/gi)].map(m=>m[0]);
 const calc=[...original.matchAll(/<script\b[^>]*src="[^"]*paver-calculator[^"]*"[^>]*>[\s\S]*?<\/script>|<div class="hspav" data-calculator[^>]*><\/div>/gi)].map(m=>m[0]);
 h=stripEmpty(h);h=moveFaq(h);
 if(name==='index.html')h=arrangeHome(h);
 else if(conditions[name])h=arrangeService(h,name);
 else if(name==='warranty.html'||name==='privacy-policy.html')h=policy(h,name);
 else h=related(h,name);
 if(h.includes('class="nc-customer-proof"')){
  const reviewId='elfsight-app-6c4e28f8-e9a0-49a8-b07c-0c224e121a67';
  // Relocate the existing review app and remove only its old dedicated container.
  const oldReview=find(h,/<section\b[^>]*class="section gallery-embed"[^>]*aria-label="Recent reviews"[^>]*>/i,false);
  if(oldReview&&oldReview.includes(reviewId))h=h.replace(oldReview,'');
  h=h.replace(/<div\b[^>]*class="[^"]*\belfsight-app-6c4e28f8-e9a0-49a8-b07c-0c224e121a67\b[^"]*"[^>]*>\s*<\/div>/gi,'');
  const proof=find(h,/<section class="nc-customer-proof"[^>]*>/);
  const widget='<div class="nc-live-reviews" style="margin-top:22px;min-width:0"><div class="'+reviewId+'" data-elfsight-app-lazy></div></div>';
  h=h.replace(proof,proof.replace(/<\/div><\/section>$/,widget+'</div></section>'));
  if(!/src="https:\/\/(?:elfsightcdn\.com\/platform\.js|static\.elfsight\.com\/platform\/platform\.js)"/i.test(h))h=h.replace('</body>','<script src="https://static.elfsight.com/platform/platform.js" data-use-service-core defer></script></body>');
  const updated=find(h,/<section class="nc-customer-proof"[^>]*>/);
  if(!updated.includes(reviewId)||(h.match(new RegExp(reviewId,'g'))||[]).length!==1)throw Error(name+': live review placement verification failed');
  console.log(name+': live Elfsight reviews embedded in Customer proof.');
 }
 h=wrapCert(h);
 const foot=find(h,/<footer class="site-footer">/);h=h.replace(foot,footer(name==='index.html'));
 h=h.replace('</head>','<link rel="stylesheet" href="/nocatee-body-layout.css?v=2"></head>');
 if(schema.some(s=>!h.includes(s))||faqOriginal.some(s=>!h.includes(s))||tables.some(s=>!h.includes(s))||calc.some(s=>!h.includes(s)))throw Error(name+': content, pricing, FAQ, schema or calculator preservation failed');
 if((h.match(/<h1\b/gi)||[]).length!==1||(h.match(/class="ys-feature"/g)||[]).length!==4||(h.match(/class="site-footer nc-footer"/g)||[]).length!==1)throw Error(name+': layout verification failed');
 if((h.match(/<details\b/g)||[]).length!==faqOriginal.length)throw Error(name+': FAQ count mismatch');
 fs.writeFileSync(file,h);console.log(name+': full body design, footer, original '+faqOriginal.length+' FAQ answers, '+tables.length+' price tables and all original schema/calculator blocks verified.');
}
fs.copyFileSync(path.join(__dirname,'nocatee-body-layout.css'),path.join(dir,'nocatee-body-layout.css'));
console.log('Nocatee page-by-page body design complete: 8 pages, no new routes and no calculator changes.');
