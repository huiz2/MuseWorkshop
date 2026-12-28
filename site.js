fetch('release.json',{cache:'no-store'}).then(r=>r.json()).then(release=>{
 const version='1.2.'+release.run
 document.querySelector('#date').textContent='· v'+version+' · '+release.date.split('-').reverse().join('/')
 for(const key of ['windows','mac']){
  const item=release[key],card=document.getElementById(key)
  const link=card.querySelector('a')
  link.href+='?build='+item.sha256.slice(0,12)
  card.querySelector('.size').textContent='· v'+version+' · '+(item.bytes/1048576).toFixed(2).replace('.',',')+' MB'
  const button=card.querySelector('button')
  button.hidden=false
  button.onclick=async()=>{
   try{await navigator.clipboard.writeText(item.sha256);button.textContent='Đã sao chép';setTimeout(()=>button.textContent='Sao chép SHA-256',2200)}
   catch{window.prompt('SHA-256',item.sha256)}
  }
 }
}).catch(()=>{})