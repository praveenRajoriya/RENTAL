document.querySelectorAll(".detail").forEach(input => {
  input.addEventListener("focus", () => {
    input.parentElement.classList.add("focused");
  });
  input.addEventListener("blur", () => {
    input.parentElement.classList.remove("focused");
  });
});
