
// Open sections one by one
const revealButtons = document.querySelectorAll(".reveal-btn");

revealButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.target;
    const targetSection = document.getElementById(targetId);

    if (!targetSection) return;

    targetSection.hidden = false;
    targetSection.classList.remove("is-visible");

    void targetSection.offsetWidth;
    targetSection.classList.add("is-visible");

    setTimeout(() => {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  });
});

// Back to beginning
const backToTop = document.getElementById("backToTop");

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

