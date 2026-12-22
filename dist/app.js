const {products,coffee,terms,certifications,tradeCertifications,reports,benefits}=window.CATALOGUE;
const $=s=>document.querySelector(s);
const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>',box:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/>',leaf:'<path d="M20 3C8 2 2 8 5 15s14 8 15-12ZM4 21 16 9M8 17v-6M8 17h6"/>',phone:'<path d="m7 3-4 2c0 9 7 16 16 16l2-4-5-3-2 2c-3-1-5-3-6-6l2-2-3-5Z"/>',chat:'<path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 21l1.5-5a8.5 8.5 0 1 1 16-4.5Z"/><path d="m9 7-1 1c-.5 3 3 6.5 6 7l1-1-2-2-1 1c-1.5-.5-2.5-1.5-3-3l1-1-1-2Z"/>',pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-1 3-3 1-2 3 2 2-1 3 3 2 2-1 3 3 3-2 1-3 3-1 1-3-3-2-1-3-3 1-4-2Z"/>',document:'<path d="M5 3h10l4 4v14H5V3ZM15 3v5h4M8 12h8M8 16h8"/>',handshake:'<path d="m3 8 4-4 5 2 5-2 4 4-3 4M3 8l-1 7 5 3M21 8l1 7-4 3M7 10l4-4M7 10l3 2 3-2 6 6-5 5-8-7M8 16l3 3M11 14l5 5"/>'};
const icon=name=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.shield}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.08});
function reveal(){document.querySelectorAll('.reveal:not(.observed)').forEach(el=>{el.classList.add('observed');observer.observe(el)})}
document.documentElement.classList.add('js-motion');
const staggerGroups=['.benefit-grid','.service-grid','.coffee-grid','.process-grid','.cert-grid'];
for(const selector of staggerGroups){document.querySelectorAll(selector+' > *').forEach((el,i)=>el.style.setProperty('--reveal-delay',`${i%6*85}ms`))}
const coffeeCollection={
 name:'Indian Green Coffee',slug:'indian-green-coffee',category:'Coffee',
 description:'Indian Arabica and Robusta, in washed and natural processing. Sourced for roasters and bulk buyers, with grades and packaging aligned to your requirements.',
 varieties:coffee.map(c=>c.name),coffeeVarietyRefs:coffee,
 websiteSpecs:[{label:'Origin',value:'India; origin region as per lot'},{label:'Coffee types',value:'Arabica and Robusta'},{label:'Processing',value:'Washed and natural / unwashed'},{label:'Grade & screen size',value:'As per buyer requirements and available lot'},{label:'Supply form',value:'Unroasted green coffee beans; bulk B2B'},{label:'Packaging',value:'Export-grade jute bags or suitable food-grade lined bags; customizable'}]
};
const collectionProducts=[coffeeCollection,...products.filter(p=>p.category!=='Coffee')];
let category='All';
const categories=['All','Coffee','Spices','Jaggery','Home Textiles'];
$('.filters').innerHTML=categories.map((c,i)=>`<button role="tab" id="category-${i}" aria-controls="product-grid" aria-selected="${c===category}" tabindex="${c===category?0:-1}" class="filter" data-filter="${c}">${c==='All'?'All Products':c}<span>${String(c==='All'?collectionProducts.length:collectionProducts.filter(p=>p.category===c).length).padStart(2,'0')}</span></button>`).join('');
function coffeeCard(){return `<article class="coffee-collection reveal coffee-with-image" id="indian-green-coffee"><figure class="coffee-collection-media"><img src="${products[0].image}" alt="Unroasted Indian green coffee beans" loading="lazy"><figcaption><span>INDIAN ORIGIN</span><strong>Green. Unroasted.<br>Ready for your roastery.</strong></figcaption></figure><div class="coffee-collection-intro"><div class="coffee-kicker"><span>01 / COFFEE COLLECTION</span><span class="coffee-seal" aria-hidden="true">✳</span></div><h3>Indian <br>green coffee<span>.</span></h3><p>${coffeeCollection.description}</p></div><div class="coffee-variety-list"><div class="coffee-list-heading"><span>FOUR COFFEE VARIETIES</span></div>${coffee.map((c,i)=>`<div class="coffee-variety-row"><span class="variety-index">0${i+1}</span><div><h4>${c.name}</h4><span>${c.process}</span></div></div>`).join('')}</div><div class="coffee-collection-footer"><button class="coffee-sheet-link" data-product="indian-green-coffee" aria-label="View all Indian green coffee specifications">View specifications <span>↗</span></button><button class="button" data-enquire="Indian Green Coffee">Enquire About Coffee <span>↗</span></button></div></article>`}
function renderProducts(){
 const filtered=collectionProducts.filter(p=>category==='All'||p.category===category);
 $('#product-grid').setAttribute('aria-labelledby','category-'+categories.indexOf(category));
 $('#product-grid').innerHTML=filtered.map((p,i)=>{
  if(p.category==='Coffee')return coffeeCard();
  const number=String(collectionProducts.indexOf(p)+1).padStart(2,'0');
  return `<article class="product-card reveal" id="${p.slug}"><div class="product-image"><img src="${p.image}" alt="${escapeHtml(p.imageAlt)}" loading="lazy"><span class="product-category">${p.category}</span><button class="product-open" data-product="${p.slug}" aria-label="View specifications for ${p.name}">↗</button></div><div class="product-body"><div class="product-card-meta"><span class="product-tag">${p.shortTag}</span><span class="product-index">${number}</span></div><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span>INDIAN ORIGIN / BULK B2B</span><button data-product="${p.slug}" aria-label="Product details for ${p.name}">Explore product <span>↗</span></button></div></div></article>`;
 }).join('');
 $('#product-grid').querySelectorAll('.reveal').forEach((el,i)=>el.style.setProperty('--reveal-delay',`${Math.min(i,2)*70}ms`));
}

