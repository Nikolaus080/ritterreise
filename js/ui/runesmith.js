// Runenmeister (Abschnitt 13, 22.12.): Bruchstücke eines Artefakts und seine Werkstatt, in der sie zum Siegelring verschmelzen.
// Alles auf Canvas gezeichnet, Vorlage: entwuerfe/runenmeister.html. Grafiken entstehen erst beim ersten Zeigen.

import { h } from './dom.js';
import { ARTIFACTS, PARTS } from '../game/skilltree.js';

const still = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
/* ---------- Pixel-Werkzeug ---------- */
const OUT='#17131c';
function spr(w,h,draw,outline=true){
  const g=Array(w*h).fill(null);
  const a={w,h,
    p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)g[y*w+x]=c;},
    g(x,y){return x>=0&&y>=0&&x<w&&y<h?g[y*w+x]:null;},
    r(x,y,W,H,c){for(let j=0;j<H;j++)for(let i=0;i<W;i++)a.p(x+i,y+j,c);},
    e(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1.02)a.p(x,y,typeof c==='function'?c(x,y):c);},
    f(pts,c){for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[X,Y]=pts[i],[U,V]=pts[j];if((Y>y+.01)!==(V>y+.01)&&x<(U-X)*(y+.01-Y)/(V-Y)+X)s=!s;}if(s)a.p(x,y,typeof c==='function'?c(x,y):c);}},
    l(x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)a.p(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c);},
    t(rows,x,y,m){rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(m[ch])a.p(x+i,y+j,m[ch]);}));}};
  draw(a);
  if(outline){const o=g.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!g[y*w+x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>a.g(x+i,y+j)))o[y*w+x]=OUT;return{w,h,g:o};}
  return{w,h,g};
}
function toCanvas(s,filter){const c=document.createElement('canvas');c.width=s.w;c.height=s.h;const x=c.getContext('2d');s.g.forEach((v,i)=>{if(!v)return;const X=i%s.w,Y=i/s.w|0;const q=filter?filter(X,Y,v):v;if(q){x.fillStyle=q;x.fillRect(X,Y,1,1);}});return c;}

