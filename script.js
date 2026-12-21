var subjects=[
{n:"Computer Programming",d:"Writing code and solving problems step by step."},
{n:"Web Development",d:"Building pages with HTML, CSS, and JavaScript."},
{n:"Computer Hardware",d:"Parts, assembly, and troubleshooting."},
{n:"Number systems",d:"Binary, decimal, and hexadecimal number systems."},
{n:"Formula for Number Systems",d:"Formulas for converting between number systems."},
{n:"Teaching Methods",d:"Planning lessons and teaching technology."},
{n:"Foundations of Education",d:"Understanding how students learn and how to teach effectively."},
{n:"Developmental Theories",d:"Understanding how students grow and develop."},
];
var sample=[
{id:1,t:"What is a variable?",s:"Computer Programming",b:"A variable is a named place that stores a value."},

{id:2,t:"What is HTML?",s:"Web Development",b:"HTML is the structure of a web page, made of tags like headings and paragraphs."},
{id:2,t:"What is CSS?",s:"Web Development",b:"CSS styles the HTML, controlling colors, fonts, and layout."},
{id:2,t:"What is JavaScript?",s:"Web Development",b:"JavaScript makes web pages interactive, responding to user actions."},

{id:3,t:"What is MOTHERBOARD?",s:"Computer Hardware",b:"The motherboard is the main circuit board that connects all components of the computer."},
{id:3,t:"What is CPU?",s:"Computer Hardware",b:"The CPU (Central Processing Unit) is the brain of the computer, executing instructions."},
{id:3,t:"What is PSU?",s:"Computer Hardware",b:"The PSU (Power Supply Unit) converts electricity from the wall into power for the computer components."},
{id:3,t:"What is RAM?",s:"Computer Hardware",b:"RAM (Random Access Memory) is volatile memory that stores data temporarily while the computer is on."},
{id:3,t:"What is ROM?",s:"Computer Hardware",b:"ROM (Read-Only Memory) is non-volatile memory that stores permanent data and instructions."},
{id:3,t:"What is HDD?",s:"Computer Hardware",b:"HDD (Hard Disk Drive) is a storage device that uses spinning disks to store data magnetically."},
{id:3,t:"What is SSD?",s:"Computer Hardware",b:"SSD (Solid State Drive) is a storage device that uses flash memory to store data, offering faster access than HDDs."},
{id:3,t:"What is GPU?",s:"Computer Hardware",b:"GPU (Graphics Processing Unit) is a specialized processor designed to accelerate graphics rendering."},
{id:3,t:"What is Cooling Fan?",s:"Computer Hardware",b:"Cooling fans help dissipate heat from computer components to prevent overheating."},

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
{id:6,t:"Differentiated instruction",s:"Teaching Methods",b:"Adapting lessons to meet the needs of different learners."},

{id:7,t:"Behaviorism (Pavlov, Skinner, Watson, Thorndike)",s:"Foundations of Education",b:"Learning is a change in behavior due to experience. Focus on reinforcement and punishment."},
{id:7,t:"Cognitivism (Piaget, Bruner, Ausubel)",s:"Foundations of Education",b:"Learning is a change in mental structures. Focus on understanding, memory, and problem-solving."},
{id:7,t:"Constructivism (Dewey, Bruner, Vygotsky, Piaget)",s:"Foundations of Education",b:"Learning is an active process of constructing knowledge. Focus on exploration and discovery."},
{id:7,t:"Humanism (Maslow, Rogers, Allport)",s:"Foundations of Education",b:"Learning is a personal act to fulfill one's potential. Focus on self-directed learning and personal growth."},
{id:7,t:"Connectivism (Siemens, Downes)",s:"Foundations of Education",b:"Learning is a process of connecting specialized nodes or information sources. Focus on digital literacy and networked learning."},
{id:7,t:"Realism (Aristotle, Locke)",s:"Foundations of Education",b:"Learning is the discovery of reality through observation and experience. Focus on empirical evidence and critical thinking."},
{id:7,t:"Idealism (Plato, Descartes)",s:"Foundations of Education",b:"Learning is the pursuit of truth and knowledge through reasoning and reflection. Focus on ideas and concepts."},
{id:7,t:"Pragmatism (Dewey, James)",s:"Foundations of Education",b:"Learning is the process of adapting to the environment through practical experience. Focus on problem-solving and experiential learning."},
{id:7,t:"Existentialism (Sartre, Kierkegaard)",s:"Foundations of Education",b:"Learning is a personal journey of self-discovery and meaning-making. Focus on individual choice and responsibility."},
{id:7,t:"Essentialism (Bagley, Hirsch)",s:"Foundations of Education",b:"Learning is the acquisition of essential knowledge and skills. Focus on core subjects and disciplined study."},
{id:7,t:"Perennialism (Hutchins, Adler)",s:"Foundations of Education",b:"Learning is the pursuit of enduring ideas and universal truths. Focus on classical works and intellectual development."},
{id:7,t:"Progressivism (Dewey, Kilpatrick)",s:"Foundations of Education",b:"Learning is an active process of problem-solving and critical thinking. Focus on student interests and real-world applications."},
{id:7,t:"Social Reconstructionism (Counts, Freire)",s:"Foundations of Education",b:"Learning is a means to address social issues and promote social change. Focus on critical consciousness and civic engagement."},
{id:7,t:"Rationalism (Descartes, Spinoza)",s:"Foundations of Education",b:"Learning is the use of reason and logic to understand the world. Focus on critical thinking and intellectual inquiry."},
{id:7,t:"Empiricism (Locke, Hume)",s:"Foundations of Education",b:"Learning is based on sensory experience and observation. Focus on evidence-based reasoning and experimentation."},
{id:7,t:"Naturalism (Rousseau, Pestalozzi)",s:"Foundations of Education",b:"Learning is guided by natural development and curiosity. Focus on experiential learning and the natural environment."},
{id:7,t:"Thomism (Aquinas)",s:"Foundations of Education",b:"Learning is the pursuit of truth and knowledge through reasoning and reflection. Focus on ideas and concepts."},
{id:7,t:"Critical Pedagogy (Freire, Giroux)",s:"Foundations of Education",b:"Learning is a process of questioning and challenging social norms. Focus on empowerment and social justice."},

{id:8,t:"Piaget's Stages of Cognitive Development",s:"Developmental Theories",b:"Children actively build knowledge through schemas, assimilation, accommodation, and equilibration. 1. Sensorimotor (0-2 years): Learning through senses and actions; object permanence. 2. Preoperational (2-7 years): Developing language and imagination; symbolic thinking, egocentrism, animism, centration. 3. Concrete Operational (7-11 years): Logical thinking about concrete events; conservation, reversibility, classification, seriation. 4. Formal Operational (12+ years): Abstract and hypothetical-deductive reasoning."},
{id:8,t:"Erikson's Psychosocial Stages",s:"Developmental Theories",b:"Each stage has a crisis that, when resolved well, gives a virtue. 1. Infancy (0-1 year): Trust vs. Mistrust (Hope). 2. Early Childhood (1-3 years): Autonomy vs. Shame/Doubt (Will). 3. Preschool (3-6 years): Initiative vs. Guilt (Purpose). 4. School Age (6-12 years): Industry vs. Inferiority (Competence). 5. Adolescence (12-18 years): Identity vs. Role Confusion (Fidelity). 6. Young Adulthood (18-40 years): Intimacy vs. Isolation (Love). 7. Middle Adulthood (40-65 years): Generativity vs. Stagnation (Care). 8. Maturity (65+ years): Integrity vs. Despair (Wisdom)."},
{id:8,t:"Sigmund Freud's Psychosexual Stages of Development",s:"Developmental Theories",b:"Personality consists of the id, ego, and superego. Unresolved conflict may cause fixation. 1. Oral (0-1 year): Pleasure centers on the mouth. 2. Anal (1-3 years): Pleasure focuses on bowel and bladder control. 3. Phallic (3-6 years): Pleasure zone is the genitals; Oedipus and Electra complexes. 4. Latency (6-puberty): Dormant sexual feelings. 5. Genital (puberty onward): Maturation of sexual interests."},
{id:8,t:"Vygotsky's Sociocultural Theory",s:"Developmental Theories",b:"Learning is a social process influenced by culture and language. Key concepts: Zone of Proximal Development (the gap between what a learner can do alone and with help), More Knowledgeable Other (MKO), scaffolding (term introduced by Wood, Bruner, and Ross), and private speech."},
{id:8,t:"Bronfenbrenner's Ecological Systems Theory",s:"Developmental Theories",b:"Development is influenced by multiple environmental systems: 1. Microsystem: Immediate environment (family, school, peers). 2. Mesosystem: Interconnections between microsystems. 3. Exosystem: Indirect environment (parents' workplaces, mass media). 4. Macrosystem: Culture, values, laws, and customs. 5. Chronosystem: Life transitions and historical changes over time. Later expanded into the Bioecological Model."},
{id:8,t:"Pavlov's Classical Conditioning Theory",s:"Developmental Theories",b:"Learning occurs through association. Key concepts: Neutral Stimulus (NS), Unconditioned Stimulus (UCS), Unconditioned Response (UCR), Conditioned Stimulus (CS), Conditioned Response (CR), acquisition, extinction, spontaneous recovery, generalization, and discrimination."},
{id:8,t:"Skinner's Operant Conditioning Theory",s:"Developmental Theories",b:"Behavior is influenced by consequences. 1. Positive Reinforcement: Adding a pleasant stimulus to increase behavior. 2. Negative Reinforcement: Removing an unpleasant stimulus to increase behavior. 3. Positive Punishment: Adding an unpleasant stimulus to decrease behavior. 4. Negative Punishment: Removing a pleasant stimulus to decrease behavior. Other concepts: shaping, extinction, and schedules of reinforcement."},
{id:8,t:"Gardner's Multiple Intelligences Theory",s:"Developmental Theories",b:"People have different kinds of intelligences: 1. Linguistic (words), 2. Logical-Mathematical (reasoning, numbers), 3. Spatial (visualizing), 4. Bodily-Kinesthetic (movement), 5. Musical (rhythm, sound), 6. Interpersonal (understanding others), 7. Intrapersonal (understanding self), 8. Naturalistic (nature)."},
{id:8,t:"Flavel's Metacognition Theory",s:"Developmental Theories",b:"Metacognition is thinking about one's own thinking. It involves: 1. Metacognitive Knowledge: Awareness of person, task, and strategy variables. 2. Metacognitive Regulation: Planning, monitoring, and evaluating one's learning."},
{id:8,t:"Thorndike's Laws of Learning (Connectionism)",s:"Developmental Theories",b:"Learning is the connection between stimuli and responses, often through trial and error. 1. Law of Effect: Responses followed by satisfaction are strengthened; those followed by discomfort are weakened. 2. Law of Readiness: Learning occurs when the learner is ready. 3. Law of Exercise: Practice strengthens connections; disuse weakens them."},
{id:8,t:"Bandura's Social Learning Theory and Social Cognitive Theory",s:"Developmental Theories",b:"Learning occurs through observation, imitation, and modeling (Bobo doll experiment). Four processes: attention, retention, reproduction, and motivation. Also emphasizes vicarious reinforcement, self-efficacy, and reciprocal determinism (behavior, person, and environment influence each other)."},
{id:8,t:"Maslow's Hierarchy of Needs",s:"Developmental Theories",b:"Lower needs generally come before higher ones. 1. Physiological: Food, water, air, sleep, shelter. 2. Safety: Security, stability. 3. Love and Belonging: Relationships, social connections. 4. Esteem: Self-respect, recognition. 5. Self-actualization: Personal growth, reaching one's potential."},
{id:8,t:"Kohlberg's Stages of Moral Development",s:"Developmental Theories",b:"Pre-conventional (up to about age 9): 1. Obedience and Punishment, 2. Individualism and Exchange (self-interest). Conventional (adolescents and most adults): 3. Interpersonal Accord and Conformity, 4. Authority and Social Order. Post-conventional (some adults): 5. Social Contract, 6. Universal Ethical Principles."},
{id:8,t:"Bowlby and Ainsworth's Attachment Theory",s:"Developmental Theories",b:"Early bonds with caregivers shape later development. Bowlby: secure base and internal working model. Ainsworth's Strange Situation identified secure, anxious-avoidant, and anxious-resistant attachment. Main and Solomon later added disorganized attachment."},
{id:8,t:"Havighurst's Developmental Tasks Theory",s:"Developmental Theories",b:"Each life period has tasks to master: 1. Infancy and Early Childhood (0-6), 2. Middle Childhood (6-12), 3. Adolescence (12-18), 4. Early Adulthood (18-30), 5. Middle Age (30-60), 6. Later Maturity (60+)."},
{id:8,t:"Gesell's Maturational Theory",s:"Developmental Theories",b:"Development follows a predictable, biologically determined sequence, though each child has their own pace. Key concepts: maturation, readiness, and developmental norms."},
{id:8,t:"Bruner's Theory of Cognitive Development",s:"Developmental Theories",b:"Knowledge is represented in three modes: 1. Enactive (action-based), 2. Iconic (image-based), 3. Symbolic (language-based). Key concepts: discovery learning and spiral curriculum."},
{id:8,t:"Watson's Behaviorism",s:"Developmental Theories",b:"Psychology should study observable behavior, which is shaped by the environment. The Little Albert experiment showed that fear can be conditioned."},
{id:8,t:"Gilligan's Theory of Moral Development",s:"Developmental Theories",b:"Challenged Kohlberg for overlooking the ethics of care. Levels: 1. Pre-conventional (self-survival), 2. Conventional (self-sacrifice and caring for others), 3. Post-conventional (care for both self and others)."},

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
    var theoryClass=n.s==="Foundations of Education"?' theory-card':'';
    return '<article'+clickable.replace(' class="card"', ' class="card'+theoryClass+'"')+'><span class="tag">'+esc(n.s)+'</span><h3>'+esc(n.t)+'</h3><p>'+esc(n.b)+'</p>'+ (n.img?'<small>Click to view picture</small>':'')+'</article>';
  }).join(""):'<p class="empty">No notes found. Add one above.</p>';
}
function openFormula(card){
  var dialog=$("formulaDialog");
  $("formulaTitle").textContent=card.dataset.title;
  $("formulaImage").src=card.dataset.formula;
  $("formulaImage").alt=card.dataset.title+" picture";
  if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
}
$("formulaDialog").addEventListener("click",function(e){
  var dialog=$("formulaDialog");
  var rect=dialog.getBoundingClientRect();
  var outside=e.clientX<rect.left || e.clientX>rect.right ||
    e.clientY<rect.top || e.clientY>rect.bottom;
  if(outside)dialog.close();
});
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

