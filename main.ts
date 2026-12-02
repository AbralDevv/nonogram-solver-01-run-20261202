import{chmodSync as cm,mkdirSync as md,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
import{join as jn}from'node:path';
const E=process.env,IN=E.MAKEFUN_INPUT_DIR||'/input',OUT=E.MAKEFUN_OUTPUT_DIR||'/output';
const{abs,exp,log,max,min,pow}=Math,F64=Float64Array,I8=Int8Array,I16=Int16Array,I32=Int32Array,U8=Uint8Array;
const parse=t=>{
const ls=t.trim().split(/\r?\n/),[W,H]=ls[0].trim().split(/\s+/).map(Number);
const pc=s=>{const x=(s||'').trim();return!x||x==='0'?[]:x.split(/\s+/).map(Number)};
return{W,H,R:ls.slice(1,1+H).map(pc),C:ls.slice(1+H,1+H+W).map(pc)};
};
const mkDFA=c=>{
const k=c.length;
if(!k)return{S:1,t0:I16.from([0]),t1:I16.from([-1])};
let sm=0,s=0;
for(let j=0;j<k;j++)sm+=c[j];
const S=sm+k,t0=new I16(S).fill(-1),t1=new I16(S).fill(-1);
for(let j=0;j<k;j++){
t0[s]=s;t1[s]=s+1;s++;
for(let r=1;r<c[j];r++)t1[s]=++s;
t0[s]=j<k-1?++s:s;
}
return{S,t0,t1};
};
const ids=rd(IN,{withFileTypes:!0}).filter(d=>d.isDirectory()).map(d=>d.name).sort();
const items=ids.map(id=>({id,p:parse(rf(jn(IN,id,'puzzle.txt'),'utf8'))}));
let ML=80;
for(const{p}of items)ML=max(ML,p.W,p.H);
const al=new F64((ML+1)*(ML+2)),bC=new F64(ML+2),bN=new F64(ML+2),pB=new F64(ML),qB=new F64(ML);
const bF=new U8((ML+1)*(ML+2)),kC=new U8(ML+2),kN=new U8(ML+2),ch=new I32(ML);
const exL=(d,L,g,off,st)=>{
const{S,t0,t1}=d,sl=L-S+1;
if(sl<0)return-1;
bF[0]=1;
for(let i=0;i<L;i++){
const f=g[off+i*st],a0=f!==1,a1=f!==2,lo=i>sl?i-sl:0,hi=i<S-1?i:S-1,n0=i+1>sl?i+1-sl:0,n1=i+1<S-1?i+1:S-1,b=i*S,nb=b+S;
for(let s=n0;s<=n1;s++)bF[nb+s]=0;
let any=0;
for(let s=lo;s<=hi;s++){
if(!bF[b+s])continue;
if(a0){const u=t0[s];if(u>=n0&&u<=n1){bF[nb+u]=1;any=1}}
if(a1){const u=t1[s];if(u>=n0&&u<=n1){bF[nb+u]=1;any=1}}
}
if(!any)return-1;
}
if(!bF[L*S+S-1])return-1;
kN.fill(0,0,S);kN[S-1]=1;
let cnt=0;
for(let i=L-1;i>=0;i--){
const ix=off+i*st,f=g[ix],a0=f!==1,a1=f!==2,lo=i>sl?i-sl:0,hi=i<S-1?i:S-1,n0=i+1>sl?i+1-sl:0,n1=i+1<S-1?i+1:S-1,b=i*S;
let c0=0,c1=0;
for(let s=lo;s<=hi;s++){
const a=bF[b+s];let v=0;
if(a0){const u=t0[s];if(u>=n0&&u<=n1&&kN[u]){v=1;if(a)c0=1}}
if(a1){const u=t1[s];if(u>=n0&&u<=n1&&kN[u]){v=1;if(a)c1=1}}
kC[s]=v;
}
if(!c0&&!c1)return-1;
if(!f){if(c1&&!c0)ch[cnt++]=(i<<2)|1;else if(c0&&!c1)ch[cnt++]=(i<<2)|2}
kN.fill(0,0,lo);for(let s=lo;s<=hi;s++)kN[s]=kC[s];kN.fill(0,hi+1,S);
}
return cnt;
};
const bpL=(d,L,fx,inL,hE,outL,off,st,dm)=>{
const{S,t0,t1}=d,sl=L-S+1;
if(sl<0)return 0;
for(let i=0;i<L;i++){
const ix=off+i*st,f=fx[ix];
if(f){pB[i]=f===1?1:0;qB[i]=1-pB[i]}
else{let z=inL[ix]+(hE?hE[ix]:0);z=z>9.2?9.2:z<-9.2?-9.2:z;pB[i]=1/(1+exp(-z));qB[i]=1-pB[i]}
}
al[0]=1;
for(let i=0;i<L;i++){
const lo=i>sl?i-sl:0,hi=i<S-1?i:S-1,n0=i+1>sl?i+1-sl:0,n1=i+1<S-1?i+1:S-1,b=i*S,nb=b+S,pi=pB[i],qi=qB[i];
for(let s=n0;s<=n1;s++)al[nb+s]=0;
for(let s=lo;s<=hi;s++){
const a=al[b+s];if(!a)continue;
const u0=t0[s],u1=t1[s];
if(u0>=n0&&u0<=n1&&qi>0)al[nb+u0]+=a*qi;
if(u1>=n0&&u1<=n1&&pi>0)al[nb+u1]+=a*pi;
}
let sm=0;for(let s=n0;s<=n1;s++)sm+=al[nb+s];
if(!sm)return 0;
const iv=1/sm;for(let s=n0;s<=n1;s++)al[nb+s]*=iv;
}
if(!al[L*S+S-1])return 0;
bN.fill(0,0,S);bN[S-1]=1;
for(let i=L-1;i>=0;i--){
const lo=i>sl?i-sl:0,hi=i<S-1?i:S-1,n0=i+1>sl?i+1-sl:0,n1=i+1<S-1?i+1:S-1,b=i*S,pi=pB[i],qi=qB[i];
let e0=0,e1=0,bs=0;
for(let s=lo;s<=hi;s++){
const a=al[b+s],u0=t0[s],u1=t1[s];let v=0;
if(u0>=n0&&u0<=n1){const bn=bN[u0];if(bn>0){e0+=a*bn;if(qi>0)v+=qi*bn}}
if(u1>=n0&&u1<=n1){const bn=bN[u1];if(bn>0){e1+=a*bn;if(pi>0)v+=pi*bn}}
bC[s]=v;bs+=v;
}
const ix=off+i*st;
if(!fx[ix]&&(e0>0||e1>0)){
const ln=!e1?-12:!e0?12:max(-12,min(12,log(e1/e0)));
outL[ix]=outL[ix]*(1-dm)+ln*dm;
}
if(!bs)return 0;
const iv=1/bs;
bN.fill(0,0,lo);for(let s=lo;s<=hi;s++)bN[s]=bC[s]*iv;bN.fill(0,hi+1,S);
}
return 1;
};
const okL=(g,off,st,L,c)=>{
let ci=0,r=0;
for(let i=0;i<L;i++){if(g[off+i*st]===1)r++;else if(r){if(ci>=c.length||c[ci++]!==r)return 0;r=0}}
if(r&&(ci>=c.length||c[ci++]!==r))return 0;
return ci===c.length?1:0;
};
const cBad=(p,g,bR,bC2)=>{
const{W,H,R,C}=p;let bad=0;
for(let y=0;y<H;y++){const o=okL(g,y*W,1,W,R[y]);if(bR)bR[y]=o?0:1;if(!o)bad++}
for(let x=0;x<W;x++){const o=okL(g,x,W,H,C[x]);if(bC2)bC2[x]=o?0:1;if(!o)bad++}
return bad;
};
const solve=(p,bud)=>{
const{W,H,R,C}=p,N=W*H,M=H+W,D=[...R.map(mkDFA),...C.map(mkDFA)];
let qS=256;while(qS<=M*2)qS<<=1;
const qM=qS-1,q=new I32(qS),inQ=new U8(M),tr=new I32(N+10),all=Array.from({length:M},(_,i)=>i);
let wk=0,gBB=1e9;const gB=new I8(N).fill(2);
const sv=(g,b)=>{if(b<gBB){gBB=b;gB.set(g)}};
const cnt0=g=>{let u=0;for(let i=0;i<N;i++)if(!g[i])u++;return u};
const prop=(g,ls,lim,tO,rsn,cf)=>{
let qh=0,qt=0;
for(let i=0;i<ls.length;i++){const id=ls[i];if(!inQ[id]){inQ[id]=1;q[qt++&qM]=id}}
while(qh!==qt){
const id=q[qh++&qM];inQ[id]=0;
if(++wk>lim){while(qh!==qt)inQ[q[qh++&qM]]=0;return-2}
const isR=id<H,L=isR?W:H,off=isR?id*W:id-H,st=isR?1:W,n=exL(D[id],L,g,off,st);
if(n<0){if(cf)cf[id]++;while(qh!==qt)inQ[q[qh++&qM]]=0;return id}
for(let i=0;i<n;i++){
const pos=ch[i]>>2,ix=off+pos*st,oid=isR?H+pos:pos;
g[ix]=ch[i]&3;if(tO)tr[tO.n++]=ix;if(rsn)rsn[ix]=id;
if(!inQ[oid]){inQ[oid]=1;q[qt++&qM]=oid}
}
}
return-1;
};
const extCore=(cid,rsn,hits)=>{
const seen=new U8(M),bfs=[cid];seen[cid]=1;
for(let bi=0;bi<bfs.length;bi++){
const id=bfs[bi],isR=id<H,L=isR?W:H,off=isR?id*W:id-H,st=isR?1:W;
for(let i=0;i<L;i++){const ix=off+i*st,r=rsn[ix];if(r===-1)hits[ix]++;else if(r>=0&&!seen[r]){seen[r]=1;bfs.push(r)}}
}
};
const dfs=(g,gL,gC,cap,cf)=>{
const lim=min(bud,wk+cap),tO={n:0},pr=[0,0];let hit=0;
const rec=()=>{
let best=-1,bU=1e9,bS=-1;
for(let id=0;id<M;id++){
const isR=id<H,L=isR?W:H,off=isR?id*W:id-H,st=isR?1:W;let u=0;
for(let i=0;i<L;i++)if(!g[off+i*st])u++;
if(u>0&&u<bU){bU=u;bS=-1;for(let i=0;i<L;i++){const ix=off+i*st;if(!g[ix]){const sc=gL?abs(gL[ix]):1;if(sc>bS){bS=sc;best=ix}}}}
}
if(best<0)return!cBad(p,g);
if(wk>lim){hit=1;return 0}
const y=(best/W)|0,x=best%W,v0=gC?gC[best]:(gL&&gL[best]>=0?1:2);
for(let vi=0;vi<2;vi++){
const mk=tO.n;g[best]=vi?3-v0:v0;tr[tO.n++]=best;pr[0]=y;pr[1]=H+x;
const r=prop(g,pr,lim,tO,0,cf);
if(r===-2){hit=1;return 0}
if(r===-1&&rec())return 1;
if(wk>lim){hit=1;return 0}
while(tO.n>mk)g[tr[--tO.n]]=0;
}
return 0;
};
return{ok:rec(),hit};
};
const fx=new I8(N);prop(fx,all,bud,0,0,0);
const uInit=cnt0(fx);
if(!uInit&&!cBad(p,fx))return{g:fx,wk};
if(uInit<=60){const g=fx.slice();if(dfs(g,0,0,8000,0).ok)return{g,wk}}
const mR=new F64(N),mC=new F64(N),tL=new F64(N),cd=new I8(N),bR=new U8(H),bC2=new U8(W),pBC=new I8(N),pBL=new F64(N);
let pBB=1e9;
for(let it=1;it<=100&&wk<bud;it++){
for(let y=0;y<H;y++){wk++;bpL(D[y],W,fx,mC,0,mR,y*W,1,.5)}
for(let x=0;x<W;x++){wk++;bpL(D[H+x],H,fx,mR,0,mC,x,W,.5)}
for(let i=0;i<N;i++){if(fx[i]){cd[i]=fx[i];tL[i]=fx[i]===1?24:-24}else{const z=mR[i]+mC[i];tL[i]=z;cd[i]=z>=0?1:2}}
const b=cBad(p,cd,bR,bC2);sv(cd,b);
if(!b)return{g:cd.slice(),wk};
if(b<pBB){pBB=b;pBC.set(cd);pBL.set(tL)}
if(it===35||it===70||it===100){
for(const th of it===100?[14,10,6,3.5]:[14,6]){
const g=fx.slice();let lk=0;
for(let i=0;i<N;i++)if(!g[i]&&mR[i]*mC[i]>0&&abs(tL[i])>=th){g[i]=cd[i];lk++}
if(lk<uInit*.15&&uInit>200)continue;
if(prop(g,all,min(bud,wk+3000),0,0,0)===-1){
const u=cnt0(g);if(!u&&!cBad(p,g))return{g,wk};
const dC=u<=150?6000:(b<=35&&u<=450?5000:0);
if(dC&&dfs(g,tL,cd,dC,0).ok)return{g,wk};
}
}
}
}
if(pBB<=20&&wk<bud){
cBad(p,pBC,bR,bC2);const g=fx.slice();
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!bR[y]&&!bC2[x])g[y*W+x]=pBC[y*W+x];
if(prop(g,all,min(bud,wk+5000),0,0,0)===-1&&dfs(g,pBL,pBC,15000,0).ok)return{g,wk};
}
const rsn=new I32(N),hits=new I32(N);
const repair=(sn,cap)=>{
const rLim=min(bud,wk+cap),cC=sn.cd.slice(),sR=sn.mR,sC=sn.mC,sS=sn.st,cf=new F64(N),unl=new U8(N);
let cMB=sn.mb;
for(let i=0;i<N;i++)cf[i]=sS[i]*5+(sR[i]*sC[i]>0?min(abs(sR[i]),abs(sC[i])):-50);
cBad(p,cC,bR,bC2);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!fx[i]&&(bR[y]||bC2[x]||sR[i]*sC[i]<=0))unl[i]=1}
const rU=new I32(H),cU=new I32(W),rmR=new F64(N),rmC=new F64(N),rhE=new F64(N),rP=new I8(N),rSt=new I32(N),cT=new I8(N),rBC=new I8(N),rT=new F64(N),dCf=new I32(M);
const uCore=()=>{
const cc=[];for(let i=0;i<N;i++)if(hits[i]&&!unl[i]&&!fx[i])cc.push(i);
if(!cc.length)return 0;
cc.sort((a,b)=>cf[a]-cf[b]);
for(let k=0;k<min(cc.length,max(4,cc.length>>3));k++)unl[cc[k]]=1;
return 1;
};
for(let st=1;st<=28&&wk<rLim;st++){
const g=fx.slice();rsn.fill(-2);
for(let i=0;i<N;i++)if(!fx[i]&&!unl[i]){g[i]=cC[i];rsn[i]=-1}
const co=prop(g,all,rLim,0,rsn,0);
if(co===-2)break;
if(co>=0){hits.fill(0);extCore(co,rsn,hits);if(!uCore())break;continue}
const u0=cnt0(g);if(!u0&&!cBad(p,g))return g;
let fpU=0;hits.fill(0);
if(u0<=1800){
const fLim=min(rLim,wk+22000);
for(let ps=0;ps<6&&wk<fLim&&!fpU;ps++){
let mv=0;
for(let i=0;i<N&&wk<fLim;i++){
if(g[i])continue;
const y=(i/W)|0,x=i%W,g1=g.slice(),r1=rsn.slice();g1[i]=1;r1[i]=-3;
const c1=prop(g1,[y,H+x],fLim,0,r1,0);if(c1===-2)break;
const g2=g.slice(),r2=rsn.slice();g2[i]=2;r2[i]=-3;
const c2=prop(g2,[y,H+x],fLim,0,r2,0);if(c2===-2)break;
if(c1>=0&&c2>=0){extCore(c1,r1,hits);extCore(c2,r2,hits);fpU=1;break}
if(c1>=0){g.set(g2);rsn.set(r2);mv=1}
else if(c2>=0){g.set(g1);rsn.set(r1);mv=1}
else{
const dt=[];
for(let j=0;j<N;j++)if(!g[j]&&g1[j]&&g1[j]===g2[j]){g[j]=g1[j];rsn[j]=g1[j]===1?r1[j]:r2[j];dt.push((j/W)|0,H+j%W)}
if(dt.length){const cd2=prop(g,dt,fLim,0,rsn,0);if(cd2===-2)break;if(cd2>=0){extCore(cd2,rsn,hits);fpU=1;break}mv=1}
}
}
if(!mv)break;
}
}
if(fpU){if(!uCore())break;continue}
const u1=cnt0(g);if(!u1&&!cBad(p,g))return g;
let rBB=1e9;
if(u1<=3500&&wk<rLim){
rU.fill(0);cU.fill(0);
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!g[y*W+x]){rU[y]++;cU[x]++}
rmR.fill(0);rmC.fill(0);rhE.fill(0);rP.fill(0);rSt.fill(0);
const rI=u1>500?75:35;
for(let it=1;it<=rI&&wk<rLim;it++){
let ok=1;
for(let y=0;y<H;y++)if(rU[y]){wk++;if(!bpL(D[y],W,g,rmC,rhE,rmR,y*W,1,.5)){ok=0;break}}
if(!ok)break;
for(let x=0;x<W;x++)if(cU[x]){wk++;if(!bpL(D[H+x],H,g,rmR,rhE,rmC,x,W,.5)){ok=0;break}}
if(!ok)break;
const rho=it<18?0:min(.85,(it-18)*.018);
for(let i=0;i<N;i++){
if(g[i]){cT[i]=g[i];continue}
const tot=rmR[i]+rmC[i]+rhE[i],sg=tot>=0?1:2;cT[i]=sg;
if(sg===rP[i]&&rmR[i]*rmC[i]>0&&abs(rmR[i])>2&&abs(rmC[i])>2)rSt[i]++;else rSt[i]=0;
rP[i]=sg;if(u1>300)rhE[i]=max(-8,min(8,rho*tot));
}
const b=cBad(p,cT);sv(cT,b);
if(b<rBB){rBB=b;rBC.set(cT);for(let i=0;i<N;i++)rT[i]=rmR[i]+rmC[i]+rhE[i]}
if(!b)return cT.slice();
}
}
if(u1<=1500&&wk<rLim){
dCf.fill(0);
const res=dfs(g,rBB<1e9?rT:0,rBB<1e9?rBC:cC,min(18000,rLim-wk),dCf);
if(res.ok)return g;
if(res.hit&&rBB<1e9&&u1>120&&wk<rLim){
for(const th of[10,6,3]){
const g2=g.slice();let ad=0;
for(let i=0;i<N;i++)if(!g2[i]&&rmR[i]*rmC[i]>0&&abs(rT[i])>=th){g2[i]=rBC[i];ad++}
if(ad&&prop(g2,all,min(rLim,wk+3000),0,0,0)===-1){
const u2=cnt0(g2);if(!u2&&!cBad(p,g2))return g2;
if(u2<=400&&dfs(g2,rT,rBC,min(10000,rLim-wk),0).ok)return g2;
}
}
}
const cUn=[];
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!fx[i]&&!unl[i]&&(dCf[y]||dCf[H+x]))cUn.push(i)}
if(cUn.length){cUn.sort((a,b)=>cf[a]-cf[b]);for(let k=0;k<min(cUn.length,30);k++)unl[cUn[k]]=1;continue}
}
if(rBB<cMB&&u1>200){
cMB=rBB;cBad(p,rBC,bR,bC2);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
const i=y*W+x;
if(unl[i]&&!fx[i]){cC[i]=rBC[i];const r=rmR[i],c=rmC[i];cf[i]=rSt[i]*5+(r*c>0?min(abs(r),abs(c)):-50);if(!bR[y]&&!bC2[x]&&r*c>0&&min(abs(r),abs(c))>=2)unl[i]=0}
}
continue;
}
break;
}
return 0;
};
const sched=[[0,.9,.5,180,3],[1,.9,.5,180,20],[2,.9,.5,180,37],[3,.9,.5,180,54],[0,.65,.4,220,101],[2,.65,.4,220,137],[1,1.25,.45,160,173],[3,1.25,.45,160,211]];
const hE=new F64(N),pS=new I8(N),stk=new I32(N),def=[];
for(let si=0;si<sched.length&&wk<bud;si++){
if(si===4&&def.length){def.sort((a,b)=>a.mb-b.mb);for(let di=0;di<min(2,def.length)&&wk<bud;di++){const r=repair(def[di],55000);if(r)return{g:r,wk}}def.length=0}
const[cn,sp,dm,iters,seed]=sched[si];
mR.fill(0);hE.fill(0);pS.fill(0);stk.fill(0);
let s=seed;for(let i=0;i<N;i++){s^=s<<13;s^=s>>>17;s^=s<<5;mC[i]=(((s>>>0)/4294967296)*2-1)*.02}
let cMB=1e9;const sCd=new I8(N),sMR=new F64(N),sMC=new F64(N),sSt=new I32(N);
for(let it=1;it<=iters&&wk<bud;it++){
for(let y=0;y<H;y++){wk++;bpL(D[y],W,fx,mC,hE,mR,y*W,1,dm)}
for(let x=0;x<W;x++){wk++;bpL(D[H+x],H,fx,mR,hE,mC,x,W,dm)}
const fr=(it-8)*sp;
for(let y=0;y<H;y++){const b=y*W;for(let x=0;x<W;x++){
const i=b+x;if(fx[i]){cd[i]=fx[i];hE[i]=0;continue}
const tot=mR[i]+mC[i]+hE[i],sg=tot>=0?1:2;cd[i]=sg;
if(sg===pS[i]&&mR[i]*mC[i]>0&&abs(mR[i])>2&&abs(mC[i])>2)stk[i]++;else stk[i]=0;
pS[i]=sg;
const d=cn===0?y+x:cn===1?H-1-y+W-1-x:cn===2?y+W-1-x:H-1-y+x;
hE[i]=max(-8.5,min(8.5,(fr>d?min(.92,1-pow(.985,(fr-d)*1.5)):0)*tot));
}}
const b=cBad(p,cd);sv(cd,b);
if(!b)return{g:cd.slice(),wk};
if(b<cMB){cMB=b;sCd.set(cd);sMR.set(mR);sMC.set(mC);sSt.set(stk)}
}
const sn={mb:cMB,cd:sCd,mR:sMR,mC:sMC,st:sSt};
if(cMB<=6&&wk<bud){const r=repair(sn,55000);if(r)return{g:r,wk}}
else if(cMB<=25)def.push(sn);
}
if(def.length&&wk<bud){def.sort((a,b)=>a.mb-b.mb);for(let di=0;di<min(2,def.length)&&wk<bud;di++){const r=repair(def[di],55000);if(r)return{g:r,wk}}}
return{g:gB,wk};
};
items.sort((a,b)=>a.p.W*a.p.H-b.p.W*b.p.H||(a.id<b.id?-1:1));
let rem=700000;
for(let i=0;i<items.length;i++){
const{id,p}=items[i],bud=max(20000,(rem/(items.length-i))|0),{g,wk}=solve(p,bud);
rem=max(0,rem-wk);
let txt='';for(let y=0;y<p.H;y++){for(let x=0;x<p.W;x++)txt+=g[y*p.W+x]===1?'#':'.';txt+='\n'}
const sub=jn(OUT,id),fn=jn(sub,'solution.txt');
md(sub,{recursive:!0});wf(fn,txt,{mode:0o644});try{cm(fn,0o644)}catch{}
}