function setCategory(c){category=c;document.querySelectorAll('[data-filter]').forEach(b=>{b.setAttribute('aria-selected',String(b.dataset.filter===c));b.tabIndex=b.dataset.filter===c?0:-1});renderProducts();reveal()}
$('.filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b)setCategory(b.dataset.filter)});
$('.filters').addEventListener('keydown',e=>{const buttons=[...$('.filters').querySelectorAll('button')];let i=buttons.indexOf(document.activeElement);if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();i=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;setCategory(buttons[i].dataset.filter);buttons[i].focus()}});
renderProducts();
$('#benefits').innerHTML=benefits.map((b,i)=>`<article class="benefit reveal"><span class="benefit-icon">${icon(['leaf','box','settings','shield','document','handshake'][i])}</span><span class="benefit-number">0${i+1}</span><h3>${b.title}</h3><p>${b.description}</p></article>`).join('');
const steps=[["Product Inquiry","Share the product, quantity, destination country and your specific requirements."],["Specification & Quotation","We confirm product specifications, availability, commercial terms and pricing."],["Order Confirmation","Finalize the agreed specifications, quantity, payment terms and delivery conditions."],["Quality & Packaging","Coordinate product verification and export-appropriate packaging as agreed."],["Documentation & Logistics","Arrange applicable export documents and coordinate shipment logistics."],["Shipment & Support","Dispatch the consignment under agreed terms and share shipment documentation and updates."]];
$('#process-grid').innerHTML=steps.map((s,i)=>`<li class="process-step reveal"><span class="step-number" aria-hidden="true">0${i+1}</span><div><h3>${escapeHtml(s[0])}</h3><p>${escapeHtml(s[1])}</p></div></li>`).join('');
const credentialArtwork={
 GST:'<rect x="6" y="5" width="20" height="25" rx="3"/><rect x="12" y="2" width="8" height="6" rx="2"/><path d="M11 14h10M11 19h10M11 24h6"/>',
 LLP:'<path d="M4 29h24M8 29V10l8-6 8 6v19M13 29v-7h6v7M12 12h1M19 12h1M12 17h1M19 17h1"/>',
 IEC:'<circle cx="16" cy="16" r="12"/><ellipse cx="16" cy="16" rx="5" ry="12"/><path d="M4 16h24M7 9h18M7 23h18"/>',
 FSSAI:'<path d="M5 18h22c-1 7-5 11-11 11S6 25 5 18ZM7 15c-2-5 2-9 6-6M15 16C12 8 17 3 23 4c0 6-2 9-7 11M17 12l5-5M8 14c0-3 4-4 5-1"/>',
 'SPICES BOARD':'<path d="M24 8c-2-4 1-6 5-5M24 8c-8-5-8 7-13 11-3 3-6 3-8 1 3 10 15 10 21-1 2-4 2-8 0-11ZM21 8l5 3"/>',
 APEDA:'<path d="M16 30V5M16 23C8 24 5 20 5 16c6-1 10 1 11 7ZM16 17C8 18 5 13 6 9c6 0 10 3 10 8ZM16 24c8 0 11-4 11-8-6-1-10 1-11 8ZM16 17c8 0 11-5 10-9-6 0-10 4-10 9ZM16 9c-4-3-4-6 0-9 4 3 4 6 0 9Z"/>'
};
const visibleCredentials=certifications;
$('#cert-grid').innerHTML=visibleCredentials.map((c,i)=>`<article class="cert-card credential-card reveal" style="--reveal-delay:${i%3*100}ms"><span class="credential-corner" aria-hidden="true">0${i+1}</span><span class="credential-icon credential-icon-${c.code.toLowerCase().replaceAll(' ','-')}"><svg viewBox="0 0 32 32" aria-hidden="true">${credentialArtwork[c.code]}</svg></span><h3>${c.title}</h3><p>${c.subtitle}</p>${c.registrationNumber?`<div class="registration-block"><span>${c.registrationLabel}</span><code>${c.registrationNumber}</code></div>`:`<div class="credential-code">${c.code}</div>`}</article>`).join('');

