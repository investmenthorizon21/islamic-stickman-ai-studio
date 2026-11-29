const $ = id => document.getElementById(id);
const quoteInput = $("quote"), category = $("category"), character = $("character");
const quoteOverlay = $("quoteOverlay"), characterArt = $("characterArt"), stage = $("stage");
let saved = JSON.parse(localStorage.getItem("iss_quotes") || "[]");

function renderLibrary(){
  $("count").textContent = `${saved.length} saved`;
  const list = $("quoteList"); list.innerHTML = "";
  if(!saved.length){list.innerHTML='<p class="empty">Your saved quotes will appear here.</p>';return;}
  saved.forEach((item,i)=>{
    const row=document.createElement("div");row.className="quote-item";
    const span=document.createElement("span");span.textContent=item.text;
    const use=document.createElement("button");use.textContent="Use";use.onclick=()=>{quoteInput.value=item.text;$("category").value=item.category||"General reminder";makePreview();};
    const del=document.createElement("button");del.textContent="Delete";del.onclick=()=>{saved.splice(i,1);persist();};
    row.append(span,use,del);list.append(row);
  });
}
function persist(){localStorage.setItem("iss_quotes",JSON.stringify(saved));renderLibrary();}
function makePreview(){
  const text=quoteInput.value.trim();
  if(!text){alert("Please enter a quote or topic first.");return;}
  quoteOverlay.textContent=text;
  characterArt.className="character "+character.value;
  $("sceneCaption").textContent=category.value;
  stage.classList.remove("playing");
}
$("previewBtn").onclick=makePreview;
$("character").onchange=()=>{characterArt.className="character "+character.value;};
$("saveBtn").onclick=()=>{
  const text=$("quickQuote").value.trim();if(!text)return;
  saved.unshift({text,category:"General reminder",date:new Date().toISOString()});
  $("quickQuote").value="";persist();
};
$("playBtn").onclick=()=>{if(!quoteInput.value.trim()){alert("Enter a quote and create a preview first.");return;}stage.classList.add("playing");};
$("stopBtn").onclick=()=>stage.classList.remove("playing");
$("promptBtn").onclick=()=>{
  const q=quoteInput.value.trim();if(!q){alert("Enter a quote or topic first.");return;}
  const prompt=`You are the story and animation director for an Islamic reminder video. Create a respectful 30–60 second vertical video plan based on this input:\n\nQUOTE/TOPIC: ${q}\nCATEGORY: ${category.value}\nCHARACTER: ${character.value==="face"?"2D character with a face":"faceless white stickman"}\nSOURCE PROVIDED BY USER: ${$("source").value||"None"}\n\nReturn: (1) short narration, (2) 5–7 scenes with duration, setting, character action, camera movement and transition, (3) subtitle text per scene, (4) sound ambience suggestions. Do not invent Quran or Hadith references. If the input is not a verified quotation, label it as an original reflection. Keep depictions respectful and do not depict Allah or prophets. Make actions feasible for a simple 2D SVG stickman animation.`;
  const w=window.open("https://claude.ai/new","_blank");
  navigator.clipboard?.writeText(prompt).then(()=>alert("Claude prompt copied. Paste it into Claude Free."),()=>alert(prompt));
};
renderLibrary();