/* ---------- Acht Artefakte (32 × 32) ---------- */
const ART_DATA=[
 { n: 'Wolfssiegel', c:'#E8B33C',d(a){
   a.e(15.5,15.5,14,14,(x,y)=>x+y<24?'#F6D777':x+y<40?'#D79B2E':'#9A661B');a.e(15.5,15.5,11,11,(x,y)=>x+y<31?'#6E2A2A':'#571F23');
   a.f([[7,6],[12,10],[20,10],[25,6],[25,16],[21,22],[17,26],[15,26],[11,22],[7,16]],(x,y)=>x<16?'#C9CED6':'#949CAA');
   a.f([[8,8],[11,11],[8,14]],'#5B6170');a.f([[24,8],[24,14],[21,11]],'#5B6170');a.r(11,15,3,2,'#F6D777');a.r(18,15,3,2,'#F6D777');a.p(12,16,OUT);a.p(19,16,OUT);
   a.f([[13,18],[19,18],[18,25],[14,25]],'#EEF1F5');a.r(14,21,4,2,OUT);a.l(16,23,16,24,OUT);}},
 { n: 'Schädelstab', c:'#D9573F',
  // Trophäe in der linken Faust des Orkhäuptlings (endboss_ork.js): Wolfsschädel, Seil mit Knoten, Fellsträhnen
  part(x,y){return y+zz(x)*.5<14.5?4:y<22&&x+zz(y)*.4<13?0:y<22&&x+zz(y)*.4>18.5?1:y+zz(x)*.5<22.5?2:3;},cen:[[9,18],[22,18],[15.5,18],[15.5,27],[15.5,8]],d(a){
   a.r(14,13,4,18,'#C2A36B');for(let y=13;y<31;y+=2){a.r(14,y,4,1,'#8A7040');a.p(14,y+1,'#E3CB98');}
   a.r(14,28,4,3,'#626C76');a.r(14,28,4,1,'#C9D1D8');a.r(14,23,4,2,'#8E2F2A');
   a.r(7,14,18,3,'#C2A36B');a.r(7,16,18,1,'#8A7040');for(const x of[9,12,19,22])a.r(x,14,1,3,'#8A7040');a.r(13,13,6,5,'#C2A36B');a.r(13,17,6,1,'#8A7040');a.l(13,13,18,17,'#8A7040');
   for(const[x,h]of[[7,5],[10,7],[20,7],[23,5]]){a.r(x,17,2,h,'#8A6E4B');a.r(x+1,17,1,h,'#5C4630');a.r(x,17,2,1,'#E0B64A');a.p(x,17+h,'#5C4630');}
   a.f([[7,3],[10,1],[22,1],[25,3],[25,9],[22,11],[10,11],[7,9]],(x,y)=>x<12?'#FFFDF6':x<22?'#F1EDE4':'#C9BFA8');a.f([[7,4],[5,0],[11,2]],'#F1EDE4');a.f([[25,4],[27,0],[21,2]],'#C9BFA8');
   a.r(9,5,5,3,OUT);a.r(18,5,5,3,OUT);a.r(11,6,2,1,'#FF5A4A');a.r(19,6,2,1,'#FF5A4A');a.r(15,8,2,2,OUT);
   a.r(10,11,12,2,'#C9BFA8');for(const x of[10,13,16,19])a.r(x,11,2,2,'#FFFDF6');for(const x of[12,15,18])a.p(x,12,OUT);a.l(15,2,17,4,'#C9BFA8');}},
 { n: 'Kristallherz', c:'#5CC4EA',d(a){
   const f=(x,y)=>x<10&&y<16?'#D7F6FF':x<16?(y<16?'#8FE0FA':'#56B9E6'):x<23?(y<14?'#56B9E6':'#3489C4'):'#22639C';
   a.e(9.5,10.5,7.5,7.5,f);a.e(21.5,10.5,7.5,7.5,f);a.f([[2,12],[29,12],[27,18],[16,30],[15,30],[4,18]],f);
   a.l(15,8,15,28,'#D7F6FF');a.l(15,15,4,13,'#D7F6FF');a.l(16,15,27,13,'#8FE0FA');a.l(15,15,8,22,'#8FE0FA');a.l(16,15,23,22,'#22639C');a.r(7,6,3,2,'#FFFFFF');}},
 { n: 'Moorspiegel', c:'#7FC45A',d(a){
   a.r(14,22,4,8,'#4E7A35');a.r(14,22,1,8,'#7FB155');a.e(15.5,12.5,12,12,(x,y)=>x+y<26?'#8CBF5A':'#4A7232');a.e(15.5,12.5,9,9,(x,y)=>x+y<20?'#D9F5E6':x+y<30?'#7CC9B4':'#3D8A84');
   a.l(10,15,17,7,'#FFFFFF');a.l(13,17,20,9,'#EAFBF3');for(const[x,y]of[[15,1],[4,12],[27,12],[7,4],[24,4]]){a.r(x-1,y,3,2,'#D06AA8');a.p(x,y,'#FFD7EC');}a.r(12,29,8,2,'#8CBF5A');}},
 { n: 'Drachenauge', c:'#F0592E',d(a){
   a.e(15.5,15.5,14,14,(x,y)=>((x+(y>>2)%2*2)%5===0||y%4===0)?'#6B1518':x+y<28?'#D9432F':'#9E2420');
   a.f([[2,16],[9,8],[22,8],[29,16],[22,24],[9,24]],OUT);a.f([[4,16],[10,10],[21,10],[27,16],[21,22],[10,22]],(x,y)=>Math.hypot(x-15.5,y-15.5)<4?'#FFF2A0':Math.hypot(x-15.5,y-15.5)<7?'#FFC531':'#E9861E');
   a.f([[16,9],[18,16],[16,23],[15,23],[13,16],[15,9]],OUT);a.r(11,12,2,2,'#FFFFFF');}},
 { n: 'Skarabäus', c:'#2FB2C4',d(a){
   for(const[x,y,u,v]of[[8,12,2,7],[8,18,1,18],[9,24,3,29],[23,12,29,7],[23,18,30,18],[22,24,28,29]]){a.l(x,y,u,v,'#C8902C');a.l(x,y+1,u,v+1,'#8C5D18');}
   a.e(15.5,19,9.5,11,(x,y)=>x<12?'#5FE0E6':x<20?'#2AA4BC':'#1B6E90');a.r(15,10,2,20,'#E9B93F');a.e(15.5,8,7,4,(x)=>x<15?'#F5D876':'#C8902C');a.e(15.5,4,4,3,'#1B6E90');a.r(12,3,2,2,'#FFF2A0');a.r(18,3,2,2,'#FFF2A0');
   a.e(15.5,17,3.5,3.5,(x,y)=>x+y<33?'#FF8A5C':'#C73A2B');a.r(9,24,4,1,'#E9B93F');a.r(19,24,4,1,'#E9B93F');}},
 { n: 'Frostkrone', c:'#9FD8F5',d(a){
   a.f([[2,27],[2,8],[8,15],[11,4],[15.5,12],[20,4],[23,15],[30,8],[30,27]],(x,y)=>(x*3+y)%11<4?'#E9FAFF':y<16?'#B4E4FA':'#79BCE6');
   a.r(2,22,28,6,'#4C82BE');a.r(2,22,28,1,'#CFEFFF');for(const x of[5,10,20,25]){a.r(x,24,2,2,'#E9FAFF');}a.e(15.5,24.5,3,3,(x,y)=>x+y<40?'#D9C7FF':'#8A6BD6');a.r(11,4,1,3,'#FFFFFF');a.r(20,4,1,3,'#FFFFFF');}},
 { n: 'Seelenlaterne', c:'#B06BEA',d(a){
   a.e(15.5,5,5,4,'#6B6478');a.e(15.5,5,3,2,null);a.f([[8,10],[12,6],[20,6],[24,10]],'#8B839A');a.r(7,10,18,3,'#6B6478');a.r(8,13,16,13,'#2B1840');
   a.f([[16,13],[21,19],[19,25],[12,25],[10,19]],(x,y)=>y<18?'#8B45D0':'#B978F2');a.f([[16,17],[18,21],[17,25],[14,25],[13,21]],'#F2DCFF');
   a.r(8,13,2,13,'#8B839A');a.r(22,13,2,13,'#4C4658');a.r(15,13,1,4,'#4C4658');a.r(7,26,18,3,'#6B6478');a.r(5,29,22,2,'#4C4658');a.r(7,10,18,1,'#B5AEC2');}}
];
// Fünf Teile: 0–3 außen, 4 = Mittelstück vom Endboss. Zackige Bruchkanten.
const zz=v=>[0,1,2,1,0,-1,-2,-1][((v%8)+8)%8];
function part(x,y){const dx=x-15.5,dy=y-15.5;if(Math.abs(dx+zz(y)*.6)+Math.abs(dy+zz(x)*.6)<8.5)return 4;return (dx+zz(y)>0?1:0)+(dy+zz(x+3)>0?2:0);}
const CEN=[[8,8],[23,8],[8,23],[23,23],[15.5,15.5]];
function ringSprite(col){return toCanvas(spr(34,40,a=>{
  a.e(16.5,26,13,12.5,(x,y)=>x<8?'#FFE58A':x<22?'#E8B33C':'#A86D1C');a.e(16.5,26.5,9,8.5,null);a.l(6,30,11,36,'#FFF6D0');
  a.f([[5,9],[10,2],[24,2],[29,9],[24,17],[10,17]],(x,y)=>x+y<17?'#FFF0B0':x+y<32?'#E8B33C':'#A86D1C');
  a.f([[8,9],[12,4],[22,4],[26,9],[22,15],[12,15]],col);a.l(12,5,15,5,'#FFFFFF');a.l(10,7,11,6,'#FFFFFF');
  a.l(16,6,16,13,'#FFFBF2');a.l(16,6,19,8,'#FFFBF2');a.l(19,8,16,10,'#FFFBF2');a.l(16,10,19,13,'#FFFBF2');}));}

