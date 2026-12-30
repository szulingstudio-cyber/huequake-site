// The three Huequake logo films, drawn live so they stay sharp at any size. 12 s each, looping.
// <canvas data-film="1|2|3">: 1 the drop, 2 flowing colour, 3 the endless dive.
{
const O='#ff5a2b',I='#14121c',P='#f6f1ea',U='#2638c4',B='#ffb9cf',A='#d8f04a',F='#0f3a2d',L='#c8b8ff',S='#8fd6f7';
const C={signal:[O,I,P],blackout:[I,P,O],paper:[P,I,O],ultra:[U,B,O],blush:[B,U,O],acid:[A,I,B],forest:[F,B,A],lilac:[L,I,O],sky:[S,U,P]}; // ground, bars, dot
const WM=new Path2D("M7.24 0V-72.33H16.52V-45.34H17.2Q19.64 -48.5 22.69 -50.35Q25.74 -52.19 29.18 -53.01Q32.62 -53.83 36.22 -53.83Q42.24 -53.83 46.5 -51.94Q50.77 -50.06 53.05 -45.94Q55.34 -41.83 55.34 -35.02V0H46.03V-33.54Q46.03 -37.31 45.09 -39.69Q44.14 -42.08 42.41 -43.41Q40.68 -44.74 38.31 -45.25Q35.93 -45.77 33.12 -45.77Q28.87 -45.77 25.07 -43.88Q21.27 -41.99 18.9 -38.49Q16.52 -34.99 16.52 -30.03V0ZM84.83 1.2Q75.82 1.2 70.76 -3.13Q65.71 -7.45 65.71 -17.6V-52.63H74.99V-19.09Q74.99 -15.32 75.93 -12.93Q76.88 -10.54 78.61 -9.22Q80.34 -7.89 82.71 -7.37Q85.09 -6.86 87.9 -6.86Q92.17 -6.86 95.95 -8.78Q99.73 -10.71 102.11 -14.26Q104.5 -17.81 104.5 -22.6V-52.63H113.78V0H106.34L105.55 -8.55H104.77Q102.3 -4.91 99.1 -2.78Q95.9 -0.64 92.25 0.28Q88.61 1.2 84.83 1.2ZM149.93 1.2Q141.24 1.2 135.18 -1.76Q129.11 -4.72 125.95 -10.83Q122.78 -16.94 122.78 -26.3Q122.78 -35.63 125.91 -41.72Q129.04 -47.81 135.11 -50.82Q141.19 -53.83 149.99 -53.83Q158.69 -53.83 164.46 -50.81Q170.24 -47.8 173.11 -42.14Q175.97 -36.49 175.97 -28.47V-23.91H132.49Q132.62 -17.63 134.79 -13.73Q136.95 -9.83 140.89 -8.07Q144.83 -6.32 150.27 -6.32Q153.88 -6.32 156.78 -7.23Q159.68 -8.15 161.79 -9.72Q163.89 -11.3 165.09 -13.41Q166.29 -15.52 166.41 -17.89H175.6Q175.55 -14.02 173.93 -10.56Q172.31 -7.11 169.12 -4.47Q165.92 -1.83 161.12 -0.32Q156.32 1.2 149.93 1.2ZM132.55 -30.76H166.25Q166.25 -35.12 164.96 -38.08Q163.67 -41.04 161.4 -42.86Q159.13 -44.68 156.16 -45.48Q153.19 -46.28 149.77 -46.28Q144.76 -46.28 141.01 -44.64Q137.26 -42.99 135.12 -39.55Q132.98 -36.11 132.55 -30.76ZM224.33 17.66V-6.94H223.68Q221.69 -4.19 218.94 -2.37Q216.18 -0.56 212.78 0.32Q209.37 1.2 205.52 1.2Q198.5 1.2 193.34 -1.78Q188.19 -4.76 185.38 -10.85Q182.58 -16.94 182.58 -26.13Q182.58 -35.62 185.39 -41.74Q188.2 -47.86 193.47 -50.84Q198.74 -53.83 206.12 -53.83Q212.1 -53.83 216.78 -51.63Q221.47 -49.42 224.55 -44.7H225.26L226.17 -52.63H233.61V17.66ZM208.13 -6.8Q211.63 -6.8 214.58 -7.82Q217.54 -8.83 219.73 -11.03Q221.91 -13.22 223.13 -16.82Q224.35 -20.42 224.35 -25.57V-27.03Q224.35 -33.35 222.47 -37.51Q220.59 -41.68 216.97 -43.75Q213.36 -45.82 208.1 -45.82Q203.2 -45.82 199.65 -43.95Q196.09 -42.07 194.15 -37.99Q192.21 -33.92 192.21 -27.26V-25.31Q192.21 -18.9 194.07 -14.8Q195.93 -10.7 199.49 -8.75Q203.06 -6.8 208.13 -6.8ZM263.73 1.2Q254.72 1.2 249.66 -3.13Q244.61 -7.45 244.61 -17.6V-52.63H253.89V-19.09Q253.89 -15.32 254.83 -12.93Q255.78 -10.54 257.51 -9.22Q259.24 -7.89 261.61 -7.37Q263.99 -6.86 266.8 -6.86Q271.07 -6.86 274.85 -8.78Q278.63 -10.71 281.01 -14.26Q283.4 -17.81 283.4 -22.6V-52.63H292.68V0H285.24L284.45 -8.55H283.67Q281.2 -4.91 278 -2.78Q274.8 -0.64 271.15 0.28Q267.51 1.2 263.73 1.2ZM320.33 1.2Q316.71 1.2 313.3 0.47Q309.89 -0.26 307.19 -1.93Q304.49 -3.59 302.92 -6.44Q301.34 -9.29 301.34 -13.55Q301.34 -19.48 304.41 -23Q307.48 -26.53 313 -28.31Q318.52 -30.08 325.95 -30.65Q333.38 -31.21 342.01 -31.21V-35.8Q342.01 -39.47 340.67 -41.79Q339.34 -44.11 336.14 -45.21Q332.95 -46.31 327.28 -46.31Q322.21 -46.31 319.04 -45.27Q315.86 -44.23 314.4 -42.48Q312.94 -40.73 312.94 -38.56V-36.9H303.89Q303.79 -37.37 303.76 -37.84Q303.74 -38.32 303.74 -38.97Q303.74 -43.75 306.62 -47.07Q309.5 -50.39 314.97 -52.11Q320.44 -53.83 328.16 -53.83Q335.79 -53.83 340.92 -52.03Q346.04 -50.23 348.66 -46.53Q351.29 -42.83 351.29 -36.99V-10.1Q351.29 -8.11 352.09 -7.27Q352.89 -6.43 354.52 -6.43H358.93V-0.34Q357.51 0.23 355.55 0.66Q353.58 1.1 351.41 1.1Q348.17 1.1 346.34 -0.02Q344.51 -1.14 343.67 -3.1Q342.83 -5.06 342.56 -7.52H341.86Q339.58 -4.76 336.21 -2.8Q332.83 -0.83 328.79 0.18Q324.75 1.2 320.33 1.2ZM322.37 -6.43Q325.94 -6.43 329.43 -7.42Q332.92 -8.42 335.75 -10.22Q338.59 -12.02 340.3 -14.57Q342.01 -17.13 342.01 -20.24V-24.52Q331.88 -24.52 324.93 -23.68Q317.98 -22.84 314.44 -20.57Q310.9 -18.3 310.9 -13.99Q310.9 -11.24 312.47 -9.57Q314.04 -7.91 316.67 -7.17Q319.31 -6.43 322.37 -6.43ZM363.54 0V-72.33H372.82V-26.47L399.29 -52.63H410.74L390.42 -32.09L411.74 0H400.75L383.9 -25.87L372.82 -16.07V0ZM442.93 1.2Q434.24 1.2 428.18 -1.76Q422.11 -4.72 418.95 -10.83Q415.78 -16.94 415.78 -26.3Q415.78 -35.63 418.91 -41.72Q422.04 -47.81 428.11 -50.82Q434.19 -53.83 442.99 -53.83Q451.69 -53.83 457.46 -50.81Q463.24 -47.8 466.11 -42.14Q468.97 -36.49 468.97 -28.47V-23.91H425.49Q425.62 -17.63 427.79 -13.73Q429.95 -9.83 433.89 -8.07Q437.83 -6.32 443.27 -6.32Q446.88 -6.32 449.78 -7.23Q452.68 -8.15 454.79 -9.72Q456.89 -11.3 458.09 -13.41Q459.29 -15.52 459.41 -17.89H468.6Q468.55 -14.02 466.93 -10.56Q465.31 -7.11 462.12 -4.47Q458.92 -1.83 454.12 -0.32Q449.32 1.2 442.93 1.2ZM425.55 -30.76H459.25Q459.25 -35.12 457.96 -38.08Q456.67 -41.04 454.4 -42.86Q452.13 -44.68 449.16 -45.48Q446.19 -46.28 442.77 -46.28Q437.76 -46.28 434.01 -44.64Q430.26 -42.99 428.12 -39.55Q425.98 -36.11 425.55 -30.76Z"),WW=473.79999999999995,RING=["#f4c1d2","#f5c1d1","#f6c0d0","#f7c0cf","#f8c0ce","#f9bfcc","#fabfcb","#fbbeca","#fbbec9","#fcbdc7","#fcbdc6","#fdbcc5","#fdbbc3","#febbc2","#febac0","#ffb9bf","#ffb9bd","#ffb8bc","#ffb7ba","#ffb6b9","#ffb6b7","#ffb5b6","#ffb4b4","#ffb3b2","#ffb2b1","#ffb2af","#ffb1ad","#ffb0ac","#ffafaa","#ffaea9","#ffaea7","#ffada5","#ffaca4","#ffaba2","#ffaaa0","#ffa99f","#ffa89d","#ffa89b","#ffa79a","#ffa698","#ffa596","#ffa494","#ffa393","#ffa291","#ffa28f","#ffa18e","#ffa08c","#ff9f8a","#ff9e88","#ff9d87","#ff9c85","#ff9b83","#ff9b81","#ff9a80","#ff997e","#ff987c","#ff977a","#ff9679","#ff9577","#ff9475","#ff9373","#ff9271","#ff9270","#ff916e","#ff906c","#ff8f6a","#ff8e68","#ff8d67","#ff8c65","#ff8b63","#ff8a61","#ff895f","#ff885e","#ff875c","#ff875a","#ff8658","#ff8557","#ff8455","#ff8353","#ff8252","#ff8150","#ff804e","#ff7f4d","#ff7e4b","#ff7d4a","#ff7d49","#fe7c47","#fe7b46","#fe7a45","#fe7944","#fe7843","#fe7742","#fd7741","#fd7640","#fd753f","#fd743e","#fd733d","#fd723d","#fc723c","#fc713b","#fc703b","#fc6f3a","#fc6e3a","#fb6e39","#fb6d39","#fb6c39","#fb6b38","#fb6a38","#fa6a38","#fa6937","#fa6837","#fa6737","#f96637","#f96636","#f96536","#f96436","#f96336","#f86235","#f86235","#f86135","#f86035","#f75f35","#f75e34","#f75e34","#f75d34","#f65c34","#f65b34","#f65a34","#f55934","#f55933","#f55833","#f45733","#f45633","#f45633","#f35533","#f35434","#f25334","#f25334","#f15235","#f15135","#f05136","#ef5036","#ef5037","#ee4f38","#ed4f39","#ec4f39","#eb4e3a","#ea4e3b","#e94e3d","#e84e3e","#e74e3f","#e54d41","#e44e42","#e24e44","#e14e46","#df4e47","#de4e49","#dc4e4b","#da4f4d","#d84f4e","#d64f50","#d44f52","#d25054","#d05056","#ce5058","#cc515a","#ca515c","#c7515e","#c55260","#c35261","#c15263","#be5365","#bc5367","#ba5369","#b7546b","#b5546d","#b2546e","#b05470","#ad5472","#ab5474","#a95475","#a65577","#a45579","#a1557b","#9f557c","#9c557e","#9a557f","#975481","#955483","#935484","#905486","#8e5487","#8b5489","#89538a","#86538c","#84538d","#81538f","#7f5290","#7c5292","#7a5293","#785195","#755196","#735098","#705099","#6e4f9a","#6b4f9c","#694e9d","#674e9e","#644da0","#624da1","#604ca2","#5d4ca4","#5b4ba5","#594aa6","#564aa8","#5449a9","#5249aa","#5048ab","#4e48ad","#4c47ae","#4a47af","#4846b0","#4646b1","#4446b3","#4346b4","#4145b5","#3f45b6","#3e45b7","#3c46b8","#3b46b9","#3946ba","#3846bb","#3747bc","#3648bd","#3548be","#3449bf","#334ac0","#324bc1","#314cc2","#304dc3","#304fc3","#2f50c4","#2e51c5","#2e53c6","#2d54c7","#2d56c8","#2d58c8","#2d59c9","#2c5bca","#2c5dcb","#2c5ecb","#2c60cc","#2c62cd","#2c63ce","#2c65ce","#2c67cf","#2c69d0","#2c6bd1","#2c6cd1","#2c6ed2","#2d70d3","#2d72d3","#2d74d4","#2d75d5","#2d77d6","#2e79d6","#2e7bd7","#2e7cd8","#2f7ed8","#2f80d9","#2f82da","#3083da","#3085db","#3187dc","#3189dc","#328add","#338cdd","#338ede","#348fdf","#3591df","#3693e0","#3794e0","#3896e1","#3997e1","#3a99e2","#3c9be2","#3d9ce3","#3f9ee3","#419fe4","#42a0e4","#44a2e5","#46a3e5","#48a4e5","#4ba5e6","#4da7e6","#4fa8e6","#52a9e6","#54aae6","#57abe7","#5aace7","#5cade7","#5faee7","#62afe7","#65b0e7","#68b0e7","#6bb1e7","#6eb2e7","#71b3e7","#74b3e7","#77b4e6","#7ab4e6","#7db5e6","#80b6e6","#83b6e6","#86b7e6","#89b7e5","#8cb8e5","#8fb8e5","#92b9e5","#94b9e5","#97bae4","#9abae4","#9dbae4","#a0bbe4","#a3bbe3","#a5bce3","#a8bce3","#abbce3","#aebde2","#b0bde2","#b3bde2","#b6bee1","#b8bee1","#bbbee1","#bebfe1","#c0bfe0","#c3bfe0","#c5c0e0","#c8c0df","#cac0df","#cdc1df","#cfc1de","#d1c1de","#d4c1dd","#d6c1dd","#d8c2dc","#dbc2dc","#ddc2dc","#dfc2db","#e1c2da","#e3c2da","#e5c2d9","#e7c2d9","#e9c2d8","#ebc2d7","#ecc2d6","#eec2d6","#efc2d5","#f1c2d4","#f2c1d3"];const T=12,TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, io5=x=>x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2, out=x=>1-Math.pow(1-x,4), oute=x=>x>=1?1:1-Math.pow(2,-10*x), inn=x=>x*x*x;
const back=(x,s=1.4)=>1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2), ss=x=>x*x*x*(x*(6*x-15)+10);
const hit=(b,k=5)=>{const p=((b%1)+1)%1;return Math.exp(-p*k)};
const S0=(W,H)=>Math.min(W*.6/144,H*.44/218);
function mark(g,cx,cy,s,col,o={}){ // the logo in its own units: half height 100, bar 26, dot radius 35, gap 11, slip 18
 const {slip=18,dy=0,R=35,w=26,gap=11,L=1,Rr=1,dx=0,base=0,dots=1}=o,x=35+gap;g.save();g.translate(cx,cy);g.scale(s,s);
 g.fillStyle=col[1];
 if(L>0)g.fillRect(-x-w-dx,-100-slip/2+200*(1-L),w,200*L);
 if(Rr>0)g.fillRect(x+dx,-100+slip/2+(base?200*(1-Rr):0),w,200*Rr);
 if(dots){g.fillStyle=col[2];g.beginPath();g.arc(0,dy,R,0,TAU);g.fill()}g.restore()}