const eye='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg>';
$('#trade-cert-grid').innerHTML=tradeCertifications.map((c,i)=>`<article class="cert-card credential-card reveal" style="--reveal-delay:${i%3*85}ms"><span class="credential-icon">${icon(c.icon)}</span><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.subtitle)}</p><div class="certificate-actions"><span>${escapeHtml(c.status)}</span><button type="button" data-certificate="${i}" aria-haspopup="dialog" aria-label="View ${escapeHtml(c.title)} certificate preview">${eye}</button></div></article>`).join('');
const certificateDialog=$('#certificate-dialog');
let lastCertificateTrigger,previousBodyOverflow='';
$('#trade-cert-grid').addEventListener('click',event=>{
 const button=event.target.closest('[data-certificate]');
 if(!button)return;
 const record=tradeCertifications[Number(button.dataset.certificate)];
 if(!record)return;
 lastCertificateTrigger=button;
 const title=$('#certificate-title'),caption=$('#certificate-caption'),pages=$('#certificate-pages'),download=$('#certificate-download');
 title.textContent=record.title;
 caption.textContent=record.placeholder?'Placeholder preview. The official certificate will be added once available.':'Certificate document. Download the original file if needed.';
 pages.replaceChildren();
 const isPdf=/\.pdf$/i.test(record.document);
 const previews=record.previewPages || (isPdf?[]:[record.document]);
 if(!previews.length)caption.textContent='Preview unavailable. Download the original certificate to view it.';
 for(const [index,src] of previews.entries()){
  const figure=document.createElement('figure');
  const img=document.createElement('img');
  img.src=src;img.alt=record.placeholder?'Placeholder, not an official certificate':record.title+' - page '+(index+1);
  figure.append(img);
  if(previews.length>1){const label=document.createElement('figcaption');label.textContent='Page '+(index+1)+' of '+previews.length;figure.append(label);}
  pages.append(figure);
 }
 download.hidden=record.placeholder;
 if(record.placeholder){download.removeAttribute('href');download.removeAttribute('download');}
 else{download.href=record.document;download.download=record.document.split('/').pop();download.textContent=isPdf?'Download PDF':'Download certificate';}
 previousBodyOverflow=document.body.style.overflow;
 certificateDialog.showModal();
 document.body.style.overflow='hidden';
 pages.scrollTop=0;
});
$('.certificate-close').addEventListener('click',()=>certificateDialog.close());
certificateDialog.addEventListener('click',event=>{if(event.target===certificateDialog)certificateDialog.close()});
certificateDialog.addEventListener('close',()=>{
 document.body.style.overflow=previousBodyOverflow;
 lastCertificateTrigger?.focus({preventScroll:true});
});
$('#reports').innerHTML=reports.map(r=>`<article class="report"><h4>${r.title}</h4><small>${r.subtitle}</small><ul>${r.points.map(p=>`<li>${p}</li>`).join('')}</ul></article>`).join('');
$('#quote-product').insertAdjacentHTML('beforeend',[{name:coffeeCollection.name,category:'Coffee'},...coffee.map(c=>({name:c.name,category:'Coffee'})),...products.filter(p=>p.category!=='Coffee')].map(p=>`<option value="${p.name}">${p.name} (${p.category})</option>`).join(''));
const dialog=$('#product-dialog');let lastProductTrigger;
function specList(list){return `<dl class="spec-list">${list.map(s=>`<div><dt>${s.label}</dt><dd>${s.value}</dd></div>`).join('')}</dl>`}
function openProduct(slug,trigger){
 const p=slug===coffeeCollection.slug?coffeeCollection:products.find(p=>p.slug===slug);
 if(!p)return;
 lastProductTrigger=trigger;
 const isCoffee=p.category==='Coffee';
 const referenceDetails=p.coffeeVarietyRefs?`<h3>Coffee Varieties</h3><div class="coffee-detail-references">${p.coffeeVarietyRefs.map(c=>`<article><div><h4>${c.name}</h4><p>${c.summary}</p></div></article>`).join('')}</div>`:'';
 const speciesSpecs=slug===coffeeCollection.slug?`<h3>Detailed Arabica & Robusta Specifications</h3><div class="coffee-specifications">${products.filter(item=>item.category==='Coffee').map(item=>`<details><summary>${item.name}<span>+</span></summary>${specList(item.websiteSpecs)}</details>`).join('')}</div>`:'';
 $('#product-detail').innerHTML=`<div class="detail-header${isCoffee?' detail-header-text-only':''}">${isCoffee?'':`<img src="${p.image}" alt="${p.imageAlt}">`}<div class="detail-intro"><div class="eyebrow">${p.category} · EXPORT SPECIFICATION SHEET</div><h2 id="product-title">${p.name}</h2><p>${p.description}</p><div class="varieties">${p.varieties.map(v=>`<span>${v}</span>`).join('')}</div></div></div><div class="detail-body"><div class="detail-cta detail-cta-first"><p>Share your quantity, destination and preferred specifications.</p><button class="button navy" data-enquire="${p.name}">Request a Quote <span aria-hidden="true">↗</span></button></div><h3>Product Specifications</h3>${specList(p.websiteSpecs)}${speciesSpecs}${referenceDetails}<h3>Standard Export Information</h3>${specList(terms)}<div class="detail-cta"><p>Have a requirement for ${p.name}?<br>Share your quantity, destination and preferred specifications.</p><button class="button navy" data-enquire="${isCoffee?coffeeCollection.name:p.name}">Request a Quote <span>↗</span></button></div></div>`;
 dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';
}

