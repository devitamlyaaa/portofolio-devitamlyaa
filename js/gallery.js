const viewer = document.createElement('dialog');
viewer.innerHTML = `<div class="controls">
<button data-id="Sebelumnya" aria-keyshortcuts="ArrowLeft">Previous</button>
<button aria-pressed="false">Zoom</button>
<button data-id="Berikutnya" aria-keyshortcuts="ArrowRight">Next</button>
<button data-id="Tutup">Close</button>
</div><div class="stage"><img alt=""></div><p aria-live="polite"></p>`;
document.body.append(viewer);
const [prev, zoom, next, closeViewer] = viewer.querySelectorAll('button');
const photo = viewer.querySelector('img');
let album, current;

function showPhoto(index) {
  current = (index + album.length) % album.length;
  photo.classList.remove('zoom');
  zoom.setAttribute('aria-pressed', 'false');
  photo.src = album[current].src;
  photo.alt = album[current].alt;
  photo.parentElement.scrollTo(0, 0);
  viewer.querySelector('p').textContent = (current + 1) + ' / ' + album.length + ' · ' + photo.alt;
  next.disabled = prev.disabled = album.length < 2;
}
prev.onclick = () => showPhoto(current - 1);
next.onclick = () => showPhoto(current + 1);
closeViewer.onclick = () => viewer.close();
zoom.onclick = photo.onclick = () => zoom.setAttribute('aria-pressed', String(photo.classList.toggle('zoom')));
viewer.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') prev.click();
  if (e.key === 'ArrowRight') next.click();
};
function label(tag, en, id) {
  const el = document.createElement(tag);
  el.dataset.en = en;
  el.dataset.id = id;
  el.textContent = document.documentElement.lang === 'id' ? id : en;
  return el;
}
function syncGalleryLayout(group) {
  const count = group.querySelectorAll('.gallery-tile').length;
  if (count === 0) {
    group.remove();
    return;
  }
  group.classList.toggle('gallery--single', count === 1);
}
function renderGallery(group, assets) {
  const category = group.dataset.gallery;
  const keys = (category === 'featured'
    ? ['website/overview', 'admin/overview']
    : Object.keys(assets).filter((key) =>
        category === 'evidence'
          ? /^(documentation|architecture|evidence)\//.test(key)
          : key.startsWith(category + '/')
      )
  ).filter((key) => assets[key] && assets[key].approved);

  if (keys.length === 0) {
    group.remove();
    return;
  }

  for (const key of keys) {
    const item = assets[key];
    const tile = document.createElement('article');
    tile.className = 'gallery-tile';

    const bar = document.createElement('div');
    bar.className = 'work-frame-bar';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<span></span><span></span><span></span>';

    const frame = document.createElement('div');
    frame.className = 'gallery-frame';

    const image = new Image();
    image.loading = 'lazy';
    image.decoding = 'async';
    image.dataset.altEn = item.alt || item.title;
    image.dataset.altId = item.altId || item.id;
    image.alt = document.documentElement.lang === 'id' ? image.dataset.altId : image.dataset.altEn;
    image.onerror = () => {
      tile.remove();
      syncGalleryLayout(group);
    };
    image.src = '/assets/images/projects/kencana/' + key + '.webp';

    const openLightbox = () => {
      album = [...group.querySelectorAll('img')];
      viewer.showModal();
      showPhoto(album.indexOf(image));
    };
    image.onclick = openLightbox;

    const meta = document.createElement('div');
    meta.className = 'gallery-meta';
    const textWrap = document.createElement('div');
    textWrap.className = 'gallery-caption';
    textWrap.append(label('strong', item.title, item.id));
    if (item.description) {
      textWrap.append(label('small', item.description, item.descriptionId || item.description));
    }

    const fsBtn = label('button', 'View Fullscreen', 'Lihat Layar Penuh');
    fsBtn.type = 'button';
    fsBtn.className = 'gallery-fullscreen-btn';
    fsBtn.onclick = openLightbox;

    meta.append(textWrap, fsBtn);
    frame.append(image);
    tile.append(bar, frame, meta);
    group.append(tile);
  }
  syncGalleryLayout(group);
}

fetch('/kencana.json')
  .then((res) => res.json())
  .then(({ assets, metrics }) => {
    document.querySelectorAll('[data-gallery]').forEach((group) => renderGallery(group, assets));
    const scale = document.querySelector('#metrics');
    if (scale) {
      for (const [value, en, id, localizedValue] of metrics) {
        const cell = document.createElement('div');
        cell.append(label('strong', value, localizedValue || value), label('span', en, id));
        scale.append(cell);
      }
    }
  })
  .catch(() => {
    document.querySelectorAll('[data-gallery]').forEach((el) => el.remove());
  });
