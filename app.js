const tabs=[...document.querySelectorAll('.tab')],panels=[...document.querySelectorAll('.panel')];
tabs.forEach(t=>t.addEventListener('click',()=>{
  tabs.forEach(x=>x.classList.toggle('active',x===t));
  panels.forEach(p=>p.classList.toggle('active',p.id===t.dataset.panel));
}));

const form=document.getElementById('chatForm');
const input=document.getElementById('prompt');
const messages=document.getElementById('messages');

function makeBubble(text,kind){
  const el=document.createElement('div');
  el.className='bubble '+kind;
  el.textContent=text;
  messages.appendChild(el);
  messages.scrollTop=messages.scrollHeight;
}
function demoReply(message){
  const m=message.toLowerCase();
  if(m.includes('vídeo')||m.includes('video')||m.includes('roteiro')){
    return 'Vamos estruturar seu vídeo em 4 partes: 1) objetivo e público; 2) abertura que apresenta o assunto; 3) conteúdo principal com 2 ou 3 pontos; 4) encerramento com uma chamada clara. Conte mais sobre o tema para adaptar o roteiro.\n\nAviso: esta é uma resposta local de demonstração, não uma IA conectada.';
  }
  if(m.includes('imagem')||m.includes('foto')||m.includes('desenho')){
    return 'Para planejar uma imagem, descreva: assunto principal, cenário, estilo visual, iluminação, cores e formato. Exemplo: “um pequeno café moderno em uma rua arborizada, estilo fotografia editorial, luz suave da manhã, formato horizontal”.\n\nAviso: esta é uma orientação local; nenhuma imagem foi gerada.';
  }
  if(m.includes('trabalho')||m.includes('negócio')||m.includes('negocio')||m.includes('vender')){
    return 'Para organizar uma ideia de trabalho, comece definindo: qual problema você resolve, quem precisa dessa solução, qual será a entrega e como vai testar com poucas pessoas. Evite cobrar por funções que ainda não estão funcionando.';
  }
  return 'Posso ajudar a organizar sua ideia. Tente explicar o objetivo, para quem é, e qual resultado você espera. Posso também preparar um esboço de roteiro ou uma descrição para imagem.\n\nAviso: estou no modo gratuito de demonstração; ainda não há um modelo de IA conectado.';
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  const v=input.value.trim();
  if(!v)return;
  makeBubble(v,'user');
  makeBubble(demoReply(v),'bot');
  input.value='';
  input.focus();
});
document.getElementById('clearChat').addEventListener('click',()=>{
  messages.innerHTML='';
  makeBubble('Conversa limpa. Esta demonstração não salva seu histórico.','bot');
});

function makeResult(text, target){
  const box=document.getElementById(target);
  box.textContent=text;
  box.classList.add('visible');
}
document.getElementById('imageDemo').onclick=()=>{
  const idea=document.getElementById('imagePrompt').value.trim();
  if(!idea){makeResult('Escreva uma ideia primeiro.', 'imageNote');return;}
  makeResult('Descrição organizada (não é uma imagem gerada):\n'+idea+'\n\nSugestões para completar: estilo visual, iluminação, paleta de cores, enquadramento e proporção.','imageNote');
};
document.getElementById('videoDemo').onclick=()=>{
  const idea=document.getElementById('videoPrompt').value.trim();
  if(!idea){makeResult('Escreva uma ideia primeiro.', 'videoNote');return;}
  makeResult('ROTEIRO INICIAL — '+idea+'\n\n1. Abertura: apresente o tema em uma frase.\n2. Desenvolvimento: mostre os 2 ou 3 pontos principais.\n3. Encerramento: conclua com uma mensagem clara.\n\nEste é um roteiro em texto; nenhum vídeo foi renderizado.','videoNote');
};
document.getElementById('year').textContent=new Date().getFullYear();
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
