/* МедТест: новая главная страница. Подключается одной строкой в index.html (см. инструкцию). */
(function(){
var css=`
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700;800&display=swap');
.h{font-family:Manrope,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:grid;gap:56px}
.h h1,.h h2,.h h3{font-family:inherit;letter-spacing:-.02em}
.h-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:32px;align-items:center;position:relative;padding:20px 0 0}
.h-hero::before{content:"";position:absolute;inset:-20px -16px auto auto;width:62%;height:100%;z-index:-1;
 background-image:radial-gradient(var(--ac) 1.4px,transparent 1.6px);background-size:18px 18px;opacity:.28;
 -webkit-mask-image:radial-gradient(ellipse at 80% 40%,#000 20%,transparent 70%);mask-image:radial-gradient(ellipse at 80% 40%,#000 20%,transparent 70%)}
.h-hero h1{font-size:clamp(34px,6vw,58px);line-height:1.05;font-weight:800;margin:0 0 16px}
.h-hero p{font-size:18px;color:var(--mu);max-width:30em;margin:0 0 24px}
.h-cta{display:flex;gap:10px;flex-wrap:wrap}
.h-cta .btn{padding:13px 22px;border-radius:99px;font-weight:700}
.h-ecg{display:block;width:100%;max-width:340px;height:44px;margin-top:28px;color:var(--ac)}
.h-ecg path{stroke-dasharray:420;stroke-dashoffset:420;animation:h-draw 2.2s .3s ease-out forwards}
@keyframes h-draw{to{stroke-dashoffset:0}}
.h-demo{background:var(--card);border:1px solid var(--bd);border-radius:22px;padding:22px;box-shadow:0 18px 50px -24px rgba(14,140,127,.55)}
.h-demo .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:14px;color:var(--mu)}
.h-demo .case{margin:0 0 12px;font-size:15px}
.h-demo h3{font-size:18px;line-height:1.35;margin:0 0 14px}
.h-o{display:block;width:100%;text-align:left;font:inherit;color:var(--tx);background:var(--bg);border:1.5px solid var(--bd);border-radius:12px;padding:12px 14px;margin-bottom:8px;cursor:pointer;transition:border-color .15s,background .15s}
.h-o:hover{border-color:var(--ac)}
.h-o.ok{border-color:var(--ok);background:var(--okb);color:var(--ok);font-weight:700}
.h-o.er{border-color:var(--er);background:var(--erb);color:var(--er)}
.h-o:disabled{cursor:default}
.h-ex{display:none;font-size:14px;color:var(--mu);margin:6px 0 0;padding-top:10px;border-top:1px solid var(--bd)}
.h-demo.done .h-ex{display:block}
.h-facts{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--bd);border-radius:16px;background:var(--card);overflow:hidden}
.h-facts div{padding:16px 18px;border-left:1px solid var(--bd);font-size:15px}
.h-facts div:first-child{border-left:0}
.h-facts b{display:block;font-size:17px;margin-bottom:2px}
.h-facts span{color:var(--mu);font-size:14px}
.h-sec h2{font-size:clamp(26px,4vw,36px);line-height:1.1;font-weight:800;margin:0 0 8px}
.h-sec>p{color:var(--mu);margin:0 0 22px;max-width:36em}
.h-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:0;counter-reset:s;position:relative}
.h-steps li{list-style:none;position:relative;padding:0 18px 0 0}
.h-steps li::before{counter-increment:s;content:counter(s);display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ac);color:#fff;font-weight:800;margin-bottom:12px;position:relative;z-index:1}
.h-steps li::after{content:"";position:absolute;top:17px;left:34px;right:0;height:2px;background:var(--bd)}
.h-steps li:last-child::after{display:none}
.h-steps b{display:block;margin-bottom:4px}
.h-steps span{color:var(--mu);font-size:15px}
.h-modes{background:var(--card);border:1px solid var(--bd);border-radius:20px;overflow:hidden}
.h-m{display:grid;grid-template-columns:52px 1fr auto;gap:14px;align-items:center;padding:18px 20px;border-top:1px solid var(--bd)}
.h-m:first-child{border-top:0}
.h-m i{font-style:normal;font-size:26px;width:52px;height:52px;display:grid;place-items:center;border-radius:14px;background:var(--ac2)}
.h-m b{display:block;font-size:17px}
.h-m span{color:var(--mu);font-size:15px}
.h-m em{font-style:normal;font-size:13px;font-weight:700;padding:4px 12px;border-radius:99px;background:var(--bd);color:var(--mu);white-space:nowrap}
.h-m.ctl em{background:var(--wab);color:var(--wa)}
.h-prog{display:grid;grid-template-columns:.9fr 1.1fr;gap:32px;align-items:center}
.h-pc{background:var(--card);border:1px solid var(--bd);border-radius:20px;padding:20px}
.h-pc .hd{display:flex;justify-content:space-between;color:var(--mu);font-size:14px;margin-bottom:14px}
.h-pr{margin-bottom:14px}
.h-pr .l{display:flex;justify-content:space-between;gap:10px;font-size:15px;margin-bottom:6px}
.h-pr .t{height:9px;border-radius:5px;background:var(--bd);overflow:hidden}
.h-pr .t i{display:block;height:100%;border-radius:5px}
.h-pc small{color:var(--mu)}
.h-bullets{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.h-bullets li{display:flex;gap:10px;align-items:flex-start}
.h-bullets li::before{content:"✓";flex:none;width:22px;height:22px;border-radius:50%;background:var(--ac2);color:var(--ac);font-weight:800;font-size:13px;display:grid;place-items:center;margin-top:2px}
.h-end{border-radius:26px;padding:44px 28px;text-align:center;color:#fff;background:radial-gradient(circle at 85% 20%,rgba(255,255,255,.16),transparent 45%),linear-gradient(135deg,#0a5a54,#0e8c7f)}
.h-end h2{font-size:clamp(26px,4.5vw,40px);line-height:1.1;font-weight:800;margin:0 0 10px;color:#fff}
.h-end p{margin:0 auto 22px;max-width:30em;opacity:.9}
.h-end .btn{background:#fff;color:#0a5a54;border-color:#fff;border-radius:99px;padding:13px 26px;font-weight:800}
.h-foot{text-align:center;color:var(--mu);font-size:14px;padding-bottom:8px}
@media(max-width:820px){
 .h{gap:44px}
 .h-hero,.h-prog{grid-template-columns:1fr}
 .h-hero::before{width:100%}
 .h-facts{grid-template-columns:1fr 1fr}
 .h-facts div:nth-child(3){border-left:0}
 .h-facts div:nth-child(n+3){border-top:1px solid var(--bd)}
 .h-steps{grid-template-columns:1fr 1fr;row-gap:24px}
 .h-steps li:nth-child(2)::after{display:none}
 .h-m{grid-template-columns:44px 1fr}
 .h-m i{width:44px;height:44px;font-size:22px}
 .h-m em{grid-column:2;justify-self:start}
}
@media(prefers-reduced-motion:reduce){.h-ecg path{animation:none;stroke-dashoffset:0}.h-o{transition:none}}
`;
var st=document.createElement('style');st.id='home-css';st.textContent=css;document.head.appendChild(st);

var OPTS=['Колликвационный некроз','Казеозный некроз','Очаг коагуляционного некроза','Сухая гангрена'],RIGHT=2;

window.hAns=function(i){
  var d=document.getElementById('h-demo');if(!d||d.classList.contains('done'))return;
  d.classList.add('done');
  d.querySelectorAll('.h-o').forEach(function(b,k){b.disabled=true;if(k==RIGHT)b.classList.add('ok');else if(k==i)b.classList.add('er')});
  document.getElementById('h-res').textContent=i==RIGHT?'Верно':'Неверно, правильный ответ выделен зелёным';
};
window.hAgain=function(){
  var d=document.getElementById('h-demo');if(!d)return;
  d.classList.remove('done');
  d.querySelectorAll('.h-o').forEach(function(b){b.disabled=false;b.className='h-o'});
};
window.hHow=function(){var e=document.getElementById('h-how');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})};

