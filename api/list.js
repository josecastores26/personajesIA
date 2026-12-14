import {list} from '@vercel/blob';
export default async function handler(req,res){
try{
const {blobs}=await list({prefix:'personajes/',limit:1000});
const items=blobs.map(b=>{const f=b.pathname.slice(11).replace(/\.[^.]+$/,'');const [ts,dark,n]=f.split('_');return {url:b.url,ts:Number(ts),dark:dark==='1',n:n||''}}).filter(o=>o.n).sort((a,b)=>a.ts-b.ts);
res.setHeader('Cache-Control','no-store');
res.status(200).json(items);
}catch(e){res.status(500).json({error:String(e.message||e)})}
}
