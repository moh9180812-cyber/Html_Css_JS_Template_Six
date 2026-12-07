// Check If There's Local Storage Color Option
let mainColor = localStorage.getItem("color_option");

if (mainColor != null) {
  document.documentElement.style.setProperty("--main-color", mainColor);

  // Check For Active Class
  document.querySelectorAll(".colors-list li").forEach((element) => {
    element.classList.remove("active");

    //   Add Active Class On Element With Data Color === Local Storage Item
    if (element.dataset.color === mainColor) {
      // Add Active Class
      element.classList.add("active");
    }
  });
}
// Show Setting Box
let setting = document.querySelector(".settings-box");

document.querySelector(".settings-box .fa-gear").onclick = function () {
  // Add Fa-Spin Class Name To Icon
  this.classList.toggle("fa-spin");

  // Add Class Name To Setting Box And Remove It
  setting.classList.toggle("open");
};

// Switch Colors
const colorsLi = document.querySelectorAll(".colors-list li");

colorsLi.forEach((li) => {
  // loop On Li
  li.addEventListener("click", (e) => {
    // Set Color On Root
    document.documentElement.style.setProperty(
      "--main-color",
      e.target.dataset.color,
    );

    // Set Color On Local Storage
    localStorage.setItem("color_option", e.target.dataset.color);

    // Remove Active Class From All Childrens
    e.target.parentElement.querySelectorAll(".active").forEach((element) => {
      element.classList.remove("active");
    });

    // Add Active Class On current Element
    e.target.classList.add("active");
  });
});

// Select Landing Page Elements
const landingPage = document.querySelector(".landing-page");

// Get Array Of Images
let imgsArray = [
  "Landing01.jpg",
  "Landing02.jpg",
  "Landing03.jpg",
  "Landing04.jpg",
  "Landing05.jpg",
  "Landing06.jpg",
];

// Change Background Image URL
landingPage.style.backgroundImage = 'url("imgs/Landing03.jpg")';

setInterval(() => {
  // Get Random Number
  let randomNumber = Math.floor(Math.random() * imgsArray.length);

  // Change Background Image URL
  landingPage.style.backgroundImage =
    'url("imgs/' + imgsArray[randomNumber] + '")';
}, 5000);
