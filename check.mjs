import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve('dist');
const files = fs.readdirSync(root, { recursive: true }).filter(file => {
  return fs.statSync(path.join(root, file)).isFile();
});
const codeFiles = files.filter(file => /\.(html|css|js)$/.test(file));

for (const file of codeFiles) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  if (file.endsWith('.js')) new vm.Script(source, { filename: file });
  const references = source.matchAll(/assets\/[A-Za-z0-9_./-]+\.(?:jpg|jpeg|png|svg|mp4)/g);
  for (const [asset] of references) {
    assert.ok(fs.existsSync(path.join(root, asset)), `${file} references missing ${asset}`);
  }
}

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(html.includes('id="contact"') && html.includes('tel:+918618407088'), 'Secondary contact number is missing');
assert.ok(!html.includes('id="motion-toggle"'), 'Removed motion control must not reappear');
assert.ok(html.includes('<dialog id="certificate-dialog"') && html.includes('id="certificate-pages"') && html.includes('id="certificate-download"'), 'Certificate preview and download must be in the same-page modal');
const ids = [...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'HTML contains duplicate IDs');
for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) {
  assert.ok(ids.includes(anchor), `Missing anchor ${anchor}`);
}

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'catalogue.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'markets-reviews-data.js'), 'utf8'), context);
const catalogue = context.window.CATALOGUE;
assert.equal(catalogue.products.length, 12, 'Underlying product records must be preserved');
assert.equal(catalogue.coffee.length, 4, 'Coffee varieties must be preserved');
const chilli = catalogue.products.find(product => product.slug === 'dry-red-chilli');
assert.ok(chilli && ['Byadgi', 'Guntur'].every(name => chilli.shortTag.includes(name) && chilli.description.includes(name) && chilli.varieties.some(variety => variety.includes(name))), 'Both chilli varieties must appear throughout the product details');
for (const product of catalogue.products) {
  assert.ok(product.websiteSpecs.length, `${product.name} has no specifications`);
  assert.ok(fs.existsSync(path.join(root, product.image)), `Missing image for ${product.name}`);
}
for (const market of context.window.EXPORT_MARKETS) {
  assert.ok(fs.existsSync(path.join(root, 'assets/flags', `${market.code}.svg`)));
}
for (const certificate of catalogue.tradeCertifications) {
  assert.ok(fs.existsSync(path.join(root, certificate.document)));
  if (!certificate.placeholder && /\.pdf$/i.test(certificate.document)) {
    assert.ok(certificate.previewPages?.length, 'PDF certificate must have browser-compatible preview pages');
    for (const page of certificate.previewPages) assert.ok(fs.existsSync(path.join(root, page)), 'Missing certificate preview page');
  }
}

const video = path.join(root, 'assets/yaksha-prime-intro.mp4');
assert.ok(fs.statSync(video).size > 0, 'The homepage video is missing or empty');
console.log(`Website checks passed. ${catalogue.products.length} product records, 4 coffee varieties, ${context.window.EXPORT_MARKETS.length} flags and the homepage video are present.`);
