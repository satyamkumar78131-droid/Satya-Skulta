const enc = new TextEncoder(), dec = new TextDecoder();
let engine;
class Engine {
  constructor(i) { this.e=i.exports; this.m=this.e.memory; }
  bytes(s, fn) { const b=enc.encode(s??""); const p=this.e.sculta_alloc(b.length); try { new Uint8Array(this.m.buffer,p,b.length).set(b); return fn(p,b.length); } finally { this.e.sculta_dealloc(p,b.length); } }
  result() { const p=this.e.sculta_result_ptr(), n=this.e.sculta_result_len(), err=this.e.sculta_result_is_err()!==0; const out=dec.decode(new Uint8Array(this.m.buffer,p,n)); if(err) throw Error(out); return out; }
  resultBytes() { const p=this.e.sculta_result_ptr(), n=this.e.sculta_result_len(), err=this.e.sculta_result_is_err()!==0; const out=new Uint8Array(this.m.buffer,p,n).slice(); if(err) throw Error(dec.decode(out)); return out; }
  session() { return new Session(this,this.e.sculta_session_new()); }
}
class Session {
  constructor(x,id){this.x=x;this.id=id}
  eval(code){this.x.bytes(code,(p,n)=>this.x.e.sculta_session_eval(this.id,p,n,0,1));return JSON.parse(this.x.result())}
  inspect(){this.x.e.sculta_session_inspect(this.id);return JSON.parse(this.x.result())}
  exportBytes(format){const f=String(format).toLowerCase(); if(f==='glb'){this.x.e.sculta_session_export_scene(this.id);return this.x.resultBytes()} if(f==='png'){this.x.e.sculta_session_export_scene_png(this.id,768);return this.x.resultBytes()} return this.x.bytes(f,(p,n)=>this.x.bytes('',(pp,nn)=>{this.x.e.sculta_session_export(this.id,p,n,pp,nn,0);return this.x.resultBytes()}))}
}
async function startSculta(){
  const bytes=await (await fetch("sculta.wasm")).arrayBuffer();
  const {instance}=await WebAssembly.instantiate(bytes,{}); engine=new Engine(instance); return engine.session();
}
window.startSculta=startSculta;
