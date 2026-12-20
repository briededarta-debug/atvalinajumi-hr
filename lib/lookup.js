export function employeesByName(rows, name = '') {
  const clean = s => s.trim().replace(/\s+/g,' ').toLocaleLowerCase('lv');
  const term = clean(name);
  return rows.filter(r => clean(r.vards+' '+r.uzvards).includes(term));
}
export function readResult(rows) {
  const content = [{type:'text', text:JSON.stringify(rows)}];
  if (!rows.length) content.push({type:'text', text:'Nekas nav atrasts.'});
  return {content};
}
