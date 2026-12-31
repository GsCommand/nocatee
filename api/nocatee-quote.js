'use strict';
const endpoint="https://ntfy.sh/hs-quotes";
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
 const origin=req.headers.origin,host=req.headers.host;
 if(!origin||!host||origin!=='https://'+host&&!(process.env.VERCEL_ENV!=='production'&&origin==='http://'+host))return res.status(403).json({error:'Origin not allowed'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'Unsupported content'});
 let body=req.body;if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({error:'Invalid request'});}}
 if(!body||typeof body!=='object'||Array.isArray(body)||JSON.stringify(body).length>3000)return res.status(400).json({error:'Invalid request'});
 const clean=(k,n)=>typeof body[k]==='string'?body[k].trim().slice(0,n):'';
 const name=clean('name',120),estimate=clean('estimate',120),phone=clean('phone',30),address=clean('address',240);
 if(!name||!estimate||!address||phone.replace(/\D/g,'').length<7)return res.status(400).json({error:'Check required fields'});
 if(process.env.VERCEL_ENV==='preview'&&(!/QA TEST/i.test(name)||!/^TEST ONLY/i.test(address)))return res.status(400).json({error:'Preview accepts clearly marked test requests only'});
 const headers={Title:'New HydroSeal Quote! - Nocatee',Priority:'high','Content-Type':'text/plain; charset=utf-8'};
 if(process.env.NTFY_TOKEN)headers.Authorization='Bearer '+process.env.NTFY_TOKEN;
 try{
 const response=await fetch(endpoint,{method:'POST',headers,body:'New HydroSeal Quote!\n'+name+' — '+estimate+'\n'+phone+' — '+address,signal:AbortSignal.timeout(10000)});
 if(!response.ok)return res.status(502).json({error:'Notification delivery failed'});
 const receipt=await response.json();
 const topic=new URL(endpoint).pathname.slice(1);
 if(receipt.event!=='message'||typeof receipt.id!=='string'||receipt.id.length<6||receipt.topic!==topic)return res.status(502).json({error:'Notification receipt not verified'});
 console.info('Nocatee notification receipt accepted:',receipt.id);
 return res.status(200).json({ok:true,receipt:receipt.id});
 }catch{return res.status(502).json({error:'Notification delivery failed'});}
};
