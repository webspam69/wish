// floating hearts & roses
const emojis=["🌹","💖","💕","🌸","💗"];


const declineMessages = [
  "💖 Arre jaan, Accept hi kar lo na 💖",
  "🥹 Itna bhi gussa theek nahi 🥹",
  "😢 Thoda sa pyaar dikha do 😢",
  "😩 Main mana raha hoon na mnn jao jaan 😩",
  "😭 Please na… dil toot jayega 💔"
];

let declineIndex = 0;


for(let i=0;i<30;i++){
    let el=document.createElement("div");
    el.className="floating";
    el.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];
    el.style.left=Math.random()*100+"vw";
    el.style.animationDuration=4+Math.random()*6+"s";
    document.body.appendChild(el);
}

function decline(){
    showPopup(declineMessages[declineIndex]);

    declineIndex = (declineIndex + 1) % declineMessages.length;

    setTimeout(()=>{
    },2200);
}


function accept(){
    switchPage("page1","page2");
}

function nextPage(){
    switchPage("page2","page3");
}

function switchPage(current,next){
    document.getElementById(current).classList.remove("active");
    document.getElementById(next).classList.add("active");
}

const qualities=[
 "Wo apke bina nahi reh payega tum uski jaan ho💖",
 "wo hamesha apka sath rahena chatha ❤️",
 "wo tumhari har feeling samajhne ki koshish karta hai 🥹",
 "Wo tumhe bina wajah bhi special feel karwyega 💕",
 "Wo sirf tumse hi pyaar karta hai 😩",
 "Wo tumhe kabhi chhodna nahi chahta 💖"

];

let qualityIndex=0;

function checkLove(){
    const input=document.getElementById("loveInput").value.trim().toLowerCase();

    if(input==="i love you"){
        switchPage("page3","page4");
    }else{
        showPopup(qualities[qualityIndex]);
        qualityIndex=(qualityIndex+1)%qualities.length;
    }
}

function showPopup(text){
    const popup = document.createElement("div");
    popup.className = "popup";
    popup.innerText = text;
    document.body.appendChild(popup);

    setTimeout(()=>{
        popup.remove();
    },2000);
}

// intro auto transition
setTimeout(()=>{
    const intro = document.getElementById("intro");
    const page1 = document.getElementById("page1");

    if(intro && page1){
        intro.classList.remove("active");
        page1.classList.add("active");
    }
},5500); // 5.5 sec baad Happy Rose Day

window.addEventListener("load", ()=>{
    // ensure only intro visible
    document.querySelectorAll(".page").forEach(p=>{
        p.classList.remove("active");
    });

    document.getElementById("intro").classList.add("active");
});
