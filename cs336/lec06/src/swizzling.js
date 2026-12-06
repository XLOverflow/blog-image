// Bank conflict vs. swizzling (8 banks shown; real shared memory has 32)
const {C,rect,text,V,render}=require('./style.js');
const n=8,s=40,COL=2;
function panel(ox,swz,label,cap,note,color,fill){
 text(ox+n*s/2,24,'shared memory banks',{size:12.5,fill:C.gray});
 for(let b=0;b<n;b++) text(ox+b*s+s/2,46,`B${b}`,{size:12.5,fill:C.gray});
 for(let r=0;r<n;r++){
  text(ox-12,58+r*s+s/2+5,`${r}`,{size:12.5,fill:C.gray,anchor:'end'});
  for(let b=0;b<n;b++){
   const c=swz?(b^r):b; const hit=c===COL;
   rect(ox+b*s,56+r*s,s,s,hit?fill:'#fff');
   text(ox+b*s+s/2,56+r*s+s/2+5,`${r},${c}`,{size:12.5,fill:hit?color:C.gray,bold:hit});
  }}
 text(ox-46,56+n*s/2+5,`row ${V('r')}`,{size:12.5,fill:C.gray});
 text(ox+n*s/2,56+n*s+26,note,{size:14,fill:color});
 text(ox+n*s/2,56+n*s+56,`<tspan font-weight="700">(${label})</tspan> ${cap}`);
}
panel(80,false,'a',`Plain layout: (${V('r')}, ${V('c')}) in bank ${V('c')}`,'column 2 → 8 threads hit bank B2: 8-way conflict',C.verm,C.fillV);
panel(500,true,'b',`Swizzled: (${V('r')}, ${V('c')}) in bank ${V('c')} XOR ${V('r')}`,'column 2 → one access per bank: no conflict',C.blue,C.fillS);
render(850,445,process.argv[2]);
