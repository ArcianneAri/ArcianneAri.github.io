var subjects=[
{n:"Computer Programming",d:"Writing code and solving problems step by step."},
{n:"Web Development",d:"Building pages with HTML, CSS, and JavaScript."},
{n:"Computer Hardware",d:"Parts, assembly, and troubleshooting."},
{n:"Number systems",d:"Binary, decimal, and hexadecimal number systems."},
{n:"Formula for Number Systems",d:"Formulas for converting between number systems."},
{n:"Teaching Methods",d:"Planning lessons and teaching technology."}
];
var sample=[
{id:1,t:"What is a variable?",s:"Computer Programming",b:"A variable is a named place that stores a value."},

{id:2,t:"What is HTML?",s:"Web Development",b:"HTML is the structure of a web page, made of tags like headings and paragraphs."},
{id:2,t:"What is CSS?",s:"Web Development",b:"CSS styles the HTML, controlling colors, fonts, and layout."},
{id:2,t:"What is JavaScript?",s:"Web Development",b:"JavaScript makes web pages interactive, responding to user actions."},

{id:3,t:"What is a MOTHERBOARD?",s:"Computer Hardware",b:"The motherboard is the main circuit board that connects all components of the computer."},
{id:3,t:"What is a CPU?",s:"Computer Hardware",b:"The CPU (Central Processing Unit) is the brain of the computer, executing instructions."},
{id:3,t:"What is a PSU?",s:"Computer Hardware",b:"The PSU (Power Supply Unit) converts electricity from the wall into power for the computer components."},
{id:3,t:"What is RAM?",s:"Computer Hardware",b:"RAM (Random Access Memory) is volatile memory that stores data temporarily while the computer is on."},
{id:3,t:"What is ROM?",s:"Computer Hardware",b:"ROM (Read-Only Memory) is non-volatile memory that stores permanent data and instructions."},
{id:3,t:"What is HDD?",s:"Computer Hardware",b:"HDD (Hard Disk Drive) is a storage device that uses spinning disks to store data magnetically."},
{id:3,t:"What is SSD?",s:"Computer Hardware",b:"SSD (Solid State Drive) is a storage device that uses flash memory to store data, offering faster access than HDDs."},
{id:3,t:"What is a GPU?",s:"Computer Hardware",b:"GPU (Graphics Processing Unit) is a specialized processor designed to accelerate graphics rendering."},


{id:4,t:"Binary Number System",s:"Number systems",b:"Uses only 0 and 1 to represent numbers."},
{id:4,t:"Octal Number System",s:"Number systems",b:"Uses digits 0-7 to represent numbers."},
{id:4,t:"Hexadecimal Number System",s:"Number systems",b:"Uses digits 0-9 and letters A-F to represent numbers."},
{id:4,t:"Decimal Number System",s:"Number systems",b:"Uses digits 0-9 to represent numbers."},


{id:5,t:"Binary to Binary",s:"Formula for Number Systems",b:"No conversion is needed. Copy the binary number exactly. Formula: (binary)₂ = (binary)₂. Example: 10110₂ = 10110₂.",img:"picture/01-binary-to-binary.png"},
{id:5,t:"Binary to Decimal",s:"Formula for Number Systems",b:"Multiply each binary digit by 2 raised to its position, starting at 0 from the right. Formula: (digit × 2^position). Example: 1011₂ = (1×2³)+(0×2²)+(1×2¹)+(1×2⁰) = 11₁₀.",img:"picture/02-binary-to-decimal.png"},
{id:5,t:"Binary to Octal",s:"Formula for Number Systems",b:"Group the binary digits into sets of three from the right. Add leading zeroes if needed, then convert each group. Example: 110101₂ = 65₈.",img:"picture/03-binary-to-octal.png"},
{id:5,t:"Binary to Hexadecimal",s:"Formula for Number Systems",b:"Group the binary digits into sets of four from the right. Add leading zeroes if needed, then convert each group using A=10 to F=15. Example: 10111100₂ = BC₁₆.",img:"picture/04-binary-to-hexadecimal.png"},
{id:5,t:"Decimal to Decimal",s:"Formula for Number Systems",b:"No conversion is needed. Copy the decimal number exactly. Formula: (decimal)₁₀ = (decimal)₁₀. Example: 58₁₀ = 58₁₀.",img:"picture/06-decimal-to-decimal.png"},
{id:5,t:"Decimal to Binary",s:"Formula for Number Systems",b:"Divide the decimal number repeatedly by 2. Write the remainders from bottom to top. Example: 13₁₀ = 1101₂.",img:"picture/05-decimal-to-binary.png"},
{id:5,t:"Decimal to Octal",s:"Formula for Number Systems",b:"Divide the decimal number repeatedly by 8. Write the remainders from bottom to top. Example: 65₁₀ = 101₈.",img:"picture/07-decimal-to-octal.png"},
{id:5,t:"Decimal to Hexadecimal",s:"Formula for Number Systems",b:"Divide the decimal number repeatedly by 16. Write the remainders from bottom to top, using A-F for 10-15. Example: 58₁₀ = 3A₁₆.",img:"picture/08-decimal-to-hexadecimal.png"},
{id:5,t:"Octal to Octal",s:"Formula for Number Systems",b:"No conversion is needed. Copy the octal number exactly. Formula: (octal)₈ = (octal)₈. Example: 25₈ = 25₈.",img:"picture/11-octal-to-octal.png"},
{id:5,t:"Octal to Binary",s:"Formula for Number Systems",b:"Replace each octal digit with its 3-bit binary equivalent. Example: 25₈ = 010 101₂ = 10101₂.",img:"picture/09-octal-to-binary.png"},
{id:5,t:"Octal to Decimal",s:"Formula for Number Systems",b:"Multiply each octal digit by 8 raised to its position, starting at 0 from the right. Formula: (digit × 8^position). Example: 37₈ = (3×8¹)+(7×8⁰) = 31₁₀.",img:"picture/10-octal-to-decimal.png"},
{id:5,t:"Octal to Hexadecimal",s:"Formula for Number Systems",b:"Convert the octal number to decimal, then convert the decimal result to hexadecimal. Example: 25₈ = 21₁₀ = 15₁₆.",img:"picture/12-octal-to-hexadecimal.png"},
{id:5,t:"Hexadecimal to Hexadecimal",s:"Formula for Number Systems",b:"No conversion is needed. Copy the hexadecimal number exactly. Formula: (hexadecimal)₁₆ = (hexadecimal)₁₆. Example: 3A₁₆ = 3A₁₆.",img:"picture/16-hexadecimal-to-hexadecimal.png"},
{id:5,t:"Hexadecimal to Binary",s:"Formula for Number Systems",b:"Replace each hexadecimal digit with its 4-bit binary equivalent. Example: 5C₁₆ = 0101 1100₂ = 1011100₂.",img:"picture/13-hexadecimal-to-binary.png"},
{id:5,t:"Hexadecimal to Decimal",s:"Formula for Number Systems",b:"Multiply each digit by 16 raised to its position, starting at 0 from the right. A=10 to F=15. Example: 3A₁₆ = (3×16¹)+(10×16⁰) = 58₁₀.",img:"picture/14-hexadecimal-to-decimal.png"},
{id:5,t:"Hexadecimal to Octal",s:"Formula for Number Systems",b:"Convert the hexadecimal number to decimal, then convert the decimal result to octal. Example: 2F₁₆ = 47₁₀ = 57₈.",img:"picture/15-hexadecimal-to-octal.png"},

{id:6,t:"Teacher Centered vs Student Centered",s:"Teaching Methods",b:"Teacher-centered focuses on lectures. Student-centered focuses on activities and collaboration."},
{id:6,t:"Peer Centered Learning",s:"Teaching Methods",b:"Students learn from each other through discussion and group work."},
{id:6,t:"Differentiated instruction",s:"Teaching Methods",b:"Adapting lessons to meet the needs of different learners."}
];
var media=[
  {type:"image", src:"media/catowl.jpeg", caption:"Cat Owl"},
  {type:"image", src:"media/catdance.gif", caption:"Cat Dance"},
  {type:"image", src:"media/catbanana.png", caption:"Cat Banana"},
  {type:"image", src:"media/catbat.jpeg", caption:"Cat Bat"},
  {type:"image", src:"media/catwork.gif", caption:"Cat Work"},
];
var notes=sample;
var prefs={t:"auto",s:"16"};
function $(i){return document.getElementById(i)}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function load(k,def){try{var v=localStorage.getItem(k);return v?JSON.parse(v):def}catch(e){return def}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

function route(){
  var p=(location.hash||"#home").slice(1);
  if(!$(p))p="home";
  document.querySelectorAll(".page").forEach(function(s){s.classList.toggle("on",s.id===p)});
  document.querySelectorAll("#nav a").forEach(function(a){if(a.dataset.p===p)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  window.scrollTo(0,0);
}
function renderSubjects(){
  $("subjgrid").innerHTML=subjects.map(function(s){
    var c=notes.filter(function(n){return n.s===s.n}).length;
    return '<button class="card" style="text-align:left;font:inherit" data-subj="'+esc(s.n)+'"><span class="tag">'+c+(c===1?" note":" notes")+'</span><h3>'+esc(s.n)+'</h3><p>'+esc(s.d)+'</p></button>';
  }).join("");
}
function fillSelects(){
  var opts=subjects.map(function(s){return '<option>'+esc(s.n)+'</option>'}).join("");
  var cur=$("nfilter").value;
  $("nfilter").innerHTML='<option value="">All subjects</option>'+opts;
  $("nfilter").value=cur;
}
function renderNotes(){
  var q=$("nsearch").value.toLowerCase(),f=$("nfilter").value;
  var list=notes.filter(function(n){return(!f||n.s===f)&&(n.t+" "+n.b).toLowerCase().indexOf(q)>-1});
  $("notegrid").innerHTML=list.length?list.map(function(n){
    var clickable=n.img?' class="card formula-card" tabindex="0" role="button" data-formula="'+esc(n.img)+'" data-title="'+esc(n.t)+'"':' class="card"';
    return '<article'+clickable+'><span class="tag">'+esc(n.s)+'</span><h3>'+esc(n.t)+'</h3><p>'+esc(n.b)+'</p>'+ (n.img?'<small>Click to view formula photo</small>':'')+'</article>';
  }).join(""):'<p class="empty">No notes found. Add one above.</p>';
}
function openFormula(card){
  var dialog=$("formulaDialog");
  $("formulaTitle").textContent=card.dataset.title;
  $("formulaImage").src=card.dataset.formula;
  $("formulaImage").alt=card.dataset.title+" formula";
  if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
}
function renderGallery(){
  $("gallerygrid").innerHTML=media.length?media.map(function(m){
    var el=m.type==="video"?'<video controls preload="metadata" src="'+m.src+'"></video>':'<img src="'+m.src+'" alt="'+esc(m.caption)+'">';
    return '<figure class="card media">'+el+'<figcaption>'+esc(m.caption)+'</figcaption></figure>';
  }).join(""):'<p class="empty">Nothing here yet. Pictures and videos will show up here.</p>';
}
function applyPrefs(){
  var r=document.documentElement;
  if(prefs.t==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",prefs.t);
  r.style.setProperty("--fs",prefs.s+"px");
  document.querySelectorAll("#theme button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.t===prefs.t)});
  document.querySelectorAll("#size button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.s===prefs.s)});
}
document.addEventListener("click",function(e){
  var t=e.target;
  var formula=t.closest&&t.closest("[data-formula]");
  if(formula){openFormula(formula);return}
  if(t.dataset.subj){$("nfilter").value=t.dataset.subj;renderNotes();location.hash="notes"}
  else if(t.closest&&t.closest("[data-subj]")){var c=t.closest("[data-subj]");$("nfilter").value=c.dataset.subj;renderNotes();location.hash="notes"}
  if(t.dataset.t){prefs.t=t.dataset.t;save("prefs",prefs);applyPrefs()}
  if(t.dataset.s){prefs.s=t.dataset.s;save("prefs",prefs);applyPrefs()}
});
document.addEventListener("keydown",function(e){
  var formula=e.target.closest&&e.target.closest("[data-formula]");
  if(formula&&(e.key==="Enter"||e.key===" ")) {e.preventDefault();openFormula(formula);}
});
$("nsearch").oninput=$("nfilter").onchange=renderNotes;
window.addEventListener("hashchange",route);

prefs=load("prefs",prefs);
fillSelects();renderSubjects();renderNotes();renderGallery();applyPrefs();route();
