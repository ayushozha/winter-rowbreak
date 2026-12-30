import * as model from './engine.mjs'
const $=q=>document.querySelector(q)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function download(data){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  a.download='rowbreak.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
const rows=model.example()
let audit
function draw(){
 const n=+$('#split').value,k=+$('#penalty').value
 audit=model.audit(rows,n,k)
 $('#rmse').textContent=audit.rmse.toFixed(3);$('#base').textContent='Mean baseline '+audit.base.toFixed(3)
 $('#n').textContent=n;$('#k').textContent=k
 const path=(a,c)=>'<polyline fill="none" stroke="'+c+'" stroke-width="3.5" points="'+a.map((v,i)=>[5+i*10,159-32*v].join(',')).join(' ')+'"/>'
 $('#plot').innerHTML='<svg viewBox="0 0 600 350"><rect x="'+n*10+'" y="0" width="'+(600-n*10)+'" height="310" fill="#d6efdf"/><path d="M0 159H600 M'+n*10+' 0 V310" stroke="#738384" stroke-dasharray="5 6"/>'+path(rows.map(r=>r[1]),'#144b4a')+path(audit.fitted,'#cc582e')+'<text x="10" y="338" fill="#144b4a">Observed</text><text x="116" y="338" fill="#b3421c">Fitted</text></svg>'
}
document.oninput=draw;$('#download').onclick=()=>download(audit);draw()
