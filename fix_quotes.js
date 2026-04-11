const fs = require('fs');
const p = 'c:/Users/HP1/Downloads/the_guard_family/src/i18n/translations.js';
let c = fs.readFileSync(p, 'utf8');
console.log('before', c.includes('\u2018'), c.includes('\u2019'), c.includes('\u201c'), c.includes('\u201d'));
c = c.replace(/[\u2018\u2019]/g, "'");
c = c.replace(/[\u201c\u201d]/g, '"');
fs.writeFileSync(p, c, 'utf8');
console.log('after', c.includes('\u2018'), c.includes('\u2019'), c.includes('\u201c'), c.includes('\u201d'));
