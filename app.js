const tabs=[...document.querySelectorAll('.tab')],panels=[...document.querySelectorAll('.panel')];
tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('active',x===t));panels.forEach(p=>p.classList.toggle('active',p.id===t.dataset.panel));}));
const form=document.getElementById('chatForm'),input=document.getElementById('prompt'),messages=document.getElementById('messages');
form.addEventListener('submit',e=>{e.preventDefault();const v=input.value.trim();if(!v)return;const b=document.createElement('div');b.className='bubble user';b.textContent=v;messages.appendChild(b);const r=document.createElement('div');r.className='bubble bot';r.textContent='Mensagem recebida no protótipo. Para responder com IA de verdade, ainda precisamos conectar um serviço de IA por um servidor seguro.';messages.appendChild(r);input.value='';messages.scrollTop=messages.scrollHeight;});
document.getElementById('imageDemo').onclick=()=>document.getElementById('imageNote').textContent='Descrição preparada. A geração real de imagens será conectada em uma próxima versão.';
document.getElementById('videoDemo').onclick=()=>document.getElementById('videoNote').textContent='Ideia registrada nesta demonstração. A geração real de vídeos ainda não está conectada.';
document.getElementById('year').textContent=new Date().getFullYear();
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
