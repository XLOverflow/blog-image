// Building a tile's address matrix by broadcasting
const {C,rect,text,V,render}=require('./style.js');
const w=58,h=38;
function grid(x,y,rows,fill,color){rows.forEach((row,i)=>row.forEach((v,j)=>{rect(x+j*w,y+i*h,w,h,fill);text(x+j*w+w/2,y+i*h+h/2+5,v,{color,size:14});}));}
const y0=74;
text(140+w/2,34,'indices_m[:, None] * stride_am',{size:12.5,mono:true}); text(140+w/2,54,'shape [2, 1]',{size:12.5,fill:C.gray});
grid(140,y0,[['16'],['24']],C.fillG);
text(300,y0+h+5,'+',{size:20});
text(380+1.5*w,34,'indices_k[None, :] * stride_ak',{size:12.5,mono:true}); text(380+1.5*w,54,'shape [1, 3]',{size:12.5,fill:C.gray});
grid(380,y0+h/2,[['0','1','2']],C.fillG);
text(620,y0+h+5,'=',{size:20});
text(670+1.5*w,34,'a_ptrs - a_ptr',{size:12.5,mono:true}); text(670+1.5*w,54,'shape [2, 3]',{size:12.5,fill:C.gray});
grid(670,y0,[['16','17','18'],['24','25','26']],C.fillS);
text(450,190,'indices_m = [2, 3],  stride_am = 8;   indices_k = [0, 1, 2],  stride_ak = 1',{size:12.5,fill:C.gray});
text(450,214,'each entry is the flat offset of one element of the tile: row × 8 + col',{size:12.5,fill:C.gray});
render(900,232,process.argv[2]);
