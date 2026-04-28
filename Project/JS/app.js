function goTo(step) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById("screen-" + step).classList.add("active");
}

function pay() {
  goTo(5);

  setTimeout(() => {
    goTo(6);
  }, 2000);
}