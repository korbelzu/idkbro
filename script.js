const predictions = [
  "The cat says your next step will be surprisingly lucky, but only after a nap.",
  "The cat predicts: a tiny problem will vanish if you stop chasing it.",
  "The cat sees good news near you, probably where the sunbeam lands.",
  "The cat says trust your instinct. If it feels cozy, it is probably right.",
  "The cat predicts an unexpected message, followed by a very satisfying win.",
  "The cat says the path ahead is soft and warm, but move with confidence.",
  "The cat predicts you should be bold today, then reward yourself with a treat.",
  "The cat says something you worried about is smaller than it looks."
];

const predictBtn = document.getElementById("predictBtn");
const prediction = document.getElementById("prediction");
const oracleCard = document.querySelector(".oracle-card");

function showPrediction() {
  const selectedPrediction = predictions[Math.floor(Math.random() * predictions.length)];

  prediction.textContent = `The calico cat purrs: \"${selectedPrediction}\"`;
  prediction.classList.remove("pop");
  void prediction.offsetWidth;
  prediction.classList.add("pop");
}

predictBtn.addEventListener("click", showPrediction);
oracleCard.addEventListener("click", (event) => {
  if (event.target !== predictBtn) {
    showPrediction();
  }
});