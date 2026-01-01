const skillsItem = document.querySelectorAll(".skills__item");
const burgerBtn = document.querySelector(".header__burger");
const headerNav = document.querySelector(".header__nav");
const mask = document.querySelector(".mask");
const headerLinks = document.querySelectorAll(".header__nav-item");
const body = document.querySelector("body");
const toggleClasses = () => {
  burgerBtn.classList.toggle("active");
  headerNav.classList.toggle("mobile");
  mask.classList.toggle("active");
};

burgerBtn.addEventListener("click", () => {
  toggleClasses();
});
mask.addEventListener("click", (e) => {
  toggleClasses();
  console.log("clicked");
});

headerLinks.forEach((el) => {
  el.addEventListener("click", () => {
    const targetEl = document.querySelector(el.dataset.to);
    targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    toggleClasses();
  });
});

skillsItem.forEach((el) => {
  const progressBar = el.querySelector(".skills__progressbar span");
  const progressBarPercent = el.querySelector(".skills__progressbar-percent");

  progressBar.style.width = progressBarPercent.innerText;
});
