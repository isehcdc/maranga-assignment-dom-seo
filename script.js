document.addEventListener("DOMContentLoaded", () => {
  const aboutP = document.getElementById("about-text");
  const playlist = document.getElementById("playlist");

  const changeBtn = document.getElementById("changeTextBtn");
  const addBtn = document.getElementById("addTrackBtn");
  const removeBtn = document.getElementById("removeItemBtn");

  let addedCount = 0;

  changeBtn.addEventListener("click", () => {
    aboutP.textContent =
      "Crank the volume—metal brings the energy, indie rock brings the mood.";
  });

  addBtn.addEventListener("click", () => {
    addedCount += 1;
    const li = document.createElement("li");
    li.textContent = `New Band ${addedCount}: discover a fresh riff or indie gem.`;
    playlist.appendChild(li);
  });

  removeBtn.addEventListener("click", () => {
    const lastLi = playlist.lastElementChild;
    if (lastLi) {
      lastLi.remove();
    } else if (aboutP) {
      aboutP.remove();
    }
  });
});
