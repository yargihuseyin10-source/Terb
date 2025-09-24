document.getElementById('year').innerText = new Date().getFullYear();

// Basit chatbot
const chatInput = document.getElementById('chatInput');
const chatBody = document.getElementById('chatBody');
chatInput.addEventListener('keypress', function(e){
  if(e.key === 'Enter'){
    const msg = chatInput.value.trim();
    if(!msg) return;
    chatBody.innerHTML += `<div><b>Sen:</b> ${msg}</div>`;
    let reply = 'Hüso burda, sana nasıl yardımcı olabilirim?';
    if(msg.toLowerCase().includes('merhaba')) reply = 'Merhaba! Hüso bot hoş geldin diyor 👋';
    if(msg.toLowerCase().includes('fiyat')) reply = 'Fiyatlarımız ürünlere göre değişiyor, ürünler kısmına göz atabilirsin.';
    if(msg.toLowerCase().includes('teşekkür')) reply = 'Rica ederim 😊';
    chatBody.innerHTML += `<div><b>Hüso:</b> ${reply}</div>`;
    chatInput.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;
  }
});

// Form
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Mesajınız alındı. Teşekkürler!');
  this.reset();
});
