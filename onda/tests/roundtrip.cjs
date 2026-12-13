// Run from the ONDA folder. Node 22+ and @napi-rs/canvas are only needed for development.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const code=fs.readFileSync('ONDA.html','utf8').split('<script>')[1].split('</script>')[0];
const elements={},element=()=>({dataset:{},value:'',classList:{add(){},remove(){}},style:{},setAttribute(){},addEventListener(){},append(){},replaceChildren(){},pause(){},play(){return Promise.resolve()},load(){},removeAttribute(){},click(){}});
const document={
  documentElement:{},querySelectorAll:()=>[],
  getElementById(id){return elements[id]??=id==='progress'||id==='strip'?Object.assign(createCanvas(1040,100),element()):element()},
  createElement(type){return type==='canvas'?createCanvas(1,1):element()}
};
const env={Blob,URL,Response,CompressionStream,crypto:{},document,navigator:{language:'en'},console,setTimeout,TextEncoder,TextDecoder,Uint8Array,atob,addEventListener(){},createImageBitmap:loadImage};
env.window=env;
async function test(){
  const url=code.match(/qrSrc="([^"]+)"/)[1];
  env.qrBitmap=await loadImage(Buffer.from(url.split(',')[1],'base64'));
  env.qrBitmap.decode=async()=>{};
  const script=code.replace('const qrImage=new Image();qrImage.src=qrSrc;','const qrImage=qrBitmap;').replace('refresh();build(true);','');
  vm.runInNewContext(script+'\n;globalThis.api={build,loadPhotos,showPart,clearRead,ingest,prepareClips,drawStrip,encodeParts,verifyImage,sheet,pdfFile,oggOpus,scanAll,interleave,restoreRS,openAudio,opus,snapshot:()=>({parts,dirty,expected,collected,demoBytes,combined})}',env);
  const api=env.api;
  const data=Uint8Array.from({length:192},(_,i)=>(i*31+21)&255);
  const coded=api.interleave(data,2);
  for(let i=0;i<32;i++)coded[i]^=31;
  assert.deepEqual(api.restoreRS(coded,2).res,data);
  console.log('RS repair OK');
  await api.build(true);
  const {dirty,parts,demoBytes}=api.snapshot();
  assert.equal(dirty,false,elements.state.textContent);
  assert.equal(parts.length,1);await api.loadPhotos([],true);
  assert.deepEqual(api.snapshot().collected.get(0).b,demoBytes);
  console.log('Demo to A4 to Ogg, byte-exact',demoBytes.length);
  const exportDir=process.env.QA_OUTPUT;
  const write=(name,bytes)=>{if(exportDir)fs.writeFileSync(exportDir+'/'+name,bytes)};
  const pdf=await api.pdfFile(parts,'Blue hour');
  write('demo.pdf',Buffer.from(await pdf.arrayBuffer()));
  write('demo.png',api.drawStrip(parts[0]).toBuffer('image/png'));
  write('demo-sheet.png',api.sheet(parts,'Blue hour').toBuffer('image/png'));
  const signal=Float32Array.from({length:12*48000},(_,i)=>.7*Math.sin(2*Math.PI*330*i/48000)*Math.sin(i/11000));
  const clips=await api.prepareClips(signal,true);
  assert.equal(clips.length,4);const waves=await api.encodeParts(clips);
  await api.verifyImage(api.sheet(waves,'Test'),clips);
  api.clearRead();
  for(let i of [3,0,3,2,1]) {
    const pic=api.drawStrip(waves[i],2);
    await api.ingest(api.scanAll(pic));assert.deepEqual(api.snapshot().collected.get(i).b,clips[i].bytes);
    write('pcm-'+i+'.png',pic.toBuffer('image/png'));
  }
  assert.equal(api.snapshot().collected.size,4);
  console.log('PCM 12 s, out of order + duplicate OK');
  const one=api.scanAll(api.drawStrip(parts[0],2));
  await assert.rejects(api.ingest(one));
  api.clearRead();one[0].raw[100]^=1;await assert.rejects(api.ingest(one));
  assert.equal(api.snapshot().collected.size,0);
  console.log('Rejected mixed sessions and tampered content');
  for(const f of process.argv.slice(2)){
    const c=await loadImage(f);const img=createCanvas(c.width,c.height);img.getContext('2d').drawImage(c,0,0);
    const decoded=api.scanAll(img);
    assert(decoded.length,'Image not recognized '+f);
    await api.ingest(decoded);
    console.log(f,decoded.length,api.snapshot().collected.size);
    api.clearRead();
  }
}
test().catch(e=>{console.error(e);process.exitCode=1});
