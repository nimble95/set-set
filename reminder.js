// Напоминания о копии. Чтобы убрать: удали в index.html строку <script src="reminder.js"></script>
(function(){
  var EVERY=45*60*1000, KEY="setset.remind";
  var box=document.createElement("div"), timer;
  box.setAttribute("role","status");
  box.style.cssText="position:fixed;left:12px;right:12px;top:calc(10px + env(safe-area-inset-top,0px));max-width:536px;margin:0 auto;z-index:20;background:#e8b13c;color:#1a1200;border-radius:6px;padding:12px 14px;font-weight:600;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.35);display:none";
  document.body.appendChild(box);
  function show(text,sec){
    box.textContent=text;box.style.display="block";
    clearTimeout(timer);timer=setTimeout(function(){box.style.display="none"},sec*1000);
  }
  var last=0;
  function remember(){last=Date.now();try{localStorage.setItem(KEY,last)}catch(e){}}
  try{last=+localStorage.getItem(KEY)||0}catch(e){}
  if(!last)remember();
  function check(){
    if(document.hidden||Date.now()-last<EVERY)return;
    show("Не забудь скачать копию своих тренировок!!",6);remember();
  }
  show("Не забудь загрузить данные! Кнопка внизу страницы",5);
  setInterval(check,30000);
  document.addEventListener("visibilitychange",check);
})();
