const colorInput = document.getElementById("colorInput");
const colorCode = document.getElementById("colorCode");
const copyButton = document.getElementById("copyButton");
const ComplementaryContainer = document.getElementById(
  "ComplementaryContainer"
);

const SaveColorButton = document.getElementById("SaveColorButton");

const favoritesContainer = document.getElementById("favoritesContainer");

colorInput.addEventListener("input", () => {
  const selectedColor = colorInput.value;
  //console.log(selectedColor)
  updateColorDisplay(selectedColor);
  showComplementoryColor(selectedColor);
});

function updateColorDisplay(color) {
  colorCode.textContent = color;
  colorCode.style.color = color;
}

function showComplementoryColor(color) {
  const complementoryColors = getComplementorycolor(color);
  ComplementaryContainer.innerHTML = "";

  complementoryColors.forEach((compColor) => {
    const colorBox = document.createElement("div");
    colorBox.classList.add("colorInput");
    colorBox.style.backgroundColor = compColor;
    ComplementaryContainer.appendChild(colorBox);
  });
}

function getComplementorycolor(color) {
  const base = parseInt(color.slice(1), 16);
  const compliment = (0xffffff ^ base).toString(16).padStart(6, "0");
  return [`#${compliment}`];
}

copyButton.addEventListener("click", () => {
  navigator.clipboard
    .writeText(colorCode.textContent)
    .then(() => alert("Color Code Copied"))
    .catch((err) => console.error("Failed to copy"), err);
});

SaveColorButton.addEventListener("click", () => {
  const color = colorCode.textContent;
  const complementoryColors = getComplementorycolor(color);
  complementoryColors.forEach((compcolor) => addFavouriteColor(compcolor));

  addFavouriteColor(color);
});

function addFavouriteColor(color) {
  const colorBox = document.createElement("div");
  colorBox.classList.add("colorInput");
  colorBox.style.backgroundColor = color;
  colorBox.title = color;
  favoritesContainer.appendChild(colorBox);
}
