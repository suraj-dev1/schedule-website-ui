const slider = document.getElementById("timeSlider");
const sessionButtons = document.querySelectorAll(".session-switcher button");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const title = document.getElementById("sessionTitle");
const time = document.getElementById("sessionTime");
const desc = document.getElementById("sessionDesc");
const speaker = document.getElementById("speakerName");
const role = document.getElementById("speakerRole");
const timeLabelsContainer = document.querySelector(".time-labels");

const sessionBlocks = { /* same session data as before */ 
  session1:{items:[
    { time:"08:50 – 09:15", title:"Opening & Welcome", desc:"Introduction to the conference themes.", speaker:"Host", role:"Moderator"},
    { time:"09:15 – 09:45", title:"Designing for Climate", desc:"Adapting architecture to climate realities.", speaker:"Alex Morgan", role:"Architect"},
    { time:"09:45 – 10:15", title:"Material Innovation", desc:"Exploring sustainable facade materials.", speaker:"Priya Nair", role:"Materials Lead"},
    { time:"10:15 – 10:50", title:"Urban Panel Discussion", desc:"Panel on the future of cities.", speaker:"Panelists", role:"Discussion"}
  ]},
  session2:{items:[
    { time:"11:20 – 11:45", title:"Reorientation", desc:"Afternoon theme introduction.", speaker:"Chair", role:"Moderator"},
    { time:"11:45 – 12:20", title:"Large Scale Delivery", desc:"Managing complex builds.", speaker:"Daniel Wright", role:"Director"},
    { time:"12:20 – 12:50", title:"Beyond Compliance", desc:"True sustainability strategies.", speaker:"Meera Shah", role:"Consultant"},
    { time:"12:50 – 13:20", title:"Adaptive Reuse", desc:"Revitalizing existing buildings.", speaker:"Liam Chen", role:"Designer"}
  ]},
  session3:{items:[
    { time:"14:10 – 14:40", title:"Advanced Systems", desc:"High performance envelope systems.", speaker:"Sophia Alvarez", role:"Technical Lead"},
    { time:"14:40 – 15:10", title:"Digital Fabrication", desc:"Workflow innovations in facade manufacturing.", speaker:"Rahul Mehta", role:"Designer"},
    { time:"15:10 – 15:40", title:"Cost & Risk", desc:"Balancing ambition and budget.", speaker:"Mark Johnson", role:"Manager"},
    { time:"15:40 – 16:05", title:"Closing & Q&A", desc:"Key takeaways and audience questions.", speaker:"Conference Chair", role:"Host"}
  ]}
};

const sessionKeys = Object.keys(sessionBlocks);
let sessionIndex = 0;
let activeItems = sessionBlocks[sessionKeys[sessionIndex]].items;

function updateLabels(){
  timeLabelsContainer.innerHTML="";
  activeItems.forEach(i=>{
    const span=document.createElement("span");
    span.textContent=i.time.split("–")[0];
    timeLabelsContainer.appendChild(span);
  });
}

function updateSession(index){
  const s=activeItems[index];
  const panel=document.querySelector(".session-panel");

  panel.style.opacity=0;
  panel.style.transform="translateY(10px)";

  setTimeout(()=>{
    title.textContent=s.title;
    time.textContent=s.time;
    desc.textContent=s.desc;
    speaker.textContent=s.speaker;
    role.textContent=s.role;

    panel.style.opacity=1;
    panel.style.transform="translateY(0)";
  },150);

  prevBtn.disabled=(sessionIndex===0 && index===0);
  nextBtn.disabled=(sessionIndex===sessionKeys.length-1 && index===activeItems.length-1);
}

function switchSession(i){
  sessionIndex=i;
  activeItems=sessionBlocks[sessionKeys[sessionIndex]].items;

  slider.max=activeItems.length-1;
  slider.value=0;

  sessionButtons.forEach(b=>b.classList.remove("active"));
  sessionButtons[sessionIndex].classList.add("active");

  updateLabels();
  updateSession(0);
}

slider.addEventListener("input",e=>{
  updateSession(Number(e.target.value));
});

prevBtn.addEventListener("click",()=>{
  let i=Number(slider.value);
  if(i>0){
    i--;
  } else if(sessionIndex>0){
    switchSession(sessionIndex-1);
    slider.value=activeItems.length-1;
    updateSession(slider.value);
    return;
  }
  slider.value=i;
  updateSession(i);
});

nextBtn.addEventListener("click",()=>{
  let i=Number(slider.value);
  if(i<activeItems.length-1){
    i++;
  } else if(sessionIndex<sessionKeys.length-1){
    switchSession(sessionIndex+1);
    return;
  }
  slider.value=i;
  updateSession(i);
});

sessionButtons.forEach((btn,i)=>{
  btn.addEventListener("click",()=>switchSession(i));
});

slider.max=activeItems.length-1;
updateLabels();
updateSession(0);
