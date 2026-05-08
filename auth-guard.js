/* CareerOS Auth Guard - include in every protected page */
(function(){
  var session=null;
  try{session=JSON.parse(localStorage.getItem('careeros_session')||'null');}catch(e){}
  if(!session||(!session.name&&!session.email)){
    sessionStorage.setItem('careeros_redirect',window.location.pathname.split('/').pop()||'index.html');
    window.location.replace('auth.html');
    document.write('<style>body{display:none!important}</style>');
    return;
  }
  document.addEventListener('DOMContentLoaded',function(){
    var navCta=document.querySelector('.nav-cta');
    if(!navCta)return;
    var displayName=session.name||session.email||'User';
    var initial=displayName.charAt(0).toUpperCase();
    var menu=document.createElement('div');
    menu.id='userMenu';
    menu.style.cssText='position:relative;display:inline-flex;align-items:center;gap:8px';
    var avatar=document.createElement('div');
    avatar.style.cssText='width:30px;height:30px;border-radius:50%;background:var(--green);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;color:#fff;cursor:pointer;flex-shrink:0';
    avatar.textContent=initial;
    avatar.title=displayName;
    var nameSpan=document.createElement('span');
    nameSpan.style.cssText='font-size:13px;font-weight:600;color:var(--text2);max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer';
    nameSpan.textContent=displayName;
    var drop=document.createElement('div');
    drop.style.cssText='display:none;position:absolute;top:40px;right:0;background:var(--card);border:1px solid var(--border2);border-radius:10px;padding:8px;min-width:180px;z-index:9999;box-shadow:0 8px 30px rgba(0,0,0,.5)';
    drop.innerHTML='<div style="padding:8px 10px 8px;border-bottom:1px solid var(--border);margin-bottom:6px"><div style="font-size:13px;font-weight:700;color:var(--text)">'+displayName+'</div></div><button onclick="careerOsLogout()" style="width:100%;background:rgba(248,81,73,.08);border:1px solid rgba(248,81,73,.2);color:var(--red);border-radius:6px;padding:8px 10px;font-family:var(--font);font-size:13px;font-weight:600;cursor:pointer;text-align:left">Sign Out</button>';
    var open=false;
    function toggle(){open=!open;drop.style.display=open?'block':'none';}
    avatar.onclick=toggle; nameSpan.onclick=toggle;
    document.addEventListener('click',function(e){if(!menu.contains(e.target)){open=false;drop.style.display='none';}});
    menu.appendChild(avatar); menu.appendChild(nameSpan); menu.appendChild(drop);
    navCta.parentNode.replaceChild(menu,navCta);
  });
  window.careerOsLogout=function(){localStorage.removeItem('careeros_session');window.location.replace('auth.html');};
})();
