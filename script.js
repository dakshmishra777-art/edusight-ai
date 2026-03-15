/* Cursor Glow */

const glow = document.querySelector(".cursor-glow");

let mouseX = 0;
let mouseY = 0;
let glowX = 0;
let glowY = 0;

document.addEventListener("mousemove",(e)=>{

mouseX = e.clientX;
mouseY = e.clientY;

});

function animateGlow(){

glowX += (mouseX - glowX) * 0.15;
glowY += (mouseY - glowY) * 0.15;

glow.style.left = glowX + "px";
glow.style.top = glowY + "px";

requestAnimationFrame(animateGlow);

}

animateGlow();


/* Particle Background */

const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

function resize(){

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

}

resize();
window.addEventListener("resize",resize);

let particles = Array.from({length:80},()=>({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
sx:Math.random()*0.5-0.25,
sy:Math.random()*0.5-0.25

}));

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.fillStyle="#00f2ff";

particles.forEach(p=>{

p.x+=p.sx;
p.y+=p.sy;

if(p.x<0||p.x>canvas.width)p.sx*=-1;
if(p.y<0||p.y>canvas.height)p.sy*=-1;

ctx.beginPath();
ctx.arc(p.x,p.y,1.5,0,Math.PI*2);
ctx.fill();

});

requestAnimationFrame(draw);

}

draw();


/* Feature Panel */

function openPanel(feature){

const panel=document.getElementById("featurePanel");
const title=document.getElementById("panelTitle");
const text=document.getElementById("panelText");

panel.classList.add("active");

if(feature==="resume"){
title.innerText="AI Resume Analysis";
text.innerText="EduSight AI analyzes candidate resumes using Natural Language Processing and machine learning to extract key skills and match candidates to job roles.";
}

if(feature==="interview"){
title.innerText="AI Interview System";
text.innerText="The AI interview system evaluates speech clarity, tone, and communication ability using advanced AI speech analysis.";
}

if(feature==="ranking"){
title.innerText="Candidate Ranking";
text.innerText="Candidates are ranked using AI algorithms that evaluate skills, experience, interview performance, and behavioral indicators.";
}

if(feature==="plagiarism"){
title.innerText="Plagiarism Detection";
text.innerText="Our AI detects copied or AI generated submissions using advanced similarity detection algorithms.";
}

}

function closePanel(){
document.getElementById("featurePanel").classList.remove("active");
}