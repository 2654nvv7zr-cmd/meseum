// Zet een HEIC-foto om naar JPEG, op het toestel zelf. Draait apart van de app en wordt pas opgehaald als er een HEIC gekozen wordt.
// Leest met libheif (LGPL-3.0, zie LICENSE), https://github.com/strukturag/libheif
importScripts('libheif.js');
let L;
const lib=async()=>{const m=await fetch('libheif.wasm').then(r=>{if(!r.ok)throw new Error('ophalen');return r.arrayBuffer()});return new Promise((r,x)=>{let o;o=libheif({wasmBinary:m,onRuntimeInitialized(){setTimeout(()=>r(o))},onAbort:x});if(o?.then)o.then(r,x)})};
onmessage=async e=>{try{L=L||await lib();const l=new L.HeifDecoder().decode(new Uint8Array(e.data));if(!l?.length)throw new Error('leeg');const i=l.find(q=>q.is_primary?.())||l[0],w=i.get_width(),h=i.get_height(),d=new ImageData(w,h);
 await new Promise((r,x)=>i.display(d,q=>q?r():x(new Error('beeld'))));l.forEach(q=>q.free?.());
 const v=new OffscreenCanvas(w,h);v.getContext('2d').putImageData(d,0,0);const z=Math.min(1,2000/Math.max(w,h)),c=new OffscreenCanvas(Math.max(1,Math.round(w*z)),Math.max(1,Math.round(h*z)));c.getContext('2d').drawImage(v,0,0,c.width,c.height);
 postMessage({b:await c.convertToBlob({type:'image/jpeg',quality:.92})})}catch(x){postMessage({f:String(x?.message||x)})}};
