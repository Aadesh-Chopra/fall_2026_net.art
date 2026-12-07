var links = document.querySelectorAll("a");

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function (e) {
    e.preventDefault();
    var where = this.href;
    document.body.classList.add("leaving");
    setTimeout(function () {
      window.location = where;
    }, 700);
  });
}
