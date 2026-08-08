// Basit client-side kayıt / login yönetimi ve dynmap ayarı.
// NOT: Bu örnek sadece ön yüz (isteğe bağlı sunucu tarafı doğrulama yok).
(function(){
  const playersKey = 'xxonos_players';
  const dynmapKey = 'xxonos_dynmap';

  // DOM
  const nickEl = document.getElementById('nick');
  const regBtn = document.getElementById('registerBtn');
  const loginBtn = document.getElementById('loginBtn');
  const msgEl = document.getElementById('formMsg');
  const listEl = document.getElementById('playersList');
  const yearEls = document.querySelectorAll('#year');

  // Map page elements (varsa)
  const dynmapInput = document.getElementById('dynmapUrl');
  const setDynmapBtn = document.getElementById('setDynmap');
  const dynmapFrame = document.getElementById('dynmapFrame');

  // Yıl
  yearEls.forEach(e => e.textContent = new Date().getFullYear());

  // Helper: localStorage get/set
  function loadPlayers(){
    try{
      return JSON.parse(localStorage.getItem(playersKey) || '[]');
    }catch(e){ return [];}
  }
  function savePlayers(arr){
    localStorage.setItem(playersKey, JSON.stringify(arr));
  }

  function renderPlayers(){
    if(!listEl) return;
    const players = loadPlayers();
    listEl.innerHTML = '';
    if(players.length === 0){
      listEl.innerHTML = '<li class="muted">Henüz kayıtlı oyuncu yok.</li>';
      return;
    }
    players.forEach(nick => {
      const li = document.createElement('li');
      li.textContent = nick;
      const btn = document.createElement('button');
      btn.textContent = 'Sil';
      btn.className = 'btn';
      btn.style.marginLeft = '12px';
      btn.onclick = () => {
        const filtered = players.filter(x => x !== nick);
        savePlayers(filtered);
        renderPlayers();
      };
      li.appendChild(btn);
      listEl.appendChild(li);
    });
  }

  // Kayıt
  function registerNick(nick){
    nick = nick.trim();
    if(!nick){ showMsg('Lütfen geçerli bir nick girin.'); return; }
    const players = loadPlayers();
    if(players.includes(nick)){ showMsg('Bu nick zaten kayıtlı. Giriş yapabilirsiniz.'); return; }
    players.push(nick);
    savePlayers(players);
    showMsg(`Kayıt başarılı. Hoş geldin, ${nick}!`, true);
    renderPlayers();
  }

  // Giriş (sadece kontrol)
  function loginNick(nick){
    nick = nick.trim();
    if(!nick){ showMsg('Lütfen nick girin.'); return; }
    const players = loadPlayers();
    if(players.includes(nick)){ showMsg(`Giriş başarılı — Hoş geldin, ${nick}!`, true); return; }
    showMsg('Bu nick kayıtlı değil. Önce kayıt ol.'); 
  }

  function showMsg(text, ok){
    if(!msgEl) return;
    msgEl.textContent = text;
    msgEl.style.color = ok ? '#7ef3a6' : '';
    setTimeout(()=>{ if(msgEl) msgEl.textContent=''; }, 5000);
  }

  if(regBtn) regBtn.addEventListener('click', ()=> registerNick(nickEl.value));
  if(loginBtn) loginBtn.addEventListener('click', ()=> loginNick(nickEl.value));
  if(window.addEventListener) window.addEventListener('load', renderPlayers);

  // Dynmap yönetimi
  if(setDynmapBtn && dynmapInput && dynmapFrame){
    // Yükle kayıtlı url
    const saved = localStorage.getItem(dynmapKey) || '';
    if(saved) dynmapInput.value = saved;
    if(saved) dynmapFrame.src = saved;

    setDynmapBtn.addEventListener('click', ()=>{
      const url = dynmapInput.value.trim();
      if(!url){ alert('Lütfen dynmap URL girin.'); return; }
      // Basit kontrol: URL ile başlıyorsa kabul et
      if(!/^https?:\/\//.test(url)) {
        alert('Lütfen geçerli bir URL girin (https://...).');
        return;
      }
      localStorage.setItem(dynmapKey, url);
      dynmapFrame.src = url;
      alert('Dynmap URL ayarlandı.');
    });
  }

  // Eğer iframe boş ise bilgilendir
  if(dynmapFrame && !dynmapFrame.src){
    dynmapFrame.style.display = 'block';
    dynmapFrame.src = '';
  }

})();
