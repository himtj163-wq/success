const tips = [
  "Cook the noodles for 2 minutes, drain half the water, then add seasoning for a richer coat.",
  "Drop your egg in during the last 60 seconds and cover the pot for a soft-boiled center.",
  "Sauté onions and fresh pepper in a splash of oil before tossing in the noodles.",
  "Add a pinch of suya spice at the end for instant smoky flavor."
];

const tipBtn = document.getElementById("tipBtn");
const tipOutput = document.getElementById("tipOutput");

tipBtn.addEventListener("click", () => {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  tipOutput.textContent = randomTip;
});
