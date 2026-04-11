const fs = require('fs');
const p = 'c:/Users/HP1/Downloads/the_guard_family/src/i18n/translations.js';
let c = fs.readFileSync(p, 'utf8');
console.log('before includes smart', c.includes('‘'), c.includes('’'), c.includes('“'), c.includes('”'));


c = c.replace(/[\u2018\u2019]/g, "'");
c = c.replace(/[\u201C\u201D]/g, '"');
fs.writeFileSync(p, c, 'utf8');
console.log('after includes smart', c.includes('‘'), c.includes('’'), c.includes('“'), c.includes('”'));
