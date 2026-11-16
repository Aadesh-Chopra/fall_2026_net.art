var body = document.querySelector("body");
var button = document.getElementById("button");

button.addEventListener("click", function () {
  body.classList.toggle("warm");

  if (body.classList.contains("warm")) {
    button.textContent = "yay!! again!!";
  } else {
    button.textContent = "click me :)";
  }
});
