const viewer = document.createElement('dialog');
viewer.innerHTML = `<div class="controls">
<button data-id="Sebelumnya" aria-keyshortcuts="ArrowLeft">Previous</button>
<button aria-pressed="false">Zoom</button>
<button data-id="Berikutnya" aria-keyshortcuts="ArrowRight">Next</button>
<button data-id="Tutup">Close</button>
</div><div class="stage"><img alt=""></div><p aria-live="polite"></p>`;
document.body.append(viewer);
const [prev,zoom,next,closeViewer] = viewer.querySelectorAll('button');
const photo = viewer.querySelector('img');
let album, current;

function showPhoto(index){
  current = (index + album.length) % album.length;
  photo.classList.remove('zoom');
  zoom.setAttribute('aria-pressed','false');
  photo.src = album[current].src;
  photo.alt = album[current].alt;
  photo.parentElement.scrollTo(0,0);
  viewer.querySelector('p').textContent = (current+1)+' / '+album.length+' · '+photo.alt;
  next.disabled = prev.disabled = album.length < 2;
}
prev.onclick = () => showPhoto(current-1);
next.onclick = () => showPhoto(current+1);
closeViewer.onclick = () => viewer.close();
zoom.onclick = photo.onclick = () => zoom.setAttribute('aria-pressed',String(photo.classList.toggle('zoom')));
viewer.onkeydown = e => {
  if(e.key === 'ArrowLeft') prev.click();
  if(e.key === 'ArrowRight') next.click();
};
function label(tag,en,id){
  const el = document.createElement(tag);
  el.dataset.en = en;
  el.dataset.id = id;
  el.textContent = document.documentElement.lang === 'id' ? id : en;
  return el;
}
function renderGallery(group,assets){
  const category = group.dataset.gallery;
  const keys = category === 'featured' ? ['website/overview','admin/overview'] :
    Object.keys(assets).filter(key => category === 'evidence' ?
      /^(documentation|architecture|evidence)\//.test(key) : key.startsWith(category+'/'));
  for(const key of keys){
    const item = assets[key];
    const tile = document.createElement(item.approved ? 'button' : 'div');
    const caption = label('strong',item.title,item.id);
    const missing = () => {
      const placeholder = document.createElement('div');
      placeholder.append(caption,label('small','Preview pending approval','Menunggu izin pratinjau'));
      tile.replaceWith(placeholder);
    };
    group.append(tile);
    if(!item.approved){ missing(); continue; }
    const image = new Image();
    image.loading = 'lazy';
    image.decoding = 'async';
    image.dataset.altEn = item.alt || item.title;
    image.dataset.altId = item.altId || item.id;
    image.alt = document.documentElement.lang === 'id' ? image.dataset.altId : image.dataset.altEn;
    image.onerror = missing;
    image.src = '/assets/images/projects/kencana/'+key+'.webp';
    tile.append(image,caption);
    if(item.description) tile.append(label('small',item.description,item.descriptionId || item.description));
    tile.onclick = () => {
      album = [...group.querySelectorAll('img')];
      viewer.showModal();
      showPhoto(album.indexOf(image));
    };
  }
}
fetch('/kencana.json').then(res => res.json()).then(({assets,metrics})=>{
  document.querySelectorAll('[data-gallery]').forEach(group => renderGallery(group,assets));
  const scale = document.querySelector('#metrics');
  if(scale) for(const [value,en,id,localizedValue] of metrics){
    const cell = document.createElement('div');
    cell.append(label('strong',value,localizedValue || value),label('span',en,id));
    scale.append(cell);
  }
}).catch(()=>{
  document.querySelectorAll('[data-gallery],#metrics').forEach(el =>
    el.append(label('p','Content unavailable. Please reload.','Konten tidak tersedia. Muat ulang.')));
});
