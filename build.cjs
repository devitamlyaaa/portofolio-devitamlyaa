// Netlify supplies URL at build time. Local builds default to the portfolio origin.
const fs = require('node:fs');
const origin = new URL(process.env.SITE_URL || process.env.URL || 'https://portofolio-devitamlyaa.netlify.app').origin;
const out = 'dist/';
const pages = ['', 'projects/kencana/', 'projects/inka/'];
fs.mkdirSync(out + pages[1], {recursive:true});
fs.mkdirSync(out + pages[2], {recursive:true});
for (const file of ['css/style.css','js/script.js','js/gallery.js','js/contributions.js','kencana-contributions.json','assets/images/foto_1.jpg','assets/images/projects/uhs/overview.webp','assets/images/projects/arsip-qr/search.png','assets/images/projects/arsip-qr/admin.png','assets/images/projects/inka/chatbot.png','assets/files/Devita-Melya-Sari-Resume.pdf']) {
  fs.cpSync(file,out+file);
}
for(const path of pages){
  const file = path + 'index.html';
  fs.writeFileSync(out+file,fs.readFileSync(file,'utf8').replaceAll('https://portofolio-devitamlyaa.netlify.app',origin));
}
fs.writeFileSync(out+'robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
fs.writeFileSync(out+'sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
  pages.map(path=>'<url><loc>'+origin+'/'+path+'</loc></url>').join('')+'</urlset>');

const {assets, metrics} = require('./kencana.json');
for(const [key,item] of Object.entries(assets)){
  if(item.approved){
    const path = 'assets/images/projects/kencana/'+key+'.webp';
    fs.cpSync(path,out+path);
  }
}
// Keep pending measurements out of published data.
fs.writeFileSync(out+'kencana.json',JSON.stringify({assets,metrics}));