vHome=function(){
  var go1=user?"go('select')":"go('auth')",lab=user?'Перейти к тестам':'Начать тестирование';
  var bar=function(n,p,c){return '<div class="h-pr"><div class="l"><span>'+n+'</span><b>'+p+'%</b></div><div class="t"><i style="width:'+p+'%;background:'+c+'"></i></div></div>'};
  $('app').innerHTML=`<div class="h">
<section class="h-hero">
 <div>
  <h1>Готовься к модулю по темам, а не вслепую</h1>
  <p>Решай тесты и ситуационные задачи, смотри, сколько времени уходит, и разбирай каждую ошибку. После теста сайт подскажет, какие темы повторить.</p>
  <div class="h-cta"><button class="btn pr" onclick="${go1}">${lab}</button><button class="btn" onclick="hHow()">Как это работает</button></div>
  <svg class="h-ecg" viewBox="0 0 340 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M0 24h96l10-16 12 34 12-30 8 12h34l8-10 10 18 8-8h136"/></svg>
 </div>
 <div class="h-demo" id="h-demo">
  <div class="top"><span>Попробуй прямо здесь</span><span id="h-res"></span></div>
  <div class="case case">Мужчина 58 лет, боль за грудиной 3 часа, диагностирован инфаркт миокарда.</div>
  <h3>Какие изменения ожидаются в зоне поражения через сутки?</h3>
  ${OPTS.map(function(o,i){return '<button class="h-o" onclick="hAns('+i+')">'+'ABCD'[i]+'. '+o+'</button>'}).join('')}
  <div class="h-ex">В сердце при инфаркте развивается ишемический, то есть коагуляционный некроз. <button class="btn" style="padding:4px 12px;margin-left:6px" onclick="hAgain()">Ещё раз</button></div>
 </div>
</section>

<section class="h-facts">
 <div><b>3 режима</b><span>тесты, ситуации, контроль</span></div>
 <div><b>25 минут</b><span>на контрольный режим</span></div>
 <div><b>Рус и Узб</b><span>выбираешь язык вопросов</span></div>
 <div><b>Разбор ошибок</b><span>с правильным ответом</span></div>
</section>

<section class="h-sec" id="h-how">
 <h2>Как проходит подготовка</h2>
 <p>Весь путь занимает несколько нажатий, дальше только решение.</p>
 <ol class="h-steps" style="margin:0;padding:0">
  <li><b>Выбери тему</b><span>Факультет, курс, язык, предмет и тема.</span></li>
  <li><b>Реши тест</b><span>Отмечай флажком вопросы, в которых сомневаешься.</span></li>
  <li><b>Разбери ошибки</b><span>Увидишь свой ответ и правильный.</span></li>
  <li><b>Повтори слабое</b><span>Прогресс покажет темы, где ошибок больше всего.</span></li>
 </ol>
</section>

<section class="h-sec">
 <h2>Три режима под любую задачу</h2>
 <p>Начни спокойно, а перед модулем проверь себя на время.</p>
 <div class="h-modes">
  <div class="h-m"><i>📝</i><div><b>Тестовые вопросы</b><span>Один правильный ответ, время решения показывается.</span></div><em>без лимита</em></div>
  <div class="h-m"><i>🧑‍⚕️</i><div><b>Ситуационные вопросы</b><span>Клинические задачи с описанием случая.</span></div><em>без лимита</em></div>
  <div class="h-m ctl"><i>⏱</i><div><b>Контролирующий режим</b><span>Тесты и ситуации вперемешку, как на настоящем контроле.</span></div><em>25 минут</em></div>
 </div>
</section>

<section class="h-sec h-prog">
 <div>
  <h2>Видно, что уже усвоено</h2>
  <p>После каждой попытки сайт обновляет статистику по темам.</p>
  <ul class="h-bullets">
   <li>Решённые темы и последний результат по каждой</li>
   <li>Темы с наибольшей долей ошибок собраны вместе</li>
   <li>Отдельно темы, которые решены на отлично</li>
  </ul>
 </div>
 <div class="h-pc">
  <div class="hd"><b style="color:var(--tx)">Мой прогресс</b><span>пример</span></div>
  ${bar('Некроз',92,'var(--ok)')}${bar('Воспаление',71,'var(--wa)')}${bar('Нарушения кровообращения',48,'var(--er)')}
  <small>Так будет выглядеть список ваших тем.</small>
 </div>
</section>

<section class="h-end">
 <h2>Начни с одной темы сегодня</h2>
 <p>Регистрация занимает минуту: только логин и пароль, почта не нужна.</p>
 <button class="btn" onclick="${go1}">${lab}</button>
</section>
<div class="h-foot">🩺 МедТест · тесты модуля для студентов-медиков</div>
</div>`;
};
/* ===== Мобильное меню: кнопка-бургер и боковая панель ===== */
var s2=document.createElement('style');s2.id='menu-css';s2.textContent=`
.mb{display:none;width:44px;height:44px;border:1px solid var(--bd);background:var(--card);border-radius:12px;cursor:pointer;padding:0;place-items:center;flex-direction:column;justify-content:center;gap:5px}
.mb i{display:block;width:20px;height:2px;border-radius:2px;background:var(--tx)}
#h-bd{position:fixed;inset:0;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .25s;z-index:49}
#h-dr{position:fixed;top:0;right:0;bottom:0;width:min(84vw,320px);background:var(--card);border-left:1px solid var(--bd);z-index:50;transform:translateX(100%);transition:transform .25s ease;display:flex;flex-direction:column;padding:calc(14px + env(safe-area-inset-top,0px)) 16px calc(16px + env(safe-area-inset-bottom,0px));box-shadow:-18px 0 40px -20px rgba(0,0,0,.5)}
body.dr-open #h-bd{opacity:1;pointer-events:auto}
body.dr-open #h-dr{transform:none}
body.dr-open{overflow:hidden}
#h-dr .dh{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
#h-dr .dh b{font-size:18px;color:var(--ac)}
#h-dr .dx{width:40px;height:40px;border:1px solid var(--bd);background:var(--bg);color:var(--tx);border-radius:10px;font-size:18px;cursor:pointer}
#h-dr .du{background:var(--ac2);border-radius:12px;padding:12px 14px;margin-bottom:12px}
#h-dr .du span{display:block;font-size:13px;color:var(--mu)}
#h-dr .di{display:flex;align-items:center;gap:12px;width:100%;font:inherit;font-size:17px;text-align:left;color:var(--tx);background:transparent;border:1.5px solid transparent;border-radius:12px;padding:14px;cursor:pointer;margin-bottom:4px}
#h-dr .di.on{background:var(--ac2);border-color:var(--ac);color:var(--ac);font-weight:700}
#h-dr .di span{width:26px;text-align:center}
#h-dr .df{margin-top:auto}
#h-dr .df .btn{width:100%;padding:13px;font-size:16px}
@media(max-width:760px){
 header nav,header #usr{display:none}
 .mb{display:flex}
}
@media(prefers-reduced-motion:reduce){#h-bd,#h-dr{transition:none}}
`;document.head.appendChild(s2);

