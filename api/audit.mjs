import { auditWebsite } from '../lib/audit-engine.mjs';

export const config = { maxDuration: 60 };

export default async function handler(request,response) {
  if(request.method!=='POST'){
    response.setHeader('Allow','POST');
    return response.status(405).json({error:'Method not allowed.'});
  }
  try{
    const body=typeof request.body==='string'?JSON.parse(request.body):request.body;
    if(!body?.url||typeof body.url!=='string')return response.status(400).json({error:'A website URL is required.'});
    const report=await auditWebsite(body.url);
    response.setHeader('Cache-Control','no-store');
    return response.status(200).json(report);
  }catch(error){
    console.error('Audit failed:',error);
    const message=/private|credentials|standard web ports|HTTP and HTTPS|resolve to a public/i.test(error.message)?error.message:'The website could not be audited.';
    return response.status(400).json({error:message});
  }
}
