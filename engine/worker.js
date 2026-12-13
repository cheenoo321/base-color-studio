// Full-resolution segmentation, no network dependencies.
function morph(a,w,h,r,max){if(!r)return a;const t=new Uint8Array(a.length),o=new Uint8Array(a.length);function pass(src,dst,lines,len,stride,step){const q=new Int32Array(len+2*r+2);for(let l=0;l<lines;l++){let head=0,tail=0,b=l*step;for(let j=-r;j<len+r;j++){let v=src[b+Math.max(0,Math.min(len-1,j))*stride];while(tail>head){let k=q[tail-1],u=src[b+Math.max(0,Math.min(len-1,k))*stride];if(max?u>v:u<v)break;tail--;}q[tail++]=j;while(q[head]<j-2*r)head++;if(j>=r)dst[b+(j-r)*stride]=src[b+Math.max(0,Math.min(len-1,q[head]))*stride];}}}pass(a,t,h,w,1,w);pass(t,o,w,h,w,1);return o;}
function close(a,w,h,r){return morph(morph(a,w,h,r,true),w,h,r,false)}
function segment(rgba,w,h,s){const n=w*h;let a=new Uint8Array(n);let transparent=false;for(let i=0;i<n;i++)if(rgba[i*4+3]<250){transparent=true;break;}for(let i=0;i<n;i++){let j=i*4;let ink=transparent?rgba[j+3]:255-Math.min(rgba[j],rgba[j+1],rgba[j+2]);a[i]=ink>=s.threshold?1:0;}const original=a; a=close(a,w,h,s.grain);a=close(a,w,h,s.gap);const labels=new Int32Array(n),q=new Int32Array(n);let count=0;const sizes=[0],outside=[false];for(let i=0;i<n;i++){if(a[i]||labels[i])continue;let id=++count,head=0,tail=0,edge=false;labels[i]=id;q[tail++]=i;while(head<tail){let p=q[head++],x=p%w,y=(p/w)|0;if(!x||x===w-1||!y||y===h-1)edge=true;function add(k){if(!a[k]&&!labels[k]){labels[k]=id;q[tail++]=k;}}if(x)add(p-1);if(x<w-1)add(p+1);if(y)add(p-w);if(y<h-1)add(p+w);}sizes[id]=tail;outside[id]=edge;}
// Only the largest edge-connected region is presumed background. Other edge regions can be cropped artwork.
let background=0;for(let id=1;id<=count;id++)if(outside[id]&&sizes[id]>(sizes[background]||0))background=id;
for(let id=1;id<=count;id++)outside[id]=!s.allowEdge&&id===background;
// Recover narrow spaces erased by closing, without crossing original ink.
// The closed mask still determines region IDs; competing seeds meet inside gaps.
let head=0,tail=0;for(let i=0;i<n;i++)if(labels[i])q[tail++]=i;
while(head<tail){let p=q[head++],x=p%w,y=(p/w)|0;function add(k){if(!original[k]&&!labels[k]){labels[k]=labels[p];q[tail++]=k;}}if(x)add(p-1);if(x<w-1)add(p+1);if(y)add(p-w);if(y<h-1)add(p+w);}
// Only after recovering original clear spaces, reconstruct color beneath ink.
head=0;tail=0;for(let i=0;i<n;i++)if(labels[i])q[tail++]=i;
while(head<tail){let p=q[head++],x=p%w,y=(p/w)|0;function add(k){if(!labels[k]){labels[k]=labels[p];q[tail++]=k;}}if(x)add(p-1);if(x<w-1)add(p+1);if(y)add(p-w);if(y<h-1)add(p+w);}for(let i=0;i<n;i++)if(outside[labels[i]])labels[i]=0;
// Outer edge only: erode or expand the non-exterior mask, never internal boundaries.
const inset=s.inset||0; if(inset){let mask=new Uint8Array(n);for(let i=0;i<n;i++)mask[i]=labels[i]?1:0;let edge=morph(mask,w,h,Math.abs(inset),inset<0);if(inset>0){for(let i=0;i<n;i++)if(!edge[i])labels[i]=0;}else{head=0;tail=0;for(let i=0;i<n;i++)if(labels[i])q[tail++]=i;while(head<tail){let p=q[head++],x=p%w,y=(p/w)|0;function add(k){if(edge[k]&&!labels[k]){labels[k]=labels[p];q[tail++]=k;}}if(x)add(p-1);if(x<w-1)add(p+1);if(y)add(p-w);if(y<h-1)add(p+w);}}}
return {labels,sizes,outside,count};}
if(typeof self!=='undefined')self.onmessage=e=>{try{const {rgba,w,h,s}=e.data;const r=segment(new Uint8ClampedArray(rgba),w,h,s);self.postMessage(r,[r.labels.buffer]);}catch(e){self.postMessage({error:String(e)});}};
if(typeof module!=='undefined')module.exports={segment,morph};
