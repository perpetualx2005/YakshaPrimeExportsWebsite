(() => {
  const title=document.getElementById('preview-title');
  const caption=document.getElementById('preview-caption');
  const pages=document.getElementById('preview-pages');
  const download=document.getElementById('preview-download');
  const id=new URLSearchParams(location.search).get('certificate');
  const record=id!==null && /^\d+$/.test(id) ? window.CATALOGUE.tradeCertifications[Number(id)] : null;
  if(!record){title.textContent='Certificate unavailable';caption.textContent='Please return to the certifications section and choose a certificate.';return;}
  title.textContent=record.title;
  document.title=record.title+' | Yaksha Prime Exports';
  caption.textContent=record.placeholder?'Placeholder preview. The official certificate will be added once available.':'Certificate document. Use Download PDF to save the original file.';
  const isPdf=/\.pdf$/i.test(record.document);
  const previews=record.previewPages || (isPdf?[]:[record.document]);
  if(!previews.length){caption.textContent='Preview unavailable. You can download the original certificate below.';}
  for(const [index,src] of previews.entries()){
    const figure=document.createElement('figure');
    const img=document.createElement('img');
    img.src=src;img.alt=record.placeholder?'Placeholder, not an official certificate':record.title+' - page '+(index+1);
    figure.append(img);
    if(previews.length>1){const label=document.createElement('figcaption');label.textContent='Page '+(index+1)+' of '+previews.length;figure.append(label);}
    pages.append(figure);
  }
  if(!record.placeholder){
    download.href=record.document;
    download.download=record.document.split('/').pop();
    download.textContent=isPdf?'Download PDF':'Download certificate';
    download.hidden=false;
  }
})();