// ===== Pop-out pictures for Developmental Theories =====
var pictureData=`Piaget: cognitive stages|🧩|steps|Children build knowledge step by step
👶|Sensorimotor, 0-2|Senses and actions; object permanence
🧸|Preoperational, 2-7|Language, imagination, egocentrism
🧊|Concrete operational, 7-11|Logic about real things; conservation
💭|Formal operational, 12+|Abstract and hypothetical reasoning
#Erikson: psychosocial stages|🌱|steps|Each stage has a crisis to resolve
🤱|0-1|Trust vs. mistrust
🚼|1-3|Autonomy vs. shame and doubt
🎨|3-6|Initiative vs. guilt
🎒|6-12|Industry vs. inferiority
🪞|12-18|Identity vs. role confusion
🤝|18-40|Intimacy vs. isolation
🌳|40-65|Generativity vs. stagnation
👵|65+|Integrity vs. despair
#Freud: psychosexual stages|🛋️|steps|Unresolved conflict may cause fixation
🍼|Oral, 0-1|Pleasure centers on the mouth
🚽|Anal, 1-3|Bowel and bladder control
👪|Phallic, 3-6|Genital focus; Oedipus and Electra complexes
📚|Latency, 6 to puberty|Sexual feelings are dormant
💞|Genital, puberty onward|Mature sexual interests
#Vygotsky: sociocultural|🗣️|grid|Learning is social
🎯|Zone of proximal development|What a learner can do with help
👩‍🏫|More knowledgeable other|Someone who guides
🏗️|Scaffolding|Support removed little by little
💬|Private speech|Talking to oneself to guide actions
#Bronfenbrenner: ecological systems|🌍|rings|Layers of environment around the child
🕰️|Chronosystem|Changes over time
🏛️|Macrosystem|Culture, values, laws
📺|Exosystem|Parents’ work, media
🔗|Mesosystem|Links between home and school
🏠|Microsystem|Family, school, peers
🧒|Child|
#Pavlov: classical conditioning|🔔|grid|Learning by association
🍖|UCS: food|Naturally causes drooling
🤤|UCR: drooling to food|Natural response
🔔|Neutral stimulus: bell|No drooling at first
🔗|Pairing|Bell rings, then food comes
🐶|CS and CR|Bell alone now causes drooling
#Skinner: operant conditioning|🐀|grid|Consequences shape behavior
⭐|Positive reinforcement|Add something pleasant: behavior increases
🔕|Negative reinforcement|Remove something unpleasant: behavior increases
📝|Positive punishment|Add something unpleasant: behavior decreases
📵|Negative punishment|Remove something pleasant: behavior decreases
#Gardner: multiple intelligences|🧠|grid|People are smart in different ways
📖|Linguistic|Words
🔢|Logical-mathematical|Numbers and reasoning
🗺️|Spatial|Visualizing
🤸|Bodily-kinesthetic|Movement
🎵|Musical|Rhythm and sound
👥|Interpersonal|Understanding others
🧘|Intrapersonal|Understanding self
🌿|Naturalistic|Nature
#Flavel: metacognition|🤔|grid|Thinking about your own thinking
📒|Knowledge|About yourself, tasks and strategies
🗓️|Planning|Choose how to learn
👀|Monitoring|Check understanding
✅|Evaluating|Judge how it went
#Thorndike: laws of learning|🐈|grid|Connecting stimulus and response
😊|Effect|Satisfying results strengthen a response
🚦|Readiness|Learn when ready
🔁|Exercise|Practice strengthens, disuse weakens
#Bandura: social learning|👀|steps|We learn by watching others
👁️|Attention|Notice the model
💾|Retention|Remember it
🙌|Reproduction|Do it
🔥|Motivation|Want to do it
#Maslow: hierarchy of needs|🔺|pyramid|Lower needs generally come first
🍞|Physiological|
🛡️|Safety|
❤️|Love and belonging|
🏅|Esteem|
🌟|Self-actualization|
#Kohlberg: moral development|⚖️|steps|Moral reasoning grows in stages
🚫|1. Pre-conventional|Avoid punishment
🔄|2. Pre-conventional|Self-interest
😇|3. Conventional|Please others
👮|4. Conventional|Law and order
📜|5. Post-conventional|Social contract
🕊️|6. Post-conventional|Universal ethics
#Bowlby and Ainsworth: attachment|🫂|grid|Early bonds shape development
😌|Secure|Upset at leaving, comforted on return
😐|Anxious-avoidant|Ignores or avoids caregiver
😭|Anxious-resistant|Very upset, hard to comfort
😵|Disorganized|Confused behavior (Main and Solomon)
#Havighurst: developmental tasks|📋|steps|Each period has tasks to master
🚶|0-6|Walking, talking
✏️|6-12|Reading, getting along with peers
🧑|12-18|Independence, identity
💼|18-30|Career, partner
🏡|30-60|Raising family, civic duty
🌅|60+|Adjusting to retirement
#Gesell: maturation|⏳|steps|Growth follows a natural order
🛌|Rolls over|
🪑|Sits|
🐛|Crawls|
🚶|Walks|
#Bruner: modes of representation|🧱|steps|Knowledge is shown in three ways
✋|Enactive|Learn by doing
🖼️|Iconic|Learn by pictures
🔤|Symbolic|Learn by words and symbols
#Watson: behaviorism|🐇|grid|Study behavior you can observe
🐀|Before|Little Albert did not fear a white rat
🔊|Pairing|Rat shown with a loud noise
😨|After|He feared the rat
#Gilligan: ethics of care|💗|steps|Moral growth through care
🙋|Pre-conventional|Self-survival
🤲|Conventional|Self-sacrifice for others
☯️|Post-conventional|Care for self and others`.split("\n#").map(function(b){return b.split("\n").map(function(l){return l.split("|")})});

