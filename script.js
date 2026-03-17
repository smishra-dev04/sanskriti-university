var cl = document.getElementById("cl");
var navLinks = document.getElementById("navLinks");

cl.addEventListener("click", function () {
  if (navLinks.classList.contains("open")) {
    navLinks.classList.remove("open");
  } else {
    navLinks.classList.add("open");
  }
});

function filterStories(category) {
  var buttons = document.querySelectorAll(".filterbtn");
  buttons.forEach(function (btn) {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");
}

var tFilterBtns = document.querySelectorAll(".t-filter-btn");

tFilterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    tFilterBtns.forEach(function (b) {
      b.classList.remove("active");
    });
    this.classList.add("active");
  });
});
