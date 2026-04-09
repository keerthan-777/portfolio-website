function toggleMenu(){
    const menu=document.getElementById("overlayMenu");
    const ham=document.getElementById("hamburger");

    if(menu.style.left==="0%"){
        menu.style.left="-100%";
        ham.classList.remove("active");
        document.body.style.overflow = "auto"; // Re-enable scroll
    }else{
        menu.style.left="0%";
        ham.classList.add("active");
        document.body.style.overflow = "hidden"; // Disable scroll for blur effect
    }
}

/* TYPING EFFECT */
const textArray=[
"Data Science Intern @ Dextris Info Services",
"an AI & ML Student",
"a Python Developer",
];

let i=0,j=0,current="",deleting=false;

function type(){
const el=document.getElementById("typing");
if(!el)return;

current=textArray[i];
el.textContent=current.substring(0,j);

if(!deleting){
j++;
if(j>current.length){deleting=true;setTimeout(type,900);return;}
}else{
j--;
if(j===0){deleting=false;i=(i+1)%textArray.length;}
}

setTimeout(type,deleting?40:90);
}
type();

/* SCROLL REVEAL */
function reveal(){
document.querySelectorAll(".reveal").forEach(el=>{
const windowHeight=window.innerHeight;
const top=el.getBoundingClientRect().top;
if(top<windowHeight-100)el.classList.add("active");
});
}
window.addEventListener("scroll",reveal);

/* PROJECT FILTER */
function filterProjects(type){
document.querySelectorAll(".project").forEach(card=>{
card.style.display=(type==="all"||card.classList.contains(type))?"block":"none";
});
}

/* RESUME MODAL LOGIC */
const modal = document.getElementById("resumeModal");
const viewBtn = document.getElementById("viewResumeBtn");
const closeBtn = document.querySelector(".close-btn");

if(viewBtn) {
    viewBtn.onclick = () => {
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; 
    }
}

if(closeBtn) {
    closeBtn.onclick = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; 
    }
}

window.onclick = (e) => {
    if (e.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}
