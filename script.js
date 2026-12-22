   let clicks = 0;

   const btn = document.getElementById("btn");
   const msg = document.getElementById("msg");
   const count = document.getElementById("count");
   const canvas = document.getElementById("fx");
   const ctx = canvas.getContext("2d");
   
   const lines = {
    1: "Nothing happend. shocking , i know ;]",
    2 : "still nothing. the button works as intented ( ◡̀  ̫ ◡́) ✧.",
    3 :"you`re really committed to this.",
    4: "okay that one felt diffrent. it wasn't.",
    5: "have you concidered a hobby (ᵕ—ᴗ—)?",
    6: " gng there's no secret here.",
    7: "the button has feelings,uk?",
    8: "you could be drinking water right now ٩(ˋᗣˊ*)و.",
    9: "the button is filing a complaint ( ◡̀  ̫ ◡́).",
    10: "ten clicks are you proud of yourself (ó﹏ò｡).",
    11: "this is getting weird for both of us.",
    12: "i respect the dedication, honestly",
    13: "one more (ig) and something happens (ᵕ⸝⸝• ᴗ •).",
    14: "you thought >-< ?",
    15: "just kidding. nothing.",
   };
   let particles = [];

   function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
   }
   resize ();
   window.addEventListener("resize", resize);

   function burst(x, y) {
    const hue = Math.random() * 360;
    for (let i = 0; i < 60; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 5;
        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 60 + Math.random() * 30,
            hue: hue + Math.random() * 40,
        });
    }
   }
   
   function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(function (p) {
        return p.life > 0;
    });
    particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.life--;
        ctx.fillStyle = "hsla(" + p.hue + ", 100%, 60%, " + Math.min(1, p.life / 30) + ")";
        ctx.fillRect(p.x, p.y, 4, 4);
    });
    requestAnimationFrame(animate);
   }
   animate();

   function fireworks() {
    let shots = 0;
    const timer = setInterval(function () {
        burst ( 
            canvas.width * (0.15 + Math.random() * 0.7),
            canvas.height * (0.1 + Math.random() * 0.4)
        );
        clickSound();
        shots++;
        if (shots > 40) clearInterval(timer);
    }, 260);
   }
const faah = new Audio("faaahhh.mp3");
let audioCtx;
let muted = false;

function clickSound() {
    if (muted) return;
    audioCtx = audioCtx || new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(400 + Math.min(clicks, 30)* 30, t);
    osc.frequency.exponentialRampToValueAtTime(150, t + 0.05);
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);

}
const muteBtn = document.createElement("button");
muteBtn.textContent = "🔊";
muteBtn.style.cssText = "position:fixed; top:10px; right:10px; z-index:10;";
document.body.appendChild(muteBtn);

muteBtn.addEventListener("click", function () {
    muted = !muted;
     faah.muted = muted;
     muteBtn.textContent = muted ? "🔇" : "🔊";
});
   btn.addEventListener("click", function () {
    clicks++;
    clickSound();
    document.title = "stop clicking (" + clicks +")";
    count.textContent = "clicks: " + clicks;

    btn.classList.remove("shake");
    void btn.offsetWidth;
    if (clicks >= 8 && clicks % 2 === 0){
        btn.classList.add("shake");
    }
    if (clicks === 16) {
        msg.textContent = "congratulations! you achieved .... nothing.";
        fireworks();
        faah.currentTime = 0;
        faah.play();
    } else if (lines[clicks]) {
        msg.textContent = lines[clicks];
    } else {
        msg.textContent = clicks % 2 ? "the fireworks were fake. so is this (ó﹏ò｡)" : "still nothing.legend(ᵕ⸝⸝• ᴗ •)";
    }
    if (clicks > 20) {
        btn.style.position = "fixed";
        btn.style.left = Math.random() * (window.innerWidth - btn.offsetWidth) + "px";
         btn.style.top = Math.random() * (window.innerHeight - btn.offsetHeight) + "px";
    }
   });
