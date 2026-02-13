// LOADING BAR
let progress = 0;
let bar = document.querySelector(".progress");

let loading = setInterval(() => {
  progress += 5;
  bar.style.width = progress + "%";
  if (progress >= 100) {
    clearInterval(loading);
    document.getElementById("loading").style.display = "none";
    document.getElementById("login").classList.remove("hidden");
  }
}, 120);

// PASSWORD
function checkPass() {
  let pass = document.getElementById("pass").value;
  if (pass === "1472") {
    document.getElementById("login").style.display = "none";
    document.getElementById("main").classList.remove("hidden");
    document.getElementById("radio").play();
    document.getElementById("voice").play();
  } else {
    document.getElementById("error").innerHTML = "CÓDIGO INCORRECTO";
  }
}

// MUSIC
function playMusic() {
  let player = document.getElementById("player");
  let status = document.getElementById("status");
  let secret = document.getElementById("secret");

  player.play();
  status.innerHTML = "OBJETIVO ENAMORADO 💖";

  if (navigator.vibrate) navigator.vibrate([200,100,200]);

  player.onended = () => {
    secret.classList.remove("hidden");
    secret.innerHTML = "Agente Marisol, David está completamente enamorado de ti. Eres su misión favorita ❤️";

    setTimeout(() => {
      document.getElementById("proposal").classList.remove("hidden");
    }, 3000);
  };
}

function pauseMusic() {
  document.getElementById("player").pause();
  document.getElementById("status").innerHTML = "MISIÓN PAUSADA...";
}

// FINAL ACCEPT
function acceptMission() {
  document.getElementById("proposal").innerHTML = `
    <div class="proposalBox">
      <h1 class="glitch big">MISIÓN ACEPTADA</h1>
      <p>David + Marisol = PARA SIEMPRE ❤️</p>
      <p>Gracias por aceptar esta misión.</p>
    </div>
  `;
}

// EASTER EGG
document.body.addEventListener("dblclick", () => {
  alert("COG LOG: David ama a Marisol 💀❤️");
});