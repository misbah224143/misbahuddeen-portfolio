(function(){
var r=document.documentElement,K='theme';
try{var t=localStorage.getItem(K);if(t)r.dataset.theme=t}catch(e){}
document.getElementById('theme').onclick=function(){var n=r.dataset.theme==='light'?'dark':'light';r.dataset.theme=n;try{localStorage.setItem(K,n)}catch(e){}};
var nav=document.getElementById('nav'),m=document.getElementById('menu');
m.onclick=function(){var o=nav.classList.toggle('open');m.setAttribute('aria-expanded',o)};
nav.addEventListener('click',function(e){if(e.target.classList.contains('l'))nav.classList.remove('open')});
document.getElementById('y').textContent=new Date().getFullYear();

// hero: API response typed out once
var j='{\n  "name": "Misbahuddeen",\n  "role": "Software Developer",\n  "experienceYears": 4.3,\n  "stack": [\n    "C#", "ASP.NET Core", "MVC",\n    "Web API", "SQL Server"\n  ],\n  "database": ["SQL Server", "PostgreSQL"],\n  "currently": "SLN Softwares, New Delhi",\n  "openToWork": true\n}';
var out=document.getElementById('out'),i=0;
function hl(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/("[^"]*")(\s*:)/g,'<span class="k">$1</span>$2').replace(/: ("[^"]*")/g,': <span class="s">$1</span>').replace(/(\[|, )("[^"]*")/g,'$1<span class="s">$2</span>').replace(/^(\s+)("[^"]*")(,?)$/gm,'$1<span class="s">$2</span>$3')}
function tick(){i+=2;out.innerHTML=hl(j.slice(0,i))+'<span class="caret"></span>';if(i<j.length)setTimeout(tick,18)}
if(matchMedia('(prefers-reduced-motion:reduce)').matches){out.innerHTML=hl(j)}else{tick()}

// hero: typewriter line
var W=['ASP.NET Core Web APIs','SQL Server databases','enterprise web applications','dashboards and reports','clean, maintainable C#'],tw=document.getElementById('tw'),wi=0,ci=0,del=false;
if(matchMedia('(prefers-reduced-motion:reduce)').matches){tw.textContent=W[0]}else{(function loop(){var w=W[wi];ci+=del?-1:1;tw.textContent=w.slice(0,ci);var d=del?35:75;if(!del&&ci===w.length){del=true;d=1500}else if(del&&ci===0){del=false;wi=(wi+1)%W.length;d=350}setTimeout(loop,d)})()}

// contact: opens the visitor's email app (no server needed)
var f=document.getElementById('f'),st=document.getElementById('status');
f.onsubmit=function(e){e.preventDefault();var d=new FormData(f),n=d.get('name').trim(),em=d.get('email').trim(),msg=d.get('message').trim();
if(!n||!msg||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){st.textContent='Enter your name, a valid email address and a message.';return}
var s=d.get('subject').trim()||'Portfolio enquiry';
location.href='mailto:misbah224143@gmail.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(msg+'\n\nFrom: '+n+' ('+em+')');
st.textContent='Your email app is opening. Send the draft to finish.'};
})();
