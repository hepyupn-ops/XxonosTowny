// site.js — kayıt, dynmap ve küçük etkileşimler
(function(){
  // kayıt/localStorage
  const playersKey = 'xxonos_players_v2';
  const nickEl = document.getElementById('nick');
  const registerBtn = document.getElementById('registerBtn');
  const loginBtn = document.getElementById('loginBtn');
  const playersList = document.getElementById('players');
  const regMsg = document.getElementById('regMsg');

  function loadPlayers(){
    try{ return JSON.parse(localStorage.getItem(playersKey) || '[]'); }catch(e){ return []; }
  }
  function savePlayers(arr){ localStorage.setItem(playersKey, JSON.stringify(arr)); }
  function renderPlayers(){
    if(!playersList) return;
    const players = loadPlayers();
    playersList.innerHTML = '';
    players.forEach(n => {
      const li = document.createElement('li');
      li.textContent = n;
      const b = document.createElement('button'); b.textContent = 'Kaldır'; b.className='btn ghost small';
      b.onclick = ()=>{ const filtered = players.filter(x=>x!==n); savePlayers(filtered); renderPlayers(); };
      li.appendChild(b);
      playersList.appendChild(li);
    });
    if(players.length===0) playersList.innerHTML = '<li class="small">Henüz kayıtlı oyuncu yok.</li>';
  }

  function showMsg(t, ok){ if(!regMsg) return; regMsg.textContent = t; regMsg.style.color = ok ? '#7ef3a6' : ''; setTimeout(()=> regMsg.textContent='',4000); }

  registerBtn && registerBtn.addEventListener('click', ()=>{
    const nick = nickEl.value && nickEl.value.trim();
    if(!nick) { showMsg('Lütfen geçerli bir nick girin.'); return; }
    const players = loadPlayers();
    if(players.includes(nick)){ showMsg('Bu nick zaten kayıtlı.'); return; }
    players.unshift(nick);
    savePlayers(players);
    renderPlayers();
    showMsg('Kayıt başarılı! Hoş geldin, '+nick, true);
    nickEl.value='';
  });

  loginBtn && loginBtn.addEventListener('click', ()=>{
    const nick = nickEl.value && nickEl.value.trim();
    if(!nick) { showMsg('Lütfen nick girin.'); return; }
    const players = loadPlayers();
    if(players.includes(nick)){ showMsg('Giriş başarılı. Hoş geldin, '+nick, true); return; }
    showMsg('Bu nick kayıtlı değil. Lütfen önce kayıt ol.');
  });

  // dynmap embed (map page)
  const setMapBtn = document.getElementById('setMap');
  const dynmapInput = document.getElementById('dynmapUrl');
  const mapEmbed = document.getElementById('mapEmbed');
  const dynKey = 'xxonos_dynmap_v2';

  if(setMapBtn && dynmapInput && mapEmbed){
    const saved = localStorage.getItem(dynKey) || '';
    if(saved) {
      dynmapInput.value = saved;
      embedMap(saved);
    }
    setMapBtn.addEventListener('click', ()=>{
      const url = dynmapInput.value.trim();
      if(!url) { alert('Lütfen bir Dynmap URL girin.'); return; }
      if(!/^https?:\/\//.test(url)){ alert('Geçerli bir URL girin (https://...)'); return; }
      localStorage.setItem(dynKey, url);
      embedMap(url);
      alert('Dynmap ayarlandı.');
    });
  }

  function embedMap(url){
    mapEmbed.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.src = url; iframe.loading = 'lazy'; iframe.title = 'Dynmap'; iframe.style.border='0'; iframe.style.width='100%'; iframe.style.height='520px'; iframe.className='map-iframe';
    mapEmbed.appendChild(iframe);
  }

  // init
  renderPlayers();
  // year
  const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();

  // smooth scroll for join button
  const joinBtn = document.getElementById('joinBtn'); if(joinBtn){ joinBtn.addEventListener('click', (e)=>{ e.preventDefault(); document.getElementById('register').scrollIntoView({behavior:'smooth'}); }); }
})();