function word(g,cx,cy,size,col,a=1,clip=1){if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(cx-WW*size/200,cy);g.scale(size/100,size/100);
 if(clip<1){g.beginPath();g.rect(-5,-90,WW+10,122);g.clip();g.translate(0,122*(1-clip))}g.fillStyle=col;g.fill(WM);g.restore()}

/* 1 — 落拍: the dot drops, the bars answer. 120 BPM, 24 beats */
function f1(g,W,H,t){const b=t*2,s=S0(W,H),cx=W/2,cy=H/2;let col=C.signal;const fill=c=>{g.fillStyle=c;g.fillRect(0,0,W,H)};
 if(b<4){fill(col[0]);
  const floor=100+9-35,top=-(H/2/s+60);let dy;
  if(b<1)dy=mix(top,floor,b*b);else if(b<2){const p=b-1;dy=floor-150*4*p*(1-p)}else if(b<3){const p=b-2;dy=floor-(floor+20)*(1-(1-p)**2)*1}
  if(b>=2&&b<3){const p=b-2;dy=mix(floor,0,back(p,2.2))}if(b>=3)dy=0;
  const L=b<1?0:back(pr(b,1,1.55),1.1),R=b<2?0:back(pr(b,2,2.55),1.1),sl=b<3?0:18*pr(b,3,3.12)*(1+2.6*Math.exp(-(b-3)*4)*Math.cos((b-3)*11));
  mark(g,cx,cy,s,col,{L,Rr:R,base:1,slip:b<3?-0:sl,dy});return}
 if(b<12){ // a bar opens up and becomes the next ground
  const seq=[C.signal,['#14121c','#f6f1ea','#ff5a2b'],['#f6f1ea','#2638c4','#ff5a2b'],['#2638c4','#ffb9cf','#ff5a2b'],['#ffb9cf','#2638c4','#ff5a2b']];
  const k=Math.floor((b-4)/2),p=(b-4)-k*2,c0=seq[k],c1=seq[k+1];
  const e=io5(pr(p,0,.95)),side=k%2?1:-1;fill(c0[0]);
  // outgoing mark: the other bar and the dot leave, one bar widens to fill the frame
  if(e<1){const far=W/s*.9;g.save();g.translate(cx,cy);g.scale(s,s);
   const x=46,sl=18;g.fillStyle=c0[1];
   const x0=side<0?-x-26:x,hh=mix(100,H/s/2+20,io(pr(p,0,.6)));
   const a=mix(x0,-W/s/2-2,e),z=mix(x0+26,W/s/2+2,e),yo=side*sl/2*(1-e);
   const other=mix(0,far,inn(pr(p,0,.7)));
   g.fillRect((side<0?x:-x-26)-side*other,-100-side*sl/2,26,200);
   g.fillStyle=c0[2];g.beginPath();g.arc(-side*other*.9,0,35,0,TAU);g.fill();
   g.fillStyle=c0[1];g.fillRect(a,-hh+yo,z-a,2*hh);g.restore()}else fill(c1[0]);
  // incoming mark
  const q=pr(p,.72,1.35),far=H/s;if(q>0){const a=1-out(q);const wob=p>1?hit(p-1,5)*26*Math.cos((p-1)*12):0;
   g.save();if(e<1){const x0=side<0?-46-26:46;const a2=cx+s*mix(x0,-W/s/2-2,e),z2=cx+s*mix(x0+26,W/s/2+2,e);g.beginPath();g.rect(a2,0,z2-a2,H);g.clip()}
   g.translate(cx,cy);g.scale(s,s);const sl=18+wob;g.fillStyle=c1[1];g.fillRect(-72,-100-sl/2-far*a,26,200);g.fillRect(46,-100+sl/2+far*a,26,200);
   g.fillStyle=c1[2];g.beginPath();g.arc(0,(p>1?-26*Math.sin(Math.PI*pr(p,1,1.5))*(k%2?-1:1):0),35*back(pr(p,.85,1.3),2.2),0,TAU);g.fill();g.restore()}
  return}
 if(b<20){ // the score: a field of marks, each one a beat behind its neighbour
  const p=b-12,z=mix(1,.2,io(pr(p,0,1.6)))*mix(1,5,io5(pr(p,6,7.9))),k=s*z,cw=216,ch=300;
  const cs=[C.blush,C.signal,C.blackout,C.ultra,C.acid,C.paper,C.lilac,C.forest,C.sky];
  fill(C.blush[0]);const nx=Math.ceil(W/k/cw/2)+1,ny=Math.ceil(H/k/ch/2)+1;
  const turn=io(pr(p,5.6,6.6));
  for(let j=-ny;j<=ny;j++)for(let i=-nx;i<=nx;i++){
   const d=Math.hypot(i,j*1.3),x=cx+i*cw*k,y=cy+j*ch*k;
   const own=cs[(((i*2+j*5)%9)+9)%9],q=io(pr(p,2+d*.16,2.7+d*.16)),q2=io(pr(p,5+d*.12,5.7+d*.12));
   let c=C.blush;const X=x-cw*k/2,Y=y-ch*k/2,w=cw*k,h=ch*k;
   const wv=18+46*Math.sin(TAU*(p/2)-d*.9)*pr(p,.3,1.4)*(1-pr(p,6,7));
   const dyy=20*Math.sin(TAU*(p/2)-d*.9+1.6)*pr(p,.3,1.4)*(1-pr(p,6,7));
   const paint=(c)=>{g.fillStyle=c[0];g.fillRect(Math.floor(X),Math.floor(Y),Math.ceil(w)+1,Math.ceil(h)+1);mark(g,x,y,k,c,{slip:wv,dy:dyy})};
   if(q<1)mark(g,x,y,k,C.blush,{slip:wv,dy:dyy});
   if(q>0){g.save();g.beginPath();g.rect(X,Y+h*(1-q),w+1,h*q+1);g.clip();paint(own);g.restore()}
   if(q2>0){g.save();g.beginPath();g.rect(X,Y+h*(1-q2),w+1,h*q2+1);g.clip();paint(C.signal);g.restore()}
  }return}
 // sign-off, then the dot falls out of frame and the film starts again
 fill(col[0]);const p=b-20,q=io(pr(p,0,.8)),ex=pr(p,3,4),up=H*.055*(1-0);
 const cy2=cy-up*q;const e=inn(pr(p,3.0,3.6));const fall=pr(p,3.1,4);
 mark(g,cx,cy2,s*mix(1,.74,q),col,{L:1-e,Rr:1-e,slip:18*(1+1.6*Math.exp(-p*3)*Math.sin(p*9))*(1-e),dy:fall*fall*(H/s*.95),base:1});
 const ws=Math.min(W*.15,H*.1),wy=cy2+s*.74*109+ws*1.35;const a=out(pr(p,.35,1))*(1-inn(pr(p,2.9,3.4)));word(g,cx,wy,ws,col[1],1,a)}

