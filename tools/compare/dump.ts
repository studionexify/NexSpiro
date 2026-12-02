import { ours } from './ours';
import { writeFileSync } from 'fs';
const [pk, part, sup] = process.argv.slice(2);
const r = ours(pk, part, sup === '1');
writeFileSync(`/tmp/ours-${pk}-${part}${sup === '1' ? '-support' : ''}.gcode`, r.text);
