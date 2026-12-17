import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const inputDir=process.env.MAKEFUN_INPUT_DIR || '/input', outputDir=process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName=readdirSync(inputDir).find(n=>n.endsWith('.in'));
if(inputName===undefined) throw new Error('No .in input file found');
const inputPath=join(inputDir,inputName);
let text=readFileSync(inputPath,'utf8');
text=text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g,'[KEY]');
text=text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,'[EMAIL]');
text=text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g,'[CARD]');
mkdirSync(outputDir,{recursive:true});
writeFileSync(join(outputDir,inputName.replace(/\.in$/,'.out')),text);