/* 2 — 流色: one disc of slow colour, cut into slats, closing into the mark */
const ringc=x=>RING[Math.floor(((x%1)+1)%1*360)];
function f2(g,W,H,t){const s=S0(W,H)*.92,cx=W/2,cy=H/2;g.fillStyle='#14121c';g.fillRect(0,0,W,H);
 // m: 1 = slats, 0 = logo
 const m=t<6?1-ss(pr(t,5.0,6)) *0:1;let k=1;
 if(t>=4.9&&t<7.4)k=1-ss(pr(t,4.9,7.4));else if(t>=7.4&&t<10.2)k=0;else if(t>=10.2)k=ss(pr(t,10.2,12));
 const V=Math.min(W,H*.7),N=17,mid=8,ph=t/T,R=mix(35*s,V*.47,k)*(1+.03*k*Math.sin(TAU*t/6)),pitch=2*R/N;
 const A=k*k*H*.13;
 for(const j of [...Array(N).keys()].map(i=>i-mid).sort((a,b)=>(a===0)-(b===0)||(Math.abs(a)===5)-(Math.abs(b)===5)||a-b)){
  const open=.5+.5*Math.sin(TAU*(t/6)-j*.42);               // each slat breathes in turn
  let xc=cx+j*pitch,w=pitch*mix(1.02,.46,open*k);
  const isBar=Math.abs(j)===5,isDot=j===0;let y0,y1,flat=0,off=A*Math.sin(TAU*t/4-j*.5)*(.55+.45*Math.sin(TAU*t/12+j*.21));
  if(isBar){const sg=Math.sign(j);const R1=V*.47,xs=cx+j*2*R1/N;const q=io(1-k);
    xc=mix(xs,cx+sg*59*s,q);w=mix(2*R1/N*mix(1.02,.46,open*k),26*s,q);flat=io(cl((1-k)*1.5));off=mix(off,sg*9*s,q)}
  else if(isDot){const R1=V*.47;w=mix(2*R1/N*mix(1.02,.46,open*k),70*s,ss(cl((1-k)*1.15)));off*=k*k}
  else{const R1=V*.47;xc=cx+j*2*R1/N;w=2*R1/N*mix(1.02,.46,open*k)*cl((k-.12)/.6);if(k<.13)continue}
  const Rc=isDot?mix(35*s,V*.47,k*k):V*.47*(1+.03*k*Math.sin(TAU*t/6)),n=22,y=cy+off;
  g.beginPath();
  for(let q=0;q<=n;q++){const u=-w/2+w*q/n,X=xc+u-cx,c=Math.sqrt(Math.max(0,Rc*Rc-X*X));const e=mix(c,100*s,flat);q?g.lineTo(xc+u,y-e):g.moveTo(xc+u,y-e)}
  for(let q=n;q>=0;q--){const u=-w/2+w*q/n,X=xc+u-cx,c=Math.sqrt(Math.max(0,Rc*Rc-X*X));g.lineTo(xc+u,y+mix(c,100*s,flat))}
  g.closePath();
  const G=mix(isDot?35*s:100*s,V*.47,k),gr=g.createLinearGradient(0,y-G,0,y+G);
  const p0=-ph*2+j*.035*k+(isBar?(1-k)*(j>0?.42:.0):0)+(isDot?(1-k)*.72:0),span=mix(.5,.62,k);
  for(let q=0;q<=24;q++)gr.addColorStop(q/24,ringc(p0+span*q/24));g.fillStyle=gr;g.fill()}
 const a=out(pr(t,7.3,8.2))*(1-inn(pr(t,9.8,10.4))),ws=Math.min(W*.13,H*.088);word(g,cx,cy+s*109+ws*1.7,ws,'#f6f1ea',a,1);}
