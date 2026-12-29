const $ = (id) => document.getElementById(id);
const starter = [
  {id:1,title:'Midnight City',artist:'M83',source:'YOUR PLAYLIST',audio:'',video:'',lyrics:'Add lyrics for this track in the song editor.'},
  {id:2,title:'After Dark',artist:'Mr.Kitty',source:'YOUR PLAYLIST',audio:'',video:'',lyrics:'Add lyrics for this track in the song editor.'},
  {id:3,title:'The Less I Know The Better',artist:'Tame Impala',source:'YOUR PLAYLIST',audio:'',video:'',lyrics:'Add lyrics for this track in the song editor.'}
];
let tracks = JSON.parse(localStorage.getItem('gw-tracks') || 'null') || starter;
let active = 0, shuffleOn = false, repeatOn = false, muted = false;
const audio = $('audio');
function save(){localStorage.setItem('gw-tracks',JSON.stringify(tracks));}
function current(){return tracks[active];}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){
  const t=current(); if(!t)return;
  $('stageTitle').textContent=t.title; $('stageArtist').textContent=t.artist; $('trackSource').textContent=t.source.toUpperCase(); $('miniTitle').textContent=t.title; $('miniArtist').textContent=t.artist; $('lyricsText').textContent=t.lyrics || 'No lyrics added for this track yet.';
  $('trackCount').textContent=String(tracks.length).padStart(2,'0')+' TRACKS';
  $('songCarousel').innerHTML=tracks.map((x,i)=>`<button class="song-card ${i===active?'selected':''}" data-index="${i}"><span class="song-art">${i===active?'♫':'♪'}</span><span class="song-meta"><b>${esc(x.title)}</b><small>${esc(x.artist)}</small></span><span class="song-more">${i===active?'●':'···'}</span></button>`).join('');
  $('songCarousel').querySelectorAll('.song-card').forEach(b=>b.addEventListener('click',()=>selectTrack(Number(b.dataset.index))));
  $('videoStatus').textContent=t.video?'CUSTOM VISUAL MATCH':'VISUAL MATCH · DEFAULT AMBIENCE';
  setVideo(t.video); if(t.audio && audio.src!==t.audio){audio.src=t.audio;audio.load();} else if(!t.audio){audio.removeAttribute('src');audio.load();$('playPause').textContent='▶';}
}
function setVideo(url){const layer=$('videoLayer');layer.innerHTML='';$('stageBackdrop').style.display='';if(!url)return;
  try{const u=new URL(url);let id='';if(u.hostname.includes('youtu.be'))id=u.pathname.slice(1);else if(u.hostname.includes('youtube.com'))id=u.searchParams.get('v')||u.pathname.split('/').filter(Boolean).pop();
    if(id && /^[\w-]{6,}$/.test(id)){layer.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${encodeURIComponent(id)}&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;$('stageBackdrop').style.display='none';return;}
    if(u.hostname.includes('soundcloud.com')){layer.innerHTML=`<iframe src="https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&auto_play=false&visual=true" allow="autoplay"></iframe>`;return;}
    if(/\.(mp4|webm|ogg)(\?.*)?$/i.test(u.pathname+u.search)){layer.innerHTML=`<video src="${esc(url)}" autoplay muted loop playsinline></video>`;$('stageBackdrop').style.display='none';return;}
    layer.innerHTML=`<div class="video-placeholder">Link saved · open the source to view this match</div>`;
  }catch{}
}
function selectTrack(i){if(i<0||i>=tracks.length)return;active=i;render();if(current().audio){audio.play().then(()=>$('playPause').textContent='Ⅱ').catch(()=>{});} }
function next(){if(!tracks.length)return;selectTrack(shuffleOn?Math.floor(Math.random()*tracks.length):(active+1)%tracks.length);}
function prev(){if(audio.currentTime>3){audio.currentTime=0;return;}selectTrack((active-1+tracks.length)%tracks.length);}
function fmt(s){if(!Number.isFinite(s))return '0:00';return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');}
$('playPause').onclick=()=>{if(!current().audio){$('infoDialog').showModal();return;}if(audio.paused)audio.play().then(()=>$('playPause').textContent='Ⅱ').catch(()=>{});else{audio.pause();$('playPause').textContent='▶';}};
$('next').onclick=next;$('previous').onclick=prev;$('back10').onclick=()=>audio.currentTime=Math.max(0,audio.currentTime-10);$('forward10').onclick=()=>audio.currentTime=Math.min(audio.duration||0,audio.currentTime+10);
$('shuffle').onclick=()=>{$('shuffle').classList.toggle('on');shuffleOn=!shuffleOn;};$('repeat').onclick=()=>{$('repeat').classList.toggle('on');repeatOn=!repeatOn;};
audio.addEventListener('timeupdate',()=>{if(audio.duration){$('progress').value=audio.currentTime/audio.duration*100;$('currentTime').textContent=fmt(audio.currentTime);$('duration').textContent=fmt(audio.duration);}});
$('progress').oninput=()=>{if(audio.duration)audio.currentTime=audio.duration*$('progress').value/100;};audio.addEventListener('ended',()=>{if(repeatOn){audio.currentTime=0;audio.play();}else next();});
$('mute').onclick=()=>{muted=!muted;audio.muted=muted;$('mute').classList.toggle('on',muted);};
$('scrollLeft').onclick=()=>$('songCarousel').scrollBy({left:-300,behavior:'smooth'});$('scrollRight').onclick=()=>$('songCarousel').scrollBy({left:300,behavior:'smooth'});
$('addTrack').onclick=()=>$('songDialog').showModal();
$('songForm').onsubmit=(e)=>{e.preventDefault();const t={id:Date.now(),title:$('songName').value.trim(),artist:$('songArtist').value.trim(),source:$('songSource').value,audio:$('audioUrl').value.trim(),video:$('videoUrl').value.trim(),lyrics:$('songLyrics').value.trim()};tracks.push(t);active=tracks.length-1;save();render();$('songDialog').close();e.target.reset();};
$('editMatch').onclick=()=>{$('matchUrl').value=current().video||'';$('matchDialog').showModal();};
$('matchForm').onsubmit=(e)=>{e.preventDefault();current().video=$('matchUrl').value.trim();save();render();$('matchDialog').close();};
document.querySelectorAll('[data-search]').forEach(b=>b.onclick=async()=>{const q=encodeURIComponent(current().artist+' '+current().title+(b.dataset.search==='live'?' live performance':b.dataset.search==='official'?' official music video':''));const base=b.dataset.search==='google'?'https://www.google.com/search?tbm=vid&q=':'https://www.youtube.com/results?search_query=';await window.glasswave.openExternal(base+q);});
document.querySelectorAll('.source').forEach(b=>b.onclick=async()=>{const s=b.dataset.service;const urls={'Spotify':'https://open.spotify.com/','YouTube Music':'https://music.youtube.com/','SoundCloud':'https://soundcloud.com/'};await window.glasswave.openExternal(urls[s]);});
$('lyricsToggle').onclick=()=> $('lyricsPanel').classList.toggle('show');$('closeLyrics').onclick=()=> $('lyricsPanel').classList.remove('show');$('fullscreen').onclick=()=>{if(!document.fullscreenElement)$('stage').requestFullscreen?.();else document.exitFullscreen?.();};
$('minimizeHint').onclick=()=> $('infoDialog').showModal();document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{document.querySelectorAll('.nav').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(b.dataset.view==='search')$('matchDialog').showModal();else if(b.dataset.view==='library')$('songCarousel').scrollIntoView({behavior:'smooth',block:'center'});});
render();
