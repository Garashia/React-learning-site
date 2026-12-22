// Keep lesson text and its renderer in the same fingerprinted production bundle.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const rel = file => path.relative(root, file).split(path.sep).join('/');
const excluded = new Set(['src/generated', 'public/course-version.json']);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .sort((a,b)=>a.name.localeCompare(b.name,'en'))
    .flatMap(entry=>{
      const file=path.join(dir, entry.name);
      if(excluded.has(rel(file)))return [];
      return entry.isDirectory()?walk(file):entry.isFile()?[file]:[];
    });
}
const files=[...walk(path.join(root,'src')),...walk(path.join(root,'public')),
  path.join(root,'package.json'),path.join(root,'package-lock.json'),__filename]
  .sort((a,b)=>rel(a).localeCompare(rel(b),'en'));
const hash=crypto.createHash('sha256');
for(const file of files){
  const data=fs.readFileSync(file);
  hash.update(rel(file)+'\0'+data.length+'\0').update(data);
}
const revision=hash.digest('hex').slice(0,16);
const lessonDir=path.join(root,'public','lessons');
const lessons=Object.fromEntries(fs.readdirSync(lessonDir).filter(f=>f.endsWith('.md')).sort()
  .map(f=>['/lessons/'+f,fs.readFileSync(path.join(lessonDir,f),'utf8')]));
const metadata=JSON.parse(fs.readFileSync(path.join(root,'src','lessons','db.json'),'utf8'));
for(const lesson of metadata)if(!lessons[lesson.markdownUrl])throw Error('Missing lesson: '+lesson.markdownUrl);
if(!lessons['/lessons/research.md'])throw Error('Missing research page');
fs.mkdirSync(path.join(root,'src','generated'),{recursive:true});
fs.writeFileSync(path.join(root,'src','generated','course.json'),JSON.stringify({revision,lessons})+'\n');
fs.writeFileSync(path.join(root,'public','course-version.json'),JSON.stringify({revision})+'\n');
console.log('Course version:',revision, 'documents:',Object.keys(lessons).length);
