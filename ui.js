/* MedTestUni: слой редизайна. Подключается одной строкой в конце index.html (после основного <script>). */
(function(){
var D='--bg:#0B1210;--card:#151F1B;--tx:#F2F6F3;--mu:#A3B3AA;--ac:#12A875;--ac2:#1C2923;--bd:#24332C;--mint:#65D6A8;--ok:#65D6A8;--okb:#12301F;--er:#ef7a6c;--erb:#3a1c19;--wa:#e8b14f;--wab:#3a2e14';
var CSS=`
:root{--bg:#F6FAF7;--card:#E8F1EB;--tx:#0E2A1F;--mu:#5A6F64;--ac:#0F7A4F;--ac2:#D5E8DC;--bd:#D2E2D8;--mint:#0F7A4F;--ok:#1b8a4b;--okb:#dff3e6;--er:#c0392b;--erb:#fbe8e5;--wa:#b7791f;--wab:#fdf3dc;--r:20px}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){${D}}}
:root[data-theme="dark"]{${D}}
body{font-family:Manrope,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:1100px}
h1,h2{font-weight:800;letter-spacing:-.02em}
header{border:0;background:var(--bg);padding:14px 20px;gap:12px}
.logo{display:flex;align-items:center;gap:6px;font-weight:800;color:var(--tx);margin:0}
.logo b{color:var(--ac);font-size:26px;letter-spacing:-1.5px}
.logo svg{width:26px;height:16px;stroke:var(--mint);fill:none;stroke-width:2.2;stroke-linejoin:round}
nav{margin:0 auto;gap:6px}
nav button{border:0;background:none;border-bottom:2px solid transparent;border-radius:0;padding:8px 12px;font-weight:600}
nav button.on{color:var(--mint);border-bottom-color:var(--ac);background:none}
svg.i{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
nav svg{display:none}
#thm{width:40px;height:40px;padding:0;display:grid;place-items:center;border-radius:50%}
#usr{position:relative}
#pb{width:40px;height:40px;padding:0;border-radius:50%;background:var(--ac2);border-color:transparent;color:var(--mint)}
#pm{position:absolute;right:0;top:50px;width:230px;z-index:30;display:flex;flex-direction:column;gap:12px;background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:14px;box-shadow:0 8px 28px rgba(0,0,0,.25)}
#pm[hidden]{display:none}
#pm b{word-break:break-word;line-height:1.3}
.btn{border-radius:999px;display:inline-flex;align-items:center;gap:8px;justify-content:center}
.btn.pr{background:var(--ac);border-color:var(--ac);color:#fff}
.card{border:0;background:var(--card);border-radius:var(--r)}
.opt{background:var(--card);border:1.5px solid transparent;border-radius:var(--r);padding:16px}
.opt:hover{border-color:var(--ac)}.opt.sel{border-color:var(--ac);background:var(--ac2)}
.qwrap .card .opt{background:var(--bg);border-color:var(--bd)}
.qwrap .card .opt.sel{background:var(--ac2);border-color:var(--ac)}
.grid>.opt,#app>.opt{position:relative;padding-right:56px}
.grid>.opt::after,#app>.opt::after{content:'\\203A';position:absolute;right:14px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:50%;background:var(--ac2);color:var(--mint);display:grid;place-items:center;font-size:20px;line-height:1}
.stat div{background:var(--card);border:0;border-radius:var(--r)}
.home{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:6px}
.hero{grid-column:span 2;grid-row:span 2;position:relative;overflow:hidden;background:var(--card);border-radius:28px;padding:36px;min-height:300px;display:flex;flex-direction:column;justify-content:center;gap:16px}
.hero h1{font-size:clamp(40px,7vw,64px);margin:0;line-height:1}.hero h1 span{color:var(--ac)}
.hero p{max-width:340px;font-size:18px;margin:0}
.hero .btn{align-self:flex-start;padding:14px 24px;font-size:16px;font-weight:700;position:relative;z-index:1}
.hero .doc{position:absolute;right:24px;bottom:0;height:86%;max-width:44%}
.tile{display:flex;align-items:center;gap:14px;background:var(--card);border-radius:var(--r);padding:20px;cursor:pointer;min-height:110px}
.tile:hover{outline:2px solid var(--mint)}
.tile.pr{background:var(--ac);color:#fff}
.tile svg.i{width:44px;height:44px}
.tile>div{flex:1}.tile b{display:block;font-size:19px;line-height:1.2}.tile small{display:block;opacity:.75;font-size:14px;margin-top:4px}
.tile .go{width:38px;height:38px;border-radius:50%;background:var(--bg);color:var(--tx);display:grid;place-items:center;flex:none}
.tile.pr .go{background:#fff;color:var(--ac)}.tile .go svg.i{width:18px;height:18px}
@media(max-width:700px){
header{padding:12px 16px}
main{padding-bottom:110px}
nav{position:fixed;left:0;right:0;bottom:0;z-index:20;margin:0;flex-wrap:nowrap;justify-content:space-around;gap:0;background:var(--card);border-radius:22px 22px 0 0;padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 24px rgba(0,0,0,.18)}
nav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;padding:6px 2px;border-bottom:0;color:var(--mu)}
nav button.on{color:var(--mint)}
nav svg{display:block}
.home{grid-template-columns:1fr}
.hero{grid-column:auto;grid-row:auto;padding:24px;min-height:280px}
.hero p{max-width:58%;font-size:16px}
.hero .doc{right:8px;max-width:42%}
}`;
var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap';document.head.appendChild(f);

var P={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
 tests:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 prog:'<path d="M5 21V11M12 21V4M19 21v-7"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
 trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>',
 clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 13l2 2 4-4"/>',
 cap:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5"/>',
 heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 arr:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
 moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>'};
function I(n){return '<svg class="i" viewBox="0 0 24 24">'+P[n]+'</svg>'}

var DOC='<svg class="doc" viewBox="0 0 200 230"><path d="M20 230c0-60 25-85 80-85s80 25 80 85z" fill="#F2F6F3" stroke="#0B1210" stroke-width="3"/><path d="M78 148l22 40 22-40z" fill="#12A875"/><path d="M70 150c-6 30 0 50 14 55M130 150c6 30 0 50-14 55" fill="none" stroke="#0B1210" stroke-width="4" stroke-linecap="round"/><circle cx="84" cy="207" r="7" fill="#F2F6F3" stroke="#0B1210" stroke-width="3"/><rect x="90" y="118" width="20" height="30" rx="8" fill="#F1C9A5"/><ellipse cx="100" cy="85" rx="34" ry="38" fill="#F1C9A5" stroke="#0B1210" stroke-width="3"/><path d="M64 80c-4-40 28-52 52-40 18 8 22 26 20 40-8-18-20-24-36-24-16 0-30 8-36 24z" fill="#0B1210"/></svg>';

window.nav=function(){
 var t=[['home','Главная','home'],['select','Тесты','tests'],['progress','Прогресс','prog']];
 if(user&&user.is_admin)t.push(['admin','Админ','shield']);
 var inTests=['modes','quiz','result','answers'].indexOf(view)>=0;
 $('nav').innerHTML=t.map(function(x){var on=view==x[0]||(x[0]=='select'&&inTests);
  return '<button class="'+(on?'on':'')+'" onclick="go(\''+x[0]+'\')">'+I(x[2])+'<span>'+x[1]+'</span></button>'}).join('');
 $('usr').innerHTML=user?'<button class="btn" id="pb" title="Профиль" onclick="pmenu(event)">'+I('user')+'</button><div id="pm" hidden><b>'+esc(user.name)+'</b><button class="btn" onclick="logout();go(\'home\')">Выйти</button></div>':'<button class="btn pr" onclick="go(\'auth\')">Войти '+I('arr').replace('class="i"','class="i" style="width:18px;height:18px"')+'</button>'};
window.pmenu=function(e){e.stopPropagation();var m=$('pm');m.hidden=!m.hidden};
document.addEventListener('click',function(e){var m=$('pm');if(m&&!m.hidden&&!m.contains(e.target))m.hidden=true});

window.vHome=function(){
 function tile(c,ic,t,s,to){return '<div class="tile'+c+'" onclick="go(\''+to+'\')">'+I(ic)+'<div><b>'+t+'</b><small>'+s+'</small></div><span class="go">'+I('arr')+'</span></div>'}
 $('app').innerHTML='<div class="home"><div class="hero"><h1>MedTest<span>Uni</span></h1><p>Проверь свои знания. Сделай шаг к медицинскому будущему.</p>'+
  '<button class="btn pr" onclick="go(\''+(user?'select':'auth')+'\')">Начать тестирование '+I('arr')+'</button>'+DOC+'</div>'+
  tile(' pr','clip','Актуальные тесты','По всем медицинским дисциплинам','select')+
  tile('','prog','Мгновенная статистика','Следи за своим результатом','progress')+
  tile('','cap','Готовься эффективно','Удобный формат и понятный интерфейс','select')+
  tile(' pr','trophy','Достигай большего','Высокие результаты начинаются здесь','progress')+
  tile('','heart','Для будущих врачей','Твой успех — в твоих руках','select')+'</div>'};

/* логотип и название */
document.title='MedTestUni — тесты модуля';
document.querySelector('.logo').innerHTML='<b>MTU</b><svg viewBox="0 0 28 16"><polyline points="0,9 7,9 10,2 14,15 17,9 28,9" fill="none"/></svg><span>MedTestUni</span>';

/* переключатель темы */
var h=document.documentElement,sv0=null;try{sv0=localStorage.getItem('mt_theme')}catch(e){}
if(sv0)h.dataset.theme=sv0;
var tb=document.createElement('button');tb.id='thm';tb.className='btn';tb.title='Сменить тему';
function cur(){return h.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}
function ic(){tb.innerHTML=I(cur()=='dark'?'sun':'moon')}
tb.onclick=function(){var n=cur()=='dark'?'light':'dark';h.dataset.theme=n;try{localStorage.setItem('mt_theme',n)}catch(e){}ic()};
ic();$('usr').parentNode.insertBefore(tb,$('usr'));
render();
})();
