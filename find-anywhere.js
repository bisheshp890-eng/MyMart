import fs from 'fs';
import path from 'path';

function findFiles(dir) {
  try {
    const list = fs.readdirSync(dir);
    for (const f of list) {
      const full = path.join(dir, f);
      let isDir = false;
      try {
        isDir = fs.statSync(full).isDirectory();
      } catch (e) {}
      if (isDir) {
        if (f !== 'node_modules' && f !== '.git' && f !== 'proc' && f !== 'sys' && f !== 'dev' && f !== 'lib' && f !== 'lib64' && f !== 'usr' && f !== 'var' && f !== 'etc') {
          findFiles(full);
        }
      } else {
        if (f.toLowerCase().includes('input_file') || f.toLowerCase().endsWith('.png') || f.toLowerCase().endsWith('.jpg') || f.toLowerCase().endsWith('.jpeg')) {
          console.log('FOUND MATCH:', full);
        }
      }
    }
  } catch (e) {}
}

console.log('Starting full find...');
findFiles('/');
console.log('Done.');
