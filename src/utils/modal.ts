
var modal = document.getElementById("myModal");
var btn = document.getElementById("myBtn");
var close = document.querySelector<HTMLSpanElement>(".close");

btn.onclick = () => {
  modal.style.display = "block";
}

close!.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