function closeProduct(){dialog.close();document.body.style.overflow='';lastProductTrigger?.focus({preventScroll:true})}
$('.dialog-close').addEventListener('click',closeProduct);
dialog.addEventListener('close',()=>{document.body.style.overflow='';if(document.activeElement===document.body)lastProductTrigger?.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeProduct()}});
document.addEventListener('click',e=>{const product=e.target.closest('[data-product]');if(product)openProduct(product.dataset.product,product);const enquiry=e.target.closest('[data-enquire]');if(enquiry){if(dialog.open)closeProduct();$('#quote-product').value=enquiry.dataset.enquire;$('#enquiry-status').replaceChildren();$('#quote').scrollIntoView({behavior:reduce?'instant':'smooth'});$('#quote-product').focus({preventScroll:true})}const cat=e.target.closest('[data-category]');if(cat)setCategory(cat.dataset.category)});
const toggle=$('.menu-toggle');toggle.addEventListener('click',()=>{const open=$('#navigation').classList.toggle('open');toggle.setAttribute('aria-expanded',open);toggle.setAttribute('aria-label',open?'Close menu':'Open menu')});
$('#navigation').addEventListener('click',e=>{if(e.target.closest('a')){$('#navigation').classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#navigation').classList.contains('open')){$('#navigation').classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');toggle.focus()}});
const sections=[...document.querySelectorAll('main section[id]')];const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('#navigation a').forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}),{rootMargin:'-15% 0px -65% 0px'});sections.forEach(s=>navObserver.observe(s));
const quoteForm=$('#quote-form');
const statusBox=$('#enquiry-status');
const requiredTextFields={name:'your name',company:'your company name',country:'a country',quantity:'the required quantity',message:'your specifications or a message'};
function validateQuoteField(field){
 if(Object.hasOwn(requiredTextFields,field.name))field.setCustomValidity(field.value.trim()?'':'Please enter '+requiredTextFields[field.name]+'.');
 if(field.name==='phone'){const value=field.value.trim();const digits=value.replace(/\D/g,'');field.setCustomValidity(/^\+?[\d\s().-]+$/.test(value)&&digits.length>=7&&digits.length<=15?'':'Enter a valid phone number with your country code.');}
}
quoteForm.addEventListener('input',e=>{validateQuoteField(e.target);statusBox.replaceChildren()});
quoteForm.addEventListener('change',()=>statusBox.replaceChildren());
quoteForm.addEventListener('submit',e=>{
 e.preventDefault();
 [...quoteForm.elements].filter(field=>field.required).forEach(validateQuoteField);
 if(!quoteForm.reportValidity())return;
 const fields=new FormData(quoteForm);
 const required=[['name','Buyer name'],['company','Company'],['country','Country'],['email','Business email'],['phone','Phone / WhatsApp'],['product','Product'],['quantity','Quantity'],['message','Specifications or message']];
 const optional=[['port','Destination port'],['packaging','Packaging'],['shipment','Preferred shipment terms'],['additional','Additional requirements']];
 const lines=[...required,...optional].flatMap(([key,label])=>{const value=String(fields.get(key)||'').trim();return value?[label+': '+value]:[]});
 const message=['Hello Yaksha Prime Exports LLP,','I would like to request an export quotation.','',...lines].join('\n');
 const link=document.createElement('a');link.href='https://wa.me/917676220551?text='+encodeURIComponent(message);link.target='_blank';link.rel='noopener';link.textContent='Open WhatsApp to Review and Send ↗';
 statusBox.replaceChildren('Draft prepared. Your enquiry has not been sent yet.',link);link.focus({preventScroll:true});link.scrollIntoView({block:'nearest',behavior:'instant'});
});
$('#year').textContent=new Date().getFullYear();
reveal();
