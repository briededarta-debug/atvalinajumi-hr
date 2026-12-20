import {neon} from '@neondatabase/serverless';
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).end();
 if(!process.env.HR_ADMIN_KEY||req.headers.authorization!=='Bearer '+process.env.HR_ADMIN_KEY)return res.status(401).json({error:'Nepieciešama HR piekļuve'});
 try{
 const {rows,mode}=req.body;
 if(!Array.isArray(rows)||!rows.length||rows.length>500||!['employees','balances'].includes(mode))return res.status(400).json({error:'Nederīgs imports'});
 const ids=new Set();
 for(const r of rows){
 const id=Number(r.id),balance=Number(r.sakuma_uzkrajums),date=r.uzkrajuma_datums;
 if(!Number.isSafeInteger(id)||id<1||ids.has(id)||r.sakuma_uzkrajums===''||r.sakuma_uzkrajums==null||!Number.isFinite(balance)||Math.abs(balance)>1000||typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)return res.status(400).json({error:'Nederīga rinda vai atkārtots ID: '+r.id});
 ids.add(id);
 if(mode==='employees'&&(!['vards','uzvards','pilseta','veikals'].every(k=>typeof r[k]==='string'&&r[k].trim()&&r[k].length<=120)||!Number.isInteger(Number(r.bernu_dienas))||Number(r.bernu_dienas)<0||Number(r.bernu_dienas)>30))return res.status(400).json({error:'Nepilnīgi darbinieka dati: '+id});
 }
 const sql=neon(process.env.DATABASE_URL);
 if(mode==='balances'){const existing=await sql`SELECT id FROM darbinieki WHERE id=ANY(${[...ids]}::int[])`;if(existing.length!==ids.size)return res.status(400).json({error:'Vismaz viens darbinieka ID nav atrasts'});}
 await sql.transaction(rows.map(r=>mode==='balances'?sql`UPDATE darbinieki SET sakuma_uzkrajums=${Number(r.sakuma_uzkrajums)},uzkrajuma_datums=${r.uzkrajuma_datums} WHERE id=${Number(r.id)}`:sql`INSERT INTO darbinieki(id,vards,uzvards,amats,strukturvieniba,pilseta,veikals,sakuma_uzkrajums,uzkrajuma_datums,bernu_dienas) VALUES(${Number(r.id)},${r.vards},${r.uzvards},${r.amats||'Darbinieks'},${r.pilseta},${r.pilseta},${r.veikals},${Number(r.sakuma_uzkrajums)},${r.uzkrajuma_datums},${Number(r.bernu_dienas)}) ON CONFLICT(id) DO UPDATE SET vards=EXCLUDED.vards,uzvards=EXCLUDED.uzvards,amats=EXCLUDED.amats,strukturvieniba=EXCLUDED.strukturvieniba,pilseta=EXCLUDED.pilseta,veikals=EXCLUDED.veikals,sakuma_uzkrajums=EXCLUDED.sakuma_uzkrajums,uzkrajuma_datums=EXCLUDED.uzkrajuma_datums,bernu_dienas=EXCLUDED.bernu_dienas`));
 return res.json({ok:true,count:rows.length});
 }catch(e){console.error(e.message);return res.status(500).json({error:'Imports neizdevās; pārbaudi datubāzi un failu'});}
}