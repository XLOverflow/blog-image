const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const C={blue:'#0072B2',verm:'#D55E00',sky:'#56B4E9',orange:'#E69F00',ink:'#000',gray:'#666',fillG:'#F2F2F2',fillS:'#DCEAF5',fillV:'#F6DCCB'};
let o=[];
const rect=(x,y,w,h,fill,stroke=C.ink,sw=1)=>o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`);
const text=(x,y,t,{size=15,anchor='middle',fill=C.ink,bold=false,mono=false}={})=>o.push(`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${bold?700:400}" ${mono?'class="c"':''}>${t}</text>`);
const V=s=>`<tspan class="m">${s}</tspan>`;
async function render(w,h,out){
 const html=`<!doctype html><body style="margin:0;background:#fff"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><style>text{font-family:'Liberation Sans',Arial,sans-serif}.m{font-family:'Liberation Serif','DejaVu Serif',serif;font-style:italic}.c{font-family:'Liberation Mono','DejaVu Sans Mono',monospace}</style>${o.join('')}</svg></body>`;
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});
 const f=path.resolve(out+'.html');fs.writeFileSync(f,html);await p.goto('file://'+f);await p.screenshot({path:out});await b.close();fs.unlinkSync(f);}
module.exports={C,rect,text,V,render};
