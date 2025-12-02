let slideIndex = 0;

const slides = [
  "assets/img/dessert13.png",
  "assets/img/dessert14.png",
  "assets/img/dessert15.png"
];

function changeSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  document.getElementById("promo-slide").src = slides[slideIndex];
}

setInterval(changeSlide, 2200);
