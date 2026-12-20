export const types=['Ikgadējais','Bezalgas','Papildatvaļinājums'];
export function validate(data){
 const date=v=>typeof v==='string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10)===v;
 if(!data || !Number.isInteger(Number(data.darbinieks_id)) || Number(data.darbinieks_id)<1) return 'Izvēlies darbinieku.';
 if(!date(data.sakums)||!date(data.beigas)) return 'Norādi derīgus datumus.';
 if(data.beigas<data.sakums) return 'Beigu datums nevar būt pirms sākuma datuma.';
 if(!types.includes(data.veids)) return 'Izvēlies atvaļinājuma veidu.';
 if(typeof (data.komentars??'')!=='string'||(data.komentars??'').length>500) return 'Komentārs nedrīkst pārsniegt 500 rakstzīmes.';
 return null;
}