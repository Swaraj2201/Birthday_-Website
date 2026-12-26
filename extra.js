
// Extra interactions for the extended friendship pages.
const openWhenNotes = {
 sad: ["For a rainy day 🌧️","You do not have to pretend to be okay. Take a breath, drink some water, and remember that one difficult day is not your whole story. You are loved on your bright days and your cloudy ones."],
 miss: ["A little hello 💌","If I could, I would send you a hug through this screen. Until then, look at an old photo, play a favourite song and remember that good people stay close in the ways that matter."],
 doubt: ["Read this twice 🌟","You are capable of more than your worried thoughts are telling you. You have already made it through days you once thought were too hard. Keep going, one small step at a time."],
 laugh: ["Emergency smile kit 😂","Remember the ridiculous things we laugh about? If not, invent a new one. Serious reminder: you are legally required to send me the first meme that makes you laugh."],
 tired: ["Permission to pause ☁️","Rest is not laziness. You do not need to solve everything tonight. Do one gentle thing for yourself, and let tomorrow wait until tomorrow."],
 celebrate: ["THIS IS YOUR MOMENT 🥳","I hope you let yourself enjoy this. You worked for it, you deserve it, and I am cheering for you loudly from wherever I am."]
};
function showOpenWhen(key) {
  const note = openWhenNotes[key]; if (!note) return;
  document.getElementById("openWhenTitle").textContent = note[0];
  document.getElementById("openWhenText").textContent = note[1];
  document.getElementById("openWhenPanel").classList.add("show");
}
function updateBucket() {
  const boxes = [...document.querySelectorAll("#bucketItems input[type=checkbox]")];
  if (!boxes.length) return;
  boxes.forEach(b => b.closest(".bucket-row").classList.toggle("done", b.checked));
  const done = boxes.filter(b => b.checked).length;
  document.getElementById("bucketProgress").style.width = (done / boxes.length * 100) + "%";
  document.getElementById("bucketCount").textContent = `${done} of ${boxes.length} adventures completed`;
  try { localStorage.setItem("bestieBucket", JSON.stringify(boxes.map(b => b.checked))); } catch(e) {}
}
function resetBucket() {
  document.querySelectorAll("#bucketItems input[type=checkbox]").forEach(b => b.checked = false);
  updateBucket();
}
document.addEventListener("DOMContentLoaded", () => {
  const boxes = [...document.querySelectorAll("#bucketItems input[type=checkbox]")];
  if (boxes.length) {
    try { const saved = JSON.parse(localStorage.getItem("bestieBucket") || "[]"); boxes.forEach((b,i) => b.checked = !!saved[i]); } catch(e) {}
    boxes.forEach(b => b.addEventListener("change", updateBucket)); updateBucket();
  }
});
let quizScore = 0, quizAnswered = 0;
function answerQuiz(button, points) {
  const group = button.parentElement;
  if (group.dataset.answered) return;
  group.dataset.answered = "yes";
  group.querySelectorAll("button").forEach(b => b.disabled = true);
  button.classList.add("selected");
  quizScore += points; quizAnswered++;
  if (quizAnswered === 3) {
    const msg = quizScore >= 3 ? "Certified memory-makers! 🏆" : "The best part is that our story is still being written. 💗";
    document.getElementById("quizResult").textContent = `${msg} Friendship points: ${quizScore}/3`;
    if (typeof celebrate === "function") celebrate();
  } else {
    document.getElementById("quizResult").textContent = `${quizAnswered}/3 answered — keep going! 💞`;
  }
}
function resetQuiz() {
  quizScore = 0; quizAnswered = 0;
  document.querySelectorAll("#quizArea .quiz-question").forEach(g => { delete g.dataset.answered; g.querySelectorAll("button").forEach(b => { b.disabled = false; b.classList.remove("selected"); }); });
  document.getElementById("quizResult").textContent = "Choose your answers to reveal your friendship energy 💞";
}
