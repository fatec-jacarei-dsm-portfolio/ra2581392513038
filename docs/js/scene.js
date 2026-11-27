const hero = document.querySelector(".hero-section");
const motionToggle = hero.querySelector(".motion-toggle");
const pauseLabel = motionToggle.textContent;

hero.dataset.motion = "playing";
motionToggle.hidden = false;

motionToggle.addEventListener("click", () => {
  const playing = hero.dataset.motion === "playing";
  hero.dataset.motion = playing ? "paused" : "playing";
  motionToggle.textContent = playing ? motionToggle.dataset.resume : pauseLabel;
});
