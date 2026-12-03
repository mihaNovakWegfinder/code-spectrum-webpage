'use strict';
const palette=['#80d7e9','#ff7da7','#ffd173','#667fa8'];
const svg=document.querySelector('#workstation');
let art='';
function rect(x,y,w,h,c,cls=''){art+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" class="${cls}"/>`;}
// Deliberately drawn on an eight-pixel grid: a little workshop, not a stock illustration.
rect(32,344,416,16,'#111f31');rect(56,360,368,8,'#0e1929');
for(let x=56;x<432;x+=24)rect(x,344,8,8,'#203349');
// Back wall window and night skyline.
rect(208,40,208,160,'#152437');rect(216,48,192,144,'#091625');
for(let i=0;i<10;i++){let x=224+i*16,h=24+(i*29%64);rect(x,184-h,16,h,'#14283d');rect(x+4,188-h,4,4,palette[i%4]);}
rect(304,48,8,144,'#233a4d');rect(216,112,192,8,'#233a4d');rect(368,64,16,16,'#ffd173');rect(360,72,8,8,'#ffd173');
// Server stack.
rect(352,208,64,128,'#1b2e43');rect(360,216,48,112,'#0b1725');
for(let i=0;i<4;i++){rect(364,224+i*24,40,16,'#263b50');rect(368,228+i*24,8,4,palette[i%4],'blink');rect(384,228+i*24,16,4,'#102232');}
// Desk and two monitors.
rect(64,256,272,16,'#a47b69');rect(72,272,256,8,'#463c40');rect(80,280,16,64,'#3a3541');rect(304,280,16,64,'#3a3541');
rect(80,152,112,88,'#31475d');rect(88,160,96,72,'#0b1c2b');rect(128,240,16,16,'#3c5368');rect(112,252,48,4,'#526579');
rect(200,168,112,72,'#31475d');rect(208,176,96,56,'#0b1c2b');rect(248,240,16,16,'#3c5368');rect(232,252,48,4,'#526579');
for(let i=0;i<7;i++){rect(96+(i%3)*8,172+i*8,24+(i*17%40),3,palette[i%4]);}for(let i=0;i<5;i++){rect(216,188+i*8,16+(i*19%56),3,palette[(i+2)%4]);}
rect(272,220,8,4,'#80d7e9','blink');rect(120,264,80,8,'#597083');for(let i=0;i<8;i++)rect(124+i*8,264,4,3,'#a2b9c3');rect(216,264,16,8,'#597083');
// Coffee, houseplant and hanging shelf.
rect(72,232,24,24,'#ff7da7');
rect(96,236,8,16,'#ff7da7');
rect(96,240,4,8,'#080f1c');
rect(76,208,4,16,'#78869a','float');
rect(32,136,40,8,'#355267');rect(40,112,24,24,'#b99175');rect(48,80,8,32,'#62a6a0');rect(32,88,16,8,'#518c91');rect(56,72,16,8,'#74b9ac');rect(64,80,8,16,'#74b9ac');
// Developer chair and headphones.
rect(192,280,64,48,'#283c55');rect(184,288,8,32,'#3c516a');rect(256,288,8,32,'#3c516a');rect(200,328,48,8,'#354b65');rect(220,336,8,24,'#627488');rect(200,360,48,8,'#627488');rect(192,368,8,8,'#263b50');rect(248,368,8,8,'#263b50');
rect(96,72,72,8,'#5d6e83');rect(104,48,16,24,'#ff7da7');rect(128,40,16,32,'#80d7e9');rect(152,56,8,16,'#ffd173');
svg.innerHTML=art;
const techs = [
  [
    "Python",
    "Py",
    "Message processing",
    "Python handles incoming emails, extracts case details and runs routing rules.",
    "https://www.python.org/"
  ],
  [
    "Ollama",
    "Ol",
    "Self-hosted AI inference",
    "Ollama runs the language models on infrastructure the project manages.",
    "https://ollama.com/"
  ],
  [
    "LangChain",
    "Lc",
    "Model integration",
    "LangChain connects the extraction workflow to the self-hosted models.",
    "https://python.langchain.com/"
  ],
  [
    "Pydantic",
    "Pd",
    "Data validation",
    "Pydantic checks that case data matches the expected fields and types.",
    "https://docs.pydantic.dev/"
  ],
  [
    "PostgreSQL",
    "Pg",
    "Case storage",
    "PostgreSQL stores job records and the rules used to classify cases.",
    "https://www.postgresql.org/"
  ],
  [
    "SQLAlchemy",
    "Sq",
    "Database access",
    "SQLAlchemy lets Python read and update case records in PostgreSQL.",
    "https://www.sqlalchemy.org/"
  ],
  [
    "Celery",
    "Ce",
    "Background jobs",
    "Celery runs processing tasks in background workers.",
    "https://docs.celeryq.dev/"
  ],
  [
    "Docker",
    "Dk",
    "Service packaging",
    "Docker packages the application and its dependencies for deployment.",
    "https://www.docker.com/"
  ],
  [
    "Kubernetes",
    "K8",
    "Service deployment",
    "Kubernetes manages the deployed application and its workers.",
    "https://kubernetes.io/"
  ],
  [
    "Grafana",
    "Gf",
    "Case investigation",
    "Grafana helps trace processed cases back to source emails and attachments.",
    "https://grafana.com/"
  ]
];
const german = document.documentElement.lang === 'de';
const germanTools = {
  Python: ['Nachrichtenverarbeitung', 'Python verarbeitet E-Mails, erfasst Falldaten und wendet die Regeln für die Auftragsverteilung an.'],
  Ollama: ['Selbst gehostete KI', 'Mit Ollama laufen die Sprachmodelle auf der vom Projektteam verwalteten Infrastruktur.'],
  LangChain: ['Sprachmodelle einbinden', 'LangChain bindet die selbst gehosteten Modelle in die Verarbeitung eingehender Nachrichten ein.'],
  Pydantic: ['Daten prüfen', 'Pydantic prüft, ob die Falldaten die erwarteten Felder und Datentypen enthalten.'],
  PostgreSQL: ['Aufträge speichern', 'PostgreSQL speichert Aufträge und Regeln zur Einordnung der Fälle.'],
  SQLAlchemy: ['Datenbankzugriff', 'Mit SQLAlchemy liest und aktualisiert Python die Falldaten in PostgreSQL.'],
  Celery: ['Hintergrundaufgaben', 'Celery verteilt Aufgaben auf Prozesse, die Nachrichten im Hintergrund verarbeiten.'],
  Docker: ['Dienste paketieren', 'Docker bündelt die Anwendung mit ihren Abhängigkeiten in Containern.'],
  Kubernetes: ['Dienste betreiben', 'Kubernetes verwaltet die Anwendung und die Prozesse für die Auftragsverarbeitung.'],
  Grafana: ['Fälle nachvollziehen', 'Mit Grafana lassen sich verarbeitete Fälle bis zur ursprünglichen E-Mail und ihren Anhängen zurückverfolgen.']
};
const tiles=document.querySelector('.tiles');techs.forEach((t,i)=>{const b=document.createElement('button');b.className='tile';b.setAttribute('aria-pressed',String(i===0));b.innerHTML=`<b aria-hidden="true">${t[1]}</b>${t[0]}`;b.onclick=()=>{tiles.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');document.querySelector('#tech-name').textContent=t[0];const [title, description] = german ? germanTools[t[0]] : t.slice(2, 4);document.querySelector('#tech-title').textContent=title;document.querySelector('#tech-description').textContent=description;const a=document.querySelector('#tech-link');a.href=t[4];a.textContent=german ? `Mehr zu ${t[0]}` : `Explore ${t[0]}`;};tiles.append(b);});
const yearLabel = document.querySelector('#year');
const firstYear = Number(yearLabel.textContent);
const currentYear = new Date().getFullYear();
if (currentYear > firstYear) yearLabel.textContent = `${firstYear}–${currentYear}`;
document.querySelector('#copy-email').onclick=async()=>{try{await navigator.clipboard.writeText('miha.novak@code-spectrum.at');document.querySelector('#copy-status').textContent=german ? 'E-Mail-Adresse kopiert.' : 'Email copied.';}catch{document.querySelector('#copy-status').textContent=german ? 'Bitte die E-Mail-Adresse oben markieren und kopieren.' : 'Please select the email address above to copy it.';}};
const media=matchMedia('(prefers-reduced-motion: reduce)');let paused=media.matches;const motion=document.querySelector('#motion');function updateMotion(){document.body.classList.toggle('motion-off',paused);motion.textContent=german ? (paused ? 'Animation aktivieren' : 'Animation pausieren') : (paused ? 'Enable motion' : 'Pause motion');motion.setAttribute('aria-pressed',String(paused));}updateMotion();motion.onclick=()=>{paused=!paused;updateMotion();};media.addEventListener('change',e=>{paused=e.matches;updateMotion();});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.section').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
const canvas=document.querySelector('#grid'),ctx=canvas.getContext('2d');const cell=14;let w,h,cols,rows,energy,mx=-1000,my=-1000,last=0,active=false;
function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);cols=Math.ceil(w/cell);rows=Math.ceil(h/cell);energy=new Float32Array(cols*rows);}addEventListener('resize',resize);resize();
function point(e){mx=e.clientX;my=e.clientY;active=true;}addEventListener('pointermove',point,{passive:true});addEventListener('pointerdown',point,{passive:true});addEventListener('pointerout',e=>{if(!e.relatedTarget)active=false;});addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')active=false;});addEventListener('pointercancel',()=>active=false);addEventListener('blur',()=>active=false);
const rgb=palette.map(s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)));let painted=false;
function draw(t){requestAnimationFrame(draw);if(document.hidden)return;if(paused&&painted)return;if(t-last<32)return;const delta=Math.min(100,t-last||32);last=t;ctx.clearRect(0,0,w,h);for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const i=y*cols+x,hash=((x*73856093)^(y*19349663))>>>0;let a=.025;if(!paused){const target=active?Math.max(0,1-Math.hypot(x*cell-mx,y*cell-my)/100):0;energy[i]=Math.max(energy[i]*Math.exp(-delta/380),target);a+=energy[i]*.48+Math.max(0,Math.sin(x*.29+y*.21-t*.00035)-.92)*.26;}const c=rgb[hash%4];ctx.fillStyle=`rgba(${c},${a})`;ctx.fillRect(x*cell+1,y*cell+1,cell-3,cell-3);}painted=true;}requestAnimationFrame(draw);addEventListener('resize',()=>painted=false);motion.addEventListener('click',()=>painted=false);media.addEventListener('change',()=>painted=false);
