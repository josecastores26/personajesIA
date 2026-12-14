import {del} from '@vercel/blob';
export default async function handler(req,res){
if(req.method!=='POST')return res.status(405).json({error:'Método no permitido'});
if(!process.env.CLAVE||req.headers['x-clave']!==process.env.CLAVE)return res.status(401).json({error:'Clave incorrecta'});
const url=(req.body&&req.body.url)||'';
if(typeof url!=='string'||!url.includes('/personajes/'))return res.status(400).json({error:'Dirección inválida'});
try{await del(url);res.status(200).json({ok:true})}catch(e){res.status(500).json({error:String(e.message||e)})}
}
