function toggleMobileMenu(){
  const m=document.getElementById('mobileMenu');
  const h=document.getElementById('navHamburger');
  if(!m||!h)return;
  m.classList.toggle('open');h.classList.toggle('open');
  document.body.style.overflow=m.classList.contains('open')?'hidden':'';
}
function closeMobileMenu(){
  const m=document.getElementById('mobileMenu'),h=document.getElementById('navHamburger');
  if(m)m.classList.remove('open');if(h)h.classList.remove('open');
  document.body.style.overflow='';
}
document.addEventListener('click',e=>{
  const menu=document.getElementById('mobileMenu'),ham=document.getElementById('navHamburger');
  if(menu&&menu.classList.contains('open')&&!menu.contains(e.target)&&ham&&!ham.contains(e.target))closeMobileMenu();
});