var hd=document.querySelector('header');
var mb=document.createElement('button');mb.className='mb';mb.setAttribute('aria-label','Открыть меню');mb.innerHTML='<i></i><i></i><i></i>';
hd.appendChild(mb);
var bd=document.createElement('div');bd.id='h-bd';
var dr=document.createElement('aside');dr.id='h-dr';dr.setAttribute('aria-label','Меню');
dr.innerHTML='<div class="dh"><b>🩺 МедТест</b><button class="dx" aria-label="Закрыть меню">✕</button></div><div id="h-drb" style="display:flex;flex-direction:column;flex:1"></div>';
document.body.appendChild(bd);document.body.appendChild(dr);

window.hMenu=function(on){document.body.classList.toggle('dr-open',on);mb.setAttribute('aria-expanded',on?'true':'false')};
window.hGo=function(v){hMenu(false);go(v)};
window.hOut=function(){hMenu(false);logout();go('home')};
mb.onclick=function(){hMenu(true)};
bd.onclick=function(){hMenu(false)};
dr.querySelector('.dx').onclick=function(){hMenu(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')hMenu(false)});
window.addEventListener('resize',function(){if(window.innerWidth>760)hMenu(false)});

function hDr(){
  var t=[['home','🏠','Главная'],['select','📝','Тесты'],['progress','📊','Мой прогресс']];
  if(user&&user.is_admin)t.push(['admin','⚙️','Админ']);
  document.getElementById('h-drb').innerHTML=
    (user?'<div class="du"><span>Вы вошли как</span><b>'+esc(user.name)+'</b></div>':'')+
    t.map(function(x){return '<button class="di'+(view==x[0]?' on':'')+'" onclick="hGo(\''+x[0]+'\')"><span>'+x[1]+'</span>'+x[2]+'</button>'}).join('')+
    '<div class="df">'+(user?'<button class="btn" onclick="hOut()">Выйти</button>':'<button class="btn pr" onclick="hGo(\'auth\')">Войти</button>')+'</div>';
}
var _nav=nav;nav=function(){_nav();hDr()};
nav();

if(typeof view!=='undefined'&&view==='home')render();
})();

