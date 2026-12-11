// usage: node tools/nt/lxx.mjs Isa.7.14 Hos.11.1-2  -> Rahlfs LXX text (needs tools/nt/setup.sh). Book names: Rahlfs (Ps = LXX numbering, Jer = LXX order).
import fs from 'fs';
import path from 'path'; import { fileURLToPath } from 'url';
const D=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../.gk/lxx')+'/';
const vs=fs.readFileSync(D+'08_versification/001_verse_c_modified_KEEP.csv','utf8').trim().split('\n').map(l=>l.split('\t'));
const idx=new Map(vs.map(([r,s],i)=>[r,i]));
const words=fs.readFileSync(D+'01_wordlist_unicode/text_accented.csv','utf8').split('\n').map(l=>l.split('\t')[2]);
for(const a of process.argv.slice(2)){
  let [bk,ch,v]=a.split('.'); let [v1,v2]=v.split('-'); v2=v2||v1;
  for(let x=+v1;x<=+v2;x++){const r=`${bk}.${ch}.${x}`; const i=idx.get(r); if(i===undefined){console.log(r,'(not found)');continue;}
    const s=+vs[i][1], e=i+1<vs.length?+vs[i+1][1]:words.length; console.log(r+': '+words.slice(s-1,e-1).join(' '));}
}
