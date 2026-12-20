export const page = `<!doctype html><html lang="lv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MCP pārbaude · Atvaļinājumi HR</title>
<style>body{background:#edf5f1;color:#214f40;font:17px/1.5 system-ui;margin:6vh auto;padding:0 6%;max-width:760px}main{background:white;border-radius:20px;padding:5%}li{padding:10px 0;border-bottom:1px solid #dae7e0}button{background:#214f40;border:0;color:white;border-radius:8px;font:inherit;padding:10px 18px;cursor:pointer}a{color:inherit}code{overflow-wrap:anywhere}</style>
<p><a href="/">Atvaļinājumi HR</a> &nbsp; / &nbsp; Claude savienojums</p>
<main><h1>MCP servera pārbaude</h1><p id="state" role="status">Pārbaudu savienojumu…</p><ol></ol><button onclick="location.reload()">Pārbaudīt vēlreiz</button>
<h2>Kā pieslēgt Claude?</h2><p>Pievieno pielāgotu savienotāju un ievadi šo adresi.</p><code id="url"></code><p>Pēc pieslēgšanas jautā “Cik atvaļinājuma pieteikumu gaida apstiprinājumu?”</p>
<small>Pārbaude tikai nolasa demonstrācijas datus. Tā nepārbauda Tava Claude konta iestatījumus.</small></main>
<script>
const url=location.origin+'/api/mcp', state=document.querySelector('#state');
document.querySelector('#url').textContent=url;
let id=0;
async function call(method,params={}){
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:++id,method,params})});
 if(!r.ok)throw Error('HTTP '+r.status);
 const v=await r.json();if(v.error||v.result?.isError)throw Error(method);return v.result;
}
(async()=>{
 await call('initialize',{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'HR',version:'1'}});
 await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'})});
 const {tools}=await call('tools/list');
 let ok=0;
 for(const [name,title] of Object.entries({list_employees:'Darbinieki',list_leave_requests:'Pieteikumi',find_overlaps:'Pārklāšanās pāri',leave_balances:'Atlikumi uz 01.03.2027.'})){
 const li=document.createElement('li');document.querySelector('ol').append(li);li.textContent=title+' • pārbaudu…';
 try{
 if(!tools.some(t=>t.name===name))throw Error(name);
 const result=await call('tools/call',{name,arguments:name==='leave_balances'?{date:'2027-03-01'}:{}});
 const rows=JSON.parse(result.content[0].text);if(!Array.isArray(rows))throw Error(name);
 li.textContent=title+' • '+rows.length+' ('+name+')';ok++;
 }catch{li.textContent=title+' • neizdevās nolasīt ('+name+')'}
 }
 state.textContent=ok===4?'Visi četri MCP rīki darbojas.':'Datus nolasīja '+ok+' no 4 rīkiem. Mēģini vēlreiz.';
})().catch(()=>state.textContent='Neizdevās sazināties ar MCP serveri. Atkārto pārbaudi.');
</script></html>`;