/* 3 — 穿越: every dot holds the next mark. Six colourways, one endless dive */
function f3(g,W,H,t){const ch=[['#ff5a2b','#14121c','#f6f1ea'],['#f6f1ea','#14121c','#2638c4'],['#2638c4','#ffb9cf','#d8f04a'],['#d8f04a','#14121c','#ffb9cf'],['#ffb9cf','#2638c4','#14121c'],['#14121c','#f6f1ea','#ff5a2b']];
 const s=S0(W,H),st=t/2,k=Math.floor(st),p=st-k,beat=p*4; // 2 s, four beats each
 const e=mix(.045*p,1,p<.42?0:ss(pr(p,.42,1)))+(p>=.42?0:0);const zz=p<.42?.045*p:mix(.045*.42,1,ss(pr(p,.42,1)));
 const rho=.158,z=Math.pow(1/rho,zz);
 const c0=ch[k%6];g.fillStyle=ch[(k+5)%6][0];g.fillRect(0,0,W,H);
 // the ground of level 0 is the previous dot, already larger than most of the frame
 const cx=W/2,cy=H/2;g.fillStyle=ch[(k+5)%6][1];
 const S=s*z,Sp=S/rho; mark(g,cx,cy,Sp,ch[(k+5)%6],{slip:18});
 for(let l=0;l<3;l++){const c=ch[(k+l)%6],q=S*Math.pow(rho,l);if(q<.02)break;
  let slip=18,dy=0;if(l===0){slip=18+34*pr(beat,0,.16)*Math.exp(-beat*2.4)*Math.cos(beat*7);const b1=beat-1;if(b1>0)slip+=-30*Math.exp(-b1*3)*Math.sin(b1*8)*(b1<2?1:0)}
  mark(g,cx,cy,q,c,{slip,dy})}}

