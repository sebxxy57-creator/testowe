import {mkdirSync,copyFileSync,rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/assets',{recursive:true});
for (const path of ['index.html','config.js','assets/okladka-rzeczywista.png',
  'assets/podglad-01.png','assets/podglad-02.png','assets/podglad-03.png']) {
  copyFileSync(path,'dist/'+path);
}
