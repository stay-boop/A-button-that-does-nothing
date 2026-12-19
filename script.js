   let clicks = 0;

   const btn = document.getElementById("btn");
   const msg = document.getElementById("msg");
   const count = document.getElementById("count");
   const canvas = document.getElementById("canvas");
   const ctx = canvas.getContent("2d");
   
   const lines = {
    1: "Nothing happend. shocking , i know ;]",
    2 : "still noothing. the button works as intented ( ◡̀  ̫ ◡́) ✧.",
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
    14:" you thought >-< ?",
    15: " just kidding. nothing.",
   };
   let particles = [];

   function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
   }
   resize ();
   window.addEventListener("resize", resize)