const films=[f1,f2,f3],still=[11,9,.8],calm=matchMedia('(prefers-reduced-motion: reduce)');
const list=[...document.querySelectorAll('canvas[data-film]')].map(c=>({c,g:c.getContext('2d'),n:c.dataset.film-1,t:+c.dataset.from||0,on:false}));
const paint=o=>{const r=Math.min(devicePixelRatio||1,2),k=Math.min(r,1600/Math.max(1,o.c.clientWidth)),W=Math.round(o.c.clientWidth*k),H=Math.round(o.c.clientHeight*k);if(!W||!H)return;
 if(o.c.width!==W||o.c.height!==H){o.c.width=W;o.c.height=H}films[o.n](o.g,W,H,o.t%T)};
let run=!calm.matches,last=0,raf=0;
const tick=now=>{const d=Math.min(.1,(now-last)/1000);last=now;let any=false;for(const o of list)if(o.on){any=true;o.t+=d;paint(o)}raf=run&&any?requestAnimationFrame(tick):0};
const wake=()=>{if(run&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const seen=new IntersectionObserver(es=>{for(const e of es)list.find(o=>o.c===e.target).on=e.isIntersecting;wake()},{rootMargin:'80px'});
const size=new ResizeObserver(es=>{for(const e of es)paint(list.find(o=>o.c===e.target))});
for(const o of list){if(!run)o.t=still[o.n];seen.observe(o.c);size.observe(o.c)}
window.logoFilms={get running(){return run},set(v){run=v;wake()}};
}
