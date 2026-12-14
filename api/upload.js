import {put} from '@vercel/blob';
export default async function handler(req,res){
if(req.method!=='POST')return res.status(405).json({error:'Método no permitido'});
if(!process.env.CLAVE||req.headers['x-clave']!==process.env.CLAVE)return res.status(401).json({error:'Clave incorrecta'});
const q=new URL(req.url,'http://x').searchParams;
const hex=q.get('n')||'';const dark=q.get('d')==='1'?1:0;
if(!/^[0-9a-f]{2,400}$/.test(hex))return res.status(400).json({error:'Nombre inválido'});
try{
const chunks=[];for await(const c of req)chunks.push(c);
const body=Buffer.concat(chunks);
if(!body.length)return res.status(400).json({error:'Imagen vacía'});
const b=await put('personajes/'+Date.now()+'_'+dark+'_'+hex+'.webp',body,{access:'public',contentType:'image/webp',addRandomSuffix:false});
res.status(200).json({url:b.url});
}catch(e){res.status(500).json({error:String(e.message||e)})}
}
