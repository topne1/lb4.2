"use strict";

const planets = [
  {
    name: "Меркурій",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Mercury_in_true_color.jpg/500px-Mercury_in_true_color.jpg",
    width: 300,
    height: 300,
    alt: "Меркурій, сіра поверхня з кратерами",
    author: "NASA"
  },
  {
    name: "Венера",
    src: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg",
    width: 300,
    height: 300,
    alt: "Венера, вкрита щільними хмарами",
    author: "NASA або Ricardo Nunes"
  },
  {
    name: "Земля",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/500px-The_Earth_seen_from_Apollo_17.jpg",
    width: 300,
    height: 300,
    alt: "Земля, вигляд з корабля «Аполлон-17»",
    author: "NASA"
  },
  {
    name: "Марс",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Mars_Valles_Marineris.jpeg/500px-Mars_Valles_Marineris.jpeg",
    width: 300,
    height: 300,
    alt: "Марс із довгим каньйоном на червоній поверхні",
    author: "NASA / USGS"
  },
  {
    name: "Юпітер",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Jupiter_by_Cassini-Huygens.jpg/500px-Jupiter_by_Cassini-Huygens.jpg",
    width: 300,
    height: 283,
    alt: "Юпітер зі смугами хмар і Великою червоною плямою",
    author: "NASA/JPL/University of Arizona"
  },
  {
    name: "Сатурн",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/500px-Saturn_during_Equinox.jpg",
    width: 300,
    height: 145,
    alt: "Сатурн із широкими кільцями",
    author: "NASA/JPL/Space Science Institute"
  },
  {
    name: "Уран",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Uranus2.jpg/500px-Uranus2.jpg",
    width: 300,
    height: 300,
    alt: "Уран, блідо-блакитна куля",
    author: "NASA/JPL-Caltech"
  },
  {
    name: "Нептун",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Neptune_Full.jpg/500px-Neptune_Full.jpg",
    width: 300,
    height: 300,
    alt: "Нептун, насичено-синя куля з темною плямою",
    author: "NASA"
  }
];

const gallery = document.getElementById("gallery");
const selectedName = document.getElementById("selected-name");
const upButton = document.getElementById("up-button");
const downButton = document.getElementById("down-button");
const settingsForm = document.getElementById("settings-form");
const widthInput = document.getElementById("width-input");
const heightInput = document.getElementById("height-input");
const borderInput = document.getElementById("border-input");
const altInput = document.getElementById("alt-input");
const settingsError = document.getElementById("settings-error");

let selectedItem = null;

function createItem(planet) {
  const item = document.createElement("li");
  item.className = "gallery-item";
  item.dataset.name = planet.name;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "photo-button";
  button.setAttribute("aria-pressed", "false");

  const image = document.createElement("img");
  image.src = planet.src;
  image.alt = planet.alt;
  image.style.width = planet.width + "px";
  image.style.height = planet.height + "px";
  image.style.borderWidth = "0px";

  const caption = document.createElement("span");
  caption.className = "caption";
  caption.textContent = planet.name + ". Фото: " + planet.author;

  button.append(image, caption);
  button.addEventListener("click", function () {
    selectItem(item);
  });

  item.appendChild(button);
  return item;
}

function selectItem(item) {
  if (selectedItem) {
    selectedItem.classList.remove("selected");
    selectedItem.querySelector("button").setAttribute("aria-pressed", "false");
  }

  selectedItem = item;
  selectedItem.classList.add("selected");
  selectedItem.querySelector("button").setAttribute("aria-pressed", "true");

  const image = selectedItem.querySelector("img");
  widthInput.value = parseInt(image.style.width, 10);
  heightInput.value = parseInt(image.style.height, 10);
  borderInput.value = parseInt(image.style.borderWidth, 10);
  altInput.value = image.alt;
  settingsError.textContent = "";

  updatePosition();
}

function updatePosition() {
  const position = Array.from(gallery.children).indexOf(selectedItem) + 1;
  selectedName.textContent = selectedItem.dataset.name + ", місце " + position;
  upButton.disabled = selectedItem.previousElementSibling === null;
  downButton.disabled = selectedItem.nextElementSibling === null;
}

function moveUp() {
  const previous = selectedItem.previousElementSibling;
  if (previous) {
    gallery.insertBefore(selectedItem, previous);
    afterMove();
  }
}

function moveDown() {
  const next = selectedItem.nextElementSibling;
  if (next) {
    gallery.insertBefore(next, selectedItem);
    afterMove();
  }
}

function afterMove() {
  updatePosition();
  selectedItem.scrollIntoView({ block: "center" });
}

function isValid(input) {
  const value = Number(input.value);
  return input.value !== "" &&
    Number.isInteger(value) &&
    value >= Number(input.min) &&
    value <= Number(input.max);
}

upButton.addEventListener("click", moveUp);
downButton.addEventListener("click", moveDown);

settingsForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!isValid(widthInput) || !isValid(heightInput) || !isValid(borderInput)) {
    settingsError.textContent = "Введіть цілі числа в указаних межах.";
    return;
  }

  settingsError.textContent = "";
  const image = selectedItem.querySelector("img");
  image.style.width = widthInput.value + "px";
  image.style.height = heightInput.value + "px";
  image.style.borderWidth = borderInput.value + "px";
  image.alt = altInput.value;
});

planets.forEach(function (planet) {
  gallery.appendChild(createItem(planet));
});

selectItem(gallery.firstElementChild);
