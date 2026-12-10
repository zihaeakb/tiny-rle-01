const F = require('fs'), tag = F.readdirSync('/input')[0];
const raw = F.readFileSync('/input/' + tag, 'utf8');
F.writeFileSync('/output/' + tag.replace('in', 'out'), raw.replace(/\d+\r?\n|(.)\1*/g, (m, c) => c ? m.length + c : ''));