/* ---------- Werkstatt ---------- */
const W=130,H=176;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const flame=['#FFF2A0','#FFC531','#F0792E','#C73A2B'];
const RUNES=[['.#.','##.','.##','.#.'],['#.#','###','#.#','#.#'],['##.','#.#','##.','#..'],['#..','##.','#.#','#..'],['###','#..','##.','#..'],['#.#','.#.','.#.','#.#'],['.#.','#.#','#.#','.#.'],['##.','.#.','.#.','.##']];
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t), cl=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const CX=65,CY=92,DUR=4200;
let finish=()=>{};
let mode='idle',t0=0,A=null,spark=[],cx=null;
function glow(x,y,r,c,al){const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');cx.globalAlpha=al;cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r);cx.globalAlpha=1;}
let ART=null,room,body,arm,hammer,table;
/** Zeichnet alle Grafiken einmal, erst wenn sie gebraucht werden. */
function build(){
if(ART)return;
ART=ART_DATA;
ART.forEach(A=>{const s=spr(32,32,A.d),pt=A.part||part,edge=(x,y)=>pt(x,y)!==pt(x+1,y)||pt(x,y)!==pt(x,y+1);A.cen=A.cen||CEN;A.full=toCanvas(s);A.parts=[0,1,2,3,4].map(k=>toCanvas(s,(x,y,v)=>pt(x,y)===k?v:null));
  A.gap=[0,1,2,3,4].map(k=>toCanvas(s,(x,y,v)=>pt(x,y)!==k?null:v===OUT||edge(x,y)?'#6A5C72':'#332839'));});
ART.forEach((A,i)=>{A.ring=ringSprite(i?A.c:'#B8322A');});
room=toCanvas(spr(W,H,a=>{
  a.r(0,0,W,H,'#2C2430');
  for(let y=8;y<120;y+=8)for(let x=-(y/8%2)*8;x<W;x+=16){const c=['#4A3E4C','#443948','#514452','#3E3442'][rnd()*4|0];a.r(x,y,15,7,c);a.r(x,y,15,1,'#5E5060');}
  a.r(0,0,W,8,'#4B2E1C');a.r(0,6,W,2,'#2E1A10');a.r(0,1,W,1,'#6E4629');for(const x of[20,104]){a.r(x,0,6,118,'#5A3821');a.r(x,0,1,118,'#7C5231');a.r(x+5,0,1,118,'#38200F');}
  // Esse links
  a.r(0,62,34,56,'#5B5560');a.r(0,62,34,3,'#7E7785');for(let y=70;y<118;y+=8)for(let x=(y/8%2|0)*5;x<34;x+=11)a.l(x,y,x+9,y,'#48424E');
  a.e(15,92,12,16,'#1A0F12');a.r(3,92,25,16,'#1A0F12');a.r(4,30,24,32,'#4C4652');a.r(4,30,2,32,'#6B6473');a.r(1,58,30,4,'#6B6473');
  // Regal rechts
  for(const y of[44,64,84]){a.r(98,y,32,3,'#7C5231');a.r(98,y+3,32,1,'#2E1A10');}
  [[100,'#8E2F2A',10],[104,'#2F5DA6',12],[108,'#2E7D4F',9],[112,'#A0720E',11]].forEach(([x,c,h])=>{a.r(x,44-h,4,h,c);a.r(x,44-h+2,4,1,'#F2CC5C');});
  a.e(122,39,4,5,'#7CC9B4');a.r(121,31,3,4,'#D9F5E6');a.e(103,59,3.5,4.5,'#B978F2');a.r(102,52,3,3,'#E5D3F7');a.e(112,59,3.5,4.5,'#F0592E');a.r(111,52,3,3,'#FFD7B8');a.f([[119,64],[121,54],[124,51],[127,56],[128,64]],(x)=>x<123?'#D7F6FF':'#56B9E6');
  a.r(100,78,12,6,'#D9C49A');a.r(100,78,2,6,'#B79A68');a.r(114,76,10,8,'#8A5A30');a.r(118,78,2,3,'#F2CC5C');
  // Runenbanner
  a.f([[52,8],[78,8],[78,34],[65,41],[52,34]],'#6E2330');a.l(54,8,54,33,'#F2CC5C');a.l(76,8,76,33,'#F2CC5C');
  // Boden
  a.r(0,118,W,58,'#3A2A24');for(let y=122;y<H;y+=9){a.r(0,y,W,1,'#2A1C18');}for(let y=118;y<H;y+=9)a.r((y*7)%W,y,1,9,'#2A1C18');
},false));
body=toCanvas(spr(56,62,a=>{
  // Schultern, Hemd, Schürze
  a.f([[5,40],[12,29],[44,29],[51,40],[50,61],[6,61]],(x,y)=>x<16?'#3E6E78':x<40?'#2E5560':'#1F3D47');
  a.r(17,32,22,29,'#7A4B28');a.r(17,32,2,29,'#9A6637');a.r(36,32,3,29,'#55321A');a.l(17,32,13,28,'#7A4B28');a.l(38,32,42,28,'#55321A');
  // Kopf
  a.e(27.5,17,10,11,(x,y)=>x<25?'#F0BE96':x<34?'#D99B72':'#B47550');a.r(16,16,2,5,'#D99B72');a.r(38,16,2,5,'#B47550');
  // Schutzbrille
  a.r(17,9,21,2,'#5F3B1E');a.e(22.5,9.5,3.5,3.5,'#E8B33C');a.e(32.5,9.5,3.5,3.5,'#A86D1C');a.e(22.5,9.5,2,2,'#8FE0FA');a.e(32.5,9.5,2,2,'#56B9E6');a.p(22,9,'#FFFFFF');a.p(32,9,'#FFFFFF');
  // Augen, Brauen, Nase
  a.r(21,17,3,2,'#FFFBF2');a.r(31,17,3,2,'#FFFBF2');a.r(22,17,2,2,OUT);a.r(31,17,2,2,OUT);a.r(19,14,6,2,'#8C3A18');a.r(30,14,6,2,'#8C3A18');a.e(27.5,20,3,2.5,'#E9A27C');
  // Bart
  a.f([[16,19],[20,23],[27,23],[35,23],[40,19],[40,31],[36,43],[31,52],[28,56],[24,52],[19,43],[16,31]],(x,y)=>(x+(y>>2))%6===0?'#8C3A18':x<24?'#E27A3A':x<33?'#C75A26':'#A34519');
  a.f([[18,23],[27,21],[37,23],[33,27],[28,25],[22,27]],'#E88B4C');a.r(25,27,6,1,'#5A1F12');
  a.r(23,44,10,3,'#F2CC5C');a.r(23,46,10,1,'#A86D1C');a.r(26,50,4,2,'#F2CC5C');
}));
arm=toCanvas(spr(18,26,a=>{a.f([[3,1],[12,1],[14,14],[4,14]],(x)=>x<8?'#3E6E78':'#2E5560');a.r(4,13,10,3,'#E8B33C');a.r(5,16,8,6,'#D99B72');a.r(5,21,9,4,'#B47550');}));
hammer=toCanvas(spr(20,32,a=>{a.r(9,10,3,21,'#8A5A30');a.r(9,10,1,21,'#B07A45');a.r(2,2,17,9,'#8B93A2');a.r(2,2,17,2,'#C9CED6');a.r(16,2,3,9,'#5B6170');a.l(9,4,9,9,'#8FE0FA');a.l(9,4,12,6,'#8FE0FA');a.l(9,7,12,9,'#8FE0FA');a.r(9,28,3,3,'#E8B33C');}));
table=toCanvas(spr(118,56,a=>{
  a.r(8,30,10,26,'#5A3821');a.r(8,30,2,26,'#7C5231');a.r(100,30,10,26,'#4B2E1C');
  a.f([[10,2],[108,2],[117,22],[1,22]],(x,y)=>(y*5+(x>>4)*3)%7===0?'#7C5231':'#99683F');a.r(1,22,116,8,'#6B4327');a.r(1,22,116,1,'#B98553');a.r(1,29,116,1,'#38200F');
  for(const x of[8,56,106]){a.r(x,24,4,4,'#A86D1C');a.p(x+1,25,'#FFE58A');}
  a.e(58.5,12,38,8.5,'#5B5560');a.e(58.5,11,38,8,'#8B8494');a.e(58.5,11,33,6.5,'#6B6473');a.e(58.5,11,24,4.5,'#837C8E');
}));
}
function frame(now){
  const T=mode==='run'?now-t0:mode==='done'?DUR:0, tick=now/110|0;
  cx.setTransform(1,0,0,1,0,0);
  const hit=cl(T,2350,2500), sh=mode==='run'&&T>2480&&T<2760?((tick%2)*2-1):0;cx.translate(sh,0);
  cx.drawImage(room,0,0);
  // Feuer in der Esse
  for(let i=0;i<11;i++){const h=5+((tick*(i+3)*7+i*5)%9);for(let j=0;j<h;j++){cx.fillStyle=flame[Math.min(3,j/h*4|0)];cx.fillRect(4+i*2,107-j,2,1);}}
  cx.fillStyle='#3A1A14';cx.fillRect(3,107,24,2);glow(15,98,46,'#F0792E',.34+.05*(tick%3));
  // Rune am Banner
  cx.fillStyle=T>300||mode==='done'?A.c:'#F2CC5C';RUNES[3].forEach((r,j)=>[...r].forEach((c,i)=>c==='#'&&cx.fillRect(60+i*4,14+j*5,4,5)));
  // Runenmeister, atmet leicht; hebt den Hammer und schlägt zu
  const br=mode==='run'?0:(now/700|0)%2, up=ease(cl(T,1300,2200))*(1-hit);
  cx.drawImage(body,37,44+br);cx.drawImage(arm,33,75+br);
  const ay=75+br-Math.round(up*26)+Math.round(hit*(1-cl(T,2700,3100))*6);cx.drawImage(arm,79,ay);
  cx.save();cx.translate(89,ay+22);cx.rotate((up*.5-hit*(1-cl(T,2700,3100))*.9));cx.drawImage(hammer,-10,-24);cx.restore();
  cx.drawImage(table,6,104);
  const lit=mode==='idle'?0:mode==='done'?8:Math.floor(cl(T,300,1900)*8.99);
  for(let i=0;i<8;i++){const an=i/8*6.283+.39,x=64+Math.cos(an)*30,y=115+Math.sin(an)*5.5;cx.fillStyle=i<lit?A.c:'#4A4454';RUNES[i].forEach((r,j)=>{if(j%2===0||j===1)[...r].forEach((c,k)=>c==='#'&&cx.fillRect(Math.round(x)-1+k,Math.round(y)-1+(j>>1),1,1));});}
  if(lit)glow(64,114,40,A.c,.1+lit*.045);
  // Fragmente
  if(T<2500&&mode!=='done'){const lift=ease(cl(T,150,1100)),spin=cl(T,900,2450),sp=spin*spin*11,rad=1-ease(cl(T,1900,2450));
    for(let k=0;k<5;k++){const bx=[36,49,79,92,64][k],by=[113,119,119,113,115][k],an=k/5*6.283-1.57+sp;
      const x=bx+(CX+Math.cos(an)*30*rad-bx)*lift,y=by+(CY+Math.sin(an)*22*rad-by)*lift+(mode==='idle'?0:Math.sin(now/160+k)*1.2*lift);
      if(lift>.1)glow(x,y,13,A.c,.5*lift);cx.drawImage(A.parts[k],Math.round(x-A.cen[k][0]),Math.round(y-A.cen[k][1]));
      if(mode==='run'&&spin>0&&tick%2===k%2)spark.push({x,y,vx:(Math.random()-.5)*.5,vy:-.3-Math.random()*.4,l:22,c:A.c});}}
  // Licht und Ring
  if(T>=2450){const q=cl(T,2450,2900),b=mode==='done'?1:ease(q);cx.globalAlpha=.42*b;cx.fillStyle='#FFF0B0';cx.beginPath();cx.moveTo(54,114);cx.lineTo(76,114);cx.lineTo(90,8);cx.lineTo(40,8);cx.fill();cx.globalAlpha=1;
    for(let i=0;i<8;i++){const an=i/8*6.283+now/1400;cx.globalAlpha=.5*b;cx.strokeStyle='#FFE58A';cx.lineWidth=2;cx.beginPath();cx.moveTo(CX+Math.cos(an)*20,88+Math.sin(an)*20);cx.lineTo(CX+Math.cos(an)*31,88+Math.sin(an)*31);cx.stroke();}cx.globalAlpha=1;
    const ry=CY-4*ease(cl(T,2600,3700))+(T>=3700||mode==='done'?Math.sin(now/400)*1.5:0);glow(CX,ry,30,'#FFF0B0',.8);cx.imageSmoothingEnabled=false;cx.drawImage(A.ring,CX-17,Math.round(ry)-20);
    if(tick%3===0&&spark.length<60)spark.push({x:45+Math.random()*40,y:ry+20-Math.random()*40,vx:0,vy:-.3,l:20,c:'#FFF0B0'});}
  if(mode==='run'&&T>2450&&T<2480)for(let i=0;i<26;i++){const an=Math.random()*6.283,v=.8+Math.random()*2;spark.push({x:CX,y:CY,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:30,c:i%2?A.c:'#FFF0B0'});}
  spark=spark.filter(s=>s.l-->0);for(const s of spark){s.x+=s.vx;s.y+=s.vy;cx.fillStyle=s.c;cx.fillRect(Math.round(s.x),Math.round(s.y),s.l>12?2:1,s.l>12?2:1);}
  cx.setTransform(1,0,0,1,0,0);
  const fl=T>=2440&&mode==='run'?1-cl(T,2440,2800):0;if(fl>0){cx.globalAlpha=fl*.9;cx.fillStyle='#FFFBF2';cx.fillRect(0,0,W,H);cx.globalAlpha=1;}
  if(mode==='run'&&T>=DUR)finish();
}

// ---------- Für die App ----------
const small=(w,hh,label)=>h('canvas',{width:w,height:hh,class:'rune-pix',role:'img','aria-label':label});
/** Artefakt einer Region mit seinen Lücken. have = gefundene Teile. */
export function artifactPic(idx,have){
  build();
  const c=small(32,32,`${ARTIFACTS[idx].name}, ${have.length} von ${PARTS} Bruchstücken`),x=c.getContext('2d');
  for(let k=0;k<PARTS;k++)x.drawImage(have.includes(k)?ART[idx].parts[k]:ART[idx].gap[k],0,0);
  return c;
}
export function ringPic(idx=0){build();const c=small(34,40,'Siegelring');c.getContext('2d').drawImage(ART[idx].ring,0,0);return c;}

/** Werkstatt öffnen. onMerge wird einmal gerufen, sobald der Ring fertig ist, onClose beim Verlassen. */
export function openRunesmith(idx,{onMerge,onClose}){
  build();
  A=ART[idx];spark=[];mode='idle';
  let raf=0,saved=false;
  const scene=h('canvas',{width:W,height:H,class:'rune-scene',role:'img','aria-label':'Werkstatt des Runenmeisters'});
  cx=scene.getContext('2d');cx.imageSmoothingEnabled=false;
  const title=h('h2',{id:'rune-title'}),text=h('p',{role:'status'});
  const go=h('button',{class:'btn btn-block rune-go',type:'button'}),leave=h('button',{class:'btn btn-block rune-leave',type:'button'},'Später');
  const say=()=>{
    const d=mode==='done';
    title.textContent=d?'Siegelring':'Runenmeister';
    text.textContent=d?'Er ersetzt im Skilltree ein fehlendes Siegel, und du steigst trotzdem im Titel auf. Bestehst du die Prüfung später selbst, öffnet sich auch das Talent.'
      :mode==='run'?'Zurück vom Tisch, es wird hell …':`„${ARTIFACTS[idx].name}, in fünf Teilen. Leg sie auf den Tisch, ich mache dir einen Siegelring daraus.“`;
    go.textContent=d?'Siegelring nehmen':mode==='run'?'Überspringen':'Bruchstücke verschmelzen';
    leave.hidden=mode!=='idle';
  };
  const save=()=>{if(!saved){saved=true;onMerge();}};
  finish=()=>{if(mode==='done')return;mode='done';save();say();};
  const shut=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',key);box.remove();document.body.classList.remove('rune-open');onClose?.();};
  const key=e=>{if(e.key==='Escape'&&mode!=='run')shut();};
  go.addEventListener('click',()=>{if(mode==='idle'){save();if(still()){finish();return;}mode='run';t0=performance.now();say();}else if(mode==='run')finish();else shut();});
  leave.addEventListener('click',shut);
  scene.addEventListener('click',()=>{if(mode==='run')finish();});
  const box=h('div',{class:'rune-shop',role:'dialog','aria-modal':'true','aria-labelledby':'rune-title'},scene,h('div',{class:'rune-say'},title,text,go,leave));
  document.addEventListener('keydown',key);
  document.body.append(box);
  document.body.classList.add('rune-open');
  say();
  const loop=n=>{frame(n);raf=requestAnimationFrame(loop);};
  raf=requestAnimationFrame(loop);
  go.focus({preventScroll:true});
}
