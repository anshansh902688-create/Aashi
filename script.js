// script.js

function showMessage(){

  const msg = document.getElementById("loveMessage");

  msg.innerHTML =
  "Aashi ❤️ your smile is magical and the world looks beautiful when you smile ✨";

}

function celebrateLove(){

  const final = document.getElementById("finalText");

  final.innerHTML =
  "Yayyyyy 💖 Aashi promised to stay happy forever 🌸✨";

  createHearts();

}

function createHearts(){

  setInterval(()=>{

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-20px";
    heart.style.fontSize = "35px";
    heart.style.zIndex = "999";
    heart.style.animation = "fall 4s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{
      heart.remove();
    },4000);

  },250);

}

const style = document.createElement("style");

style.innerHTML = `
@keyframes fall{
  to{
    transform:translateY(110vh) rotate(360deg);
    opacity:0;
  }
}
`;

document.head.appendChild(style);