const AdmZip = require('adm-zip');

const files = [
  { src: 'public/my.zip', dest: 'public/personal-gallery' },
  { src: 'public/jag.zip', dest: 'public/rathyatra' },
  { src: 'public/Navratri.zip', dest: 'public/navratri' }
];

files.forEach(f => {
  try {
    const zip = new AdmZip(f.src);
    zip.extractAllTo(f.dest, true);
    console.log(`Extracted ${f.src} to ${f.dest}`);
  } catch (e) {
    console.error(`Error extracting ${f.src}: ${e.message}`);
  }
});
