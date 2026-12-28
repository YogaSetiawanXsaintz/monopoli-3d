// Meringankan GLB besar (Draco, jutaan segitiga, tekstur besar) supaya lancar di HP.
// node tools/ringankan.mjs masuk.glb keluar.glb [segitiga] [tekstur]
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dedup,weld,simplify,prune,quantize,textureCompress} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';
import draco3d from 'draco3dgltf';
import sharp from 'sharp';
let io;
export const hitung=d=>d.getRoot().listMeshes().flatMap(m=>m.listPrimitives()).reduce((a,p)=>a+(p.getIndices()?.getCount()??p.getAttribute('POSITION').getCount())/3,0);
export async function ringankan(masuk,keluar,maks=40000,tek=1024){
 io??=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule()});await MeshoptSimplifier.ready;
 const d=await io.read(masuk),a=hitung(d);await d.transform(dedup(),weld());
 for(let i=0;i<4&&hitung(d)>maks*1.1;i++)await d.transform(simplify({simplifier:MeshoptSimplifier,ratio:maks/hitung(d),error:[.004,.012,.03,.08][i]}));
 await d.transform(prune(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[tek,tek],quality:86}),quantize());
 for(const e of d.getRoot().listExtensionsUsed())if(/draco|meshopt/i.test(e.extensionName))e.dispose();
 await io.write(keluar,d);return[Math.round(a),Math.round(hitung(d))]}
if(process.argv[1]?.endsWith('ringankan.mjs'))console.log(await ringankan(process.argv[2],process.argv[3],+process.argv[4]||undefined,+process.argv[5]||undefined));