/* Matching Bento styling for the optional extended home-page module. */
(function(){
 var s=document.createElement('style');s.id='mtu-bento-home';s.textContent=`
 .h{max-width:1180px;margin:0 auto;gap:26px}
 .h-hero{grid-template-columns:1.05fr .95fr;gap:28px;align-items:stretch;padding:30px;background:var(--card);border:1px solid var(--bd);border-radius:28px;box-shadow:var(--shadow)}
 .h-hero h1{font-size:clamp(38px,5.6vw,64px);letter-spacing:-.055em;line-height:1.04}
 .h-hero>div:first-child>p{font-size:17px;line-height:1.65;color:var(--mu)}
 .h-demo{border:1px solid var(--bd);border-radius:22px;background:var(--bg);box-shadow:none;padding:20px}
 .h-o{border:1px solid var(--bd);border-radius:13px;background:var(--card);padding:12px 14px;margin-top:8px}
 .h-o:hover:not(:disabled){border-color:var(--ac);background:var(--ac2)}
 .h-facts{border:0;background:transparent;gap:10px;overflow:visible}
 .h-facts div{border:1px solid var(--bd);border-radius:17px;background:var(--card);padding:18px}
 .h-sec{padding:26px;background:var(--card);border:1px solid var(--bd);border-radius:22px;box-shadow:var(--shadow)}
 .h-sec h2{font-family:var(--sans);letter-spacing:-.04em}
 .h-steps{gap:12px}.h-steps li{border:1px solid var(--bd);border-radius:16px;padding:17px;background:var(--bg)}.h-steps li:after{display:none}
 .h-modes{border:0;background:transparent;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;overflow:visible}
 .h-m{display:flex;flex-direction:column;align-items:flex-start;gap:10px;border:1px solid var(--bd);border-radius:17px;background:var(--bg);padding:18px}
 .h-m:first-child{border-top:1px solid var(--bd)}.h-m i{background:var(--ac2)}.h-m em{white-space:normal}
 .h-pc{border:1px solid var(--bd);border-radius:18px;box-shadow:none}.h-end{background:var(--ac);border-radius:24px}.h-end .btn{border-radius:13px}
 @media(max-width:820px){.h-hero{grid-template-columns:1fr;padding:22px}.h-facts{grid-template-columns:1fr 1fr}.h-modes{grid-template-columns:1fr}.h-steps{grid-template-columns:1fr 1fr}.h-sec{padding:21px}}
 @media(max-width:560px){.h{gap:16px}.h-hero{border-radius:22px}.h-facts{grid-template-columns:1fr 1fr}.h-facts div{padding:14px}.h-steps{grid-template-columns:1fr}}
 `;document.head.appendChild(s);
})();