function makePicture(block){
  var head=block[0],items=block.slice(1),type=head[2],n=items.length;
  var rings=type==="rings",h=110+n*(rings?70:86)+(rings?30:10);
  function text(x,y,s,size,bold,anchor){return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+(bold?700:400)+'" text-anchor="'+(anchor||"start")+'" fill="#12324a">'+esc(s)+'</text>'}
  function box(x,y,w,ht){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+ht+'" rx="18" fill="#e3f2fb" stroke="#2f8fcf" stroke-width="2"/>'}
  var out=text(400,46,head[1]+" "+head[0],30,true,"middle")+text(400,82,head[3],20,false,"middle");
  items.forEach(function(it,i){
    if(rings){
      out+=box(20+i*28,105+i*70,760-i*56,h-120-i*85);
      out+=text(400,135+i*70,it[0]+" "+it[1],21,true,"middle")+text(400,160+i*70,it[2],17,false,"middle");
      return;
    }
    var x=20,w=760,y=105+i*86;
    if(type==="steps"){x=20+(i%2)*70;w=690-(i%2)*140}
    if(type==="pyramid"){y=105+(n-1-i)*86;w=760-i*90;x=400-w/2}
    out+=box(x,y,w,76)+text(x+18,y+50,it[0],34)+text(x+75,y+(it[2]?32:46),it[1],21,true)+text(x+75,y+60,it[2],18);
  });
  var svg='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="'+h+'" viewBox="0 0 800 '+h+'" font-family="system-ui,sans-serif"><rect width="100%" height="100%" fill="#fff"/>'+out+'</svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}

notes.filter(function(x){return x.s==="Developmental Theories"}).forEach(function(note,i){
  if(pictureData[i])note.img=makePicture(pictureData[i]);
});
// ===== Pop-out pictures for Computer Hardware =====
var hardwarePictureData=`Motherboard|🖥️|grid|The main circuit board that connects all computer components
🔌|Connects parts|Links the CPU, memory, storage, and expansion cards
⚡|Distributes power|Provides power from the PSU to connected components
🧩|Allows communication|Components exchange data through the motherboard
#CPU|🧠|grid|The brain of the computer
⚙️|Executes instructions|Runs program commands
➗|Processes data|Performs calculations and logic operations
🚦|Coordinates work|Controls how instructions are carried out
#PSU|🔌|grid|Converts electrical power for computer components
🏠|Wall power|Receives electricity from an outlet
🔄|Conversion|Changes power into usable voltages
⚡|Supplies components|Provides power to the motherboard and parts
#RAM|💾|grid|Temporary memory used while the computer is on
🏃|Fast access|The CPU quickly reads and writes data
🔄|Temporary|Contents are cleared when power is lost
📥|Active data|Stores programs and data currently in use
#ROM|💿|grid|Permanent memory used to store essential instructions
🔒|Read mostly|Content is not normally changed
📦|Permanent storage|Keeps instructions even when power is off
🧭|Startup instructions|Helps the computer begin operation
#HDD|💽|grid|A magnetic storage device for files and programs
💿|Spinning disks|Data is stored on magnetic platters
🐢|Slower than SSD|Mechanical parts take time to access data
📂|Long-term storage|Keeps data when the computer is off
#SSD|⚡|grid|A fast solid-state storage device
🔋|Flash memory|Stores data without moving disks
🚀|Fast access|Loads files and programs quickly
📂|Long-term storage|Keeps data when the computer is off
#GPU|🎮|grid|Processes and renders images, video, and graphics
🖼️|Graphics rendering|Creates images for the display
🎮|Games|Handles complex visual calculations
🧮|Parallel processing|Uses many cores for graphics and other workloads
#COOLING FAN |✇|grid|Helps dissipate heat from computer components
🖼️|Heat dissipation|Reduces temperature of internal parts`.split("\n#").map(function(b){return b.split("\n").map(function(l){return l.split("|")})});

notes.filter(function(x){return x.s==="Computer Hardware"}).forEach(function(note,i){
  if(hardwarePictureData[i])note.img=makePicture(hardwarePictureData[i]);
});
prefs=load("prefs",prefs);
fillSelects();renderSubjects();renderNotes();renderGallery();applyPrefs();route();
