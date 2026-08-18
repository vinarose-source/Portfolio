const p1 = document.getElementById("p1");
const p2 = document.getElementById("p2");
const p3 = document.getElementById("p3");
const book = document.getElementById("book");

let currentState = 0;

// Turn page forward
function goNext() {
  if (currentState === 0) {
    p1.classList.add("flipped");
    p1.style.zIndex = 1;
    book.style.transform = "translateX(50%)";
    currentState = 1;
  } else if (currentState === 1) {
    p2.classList.add("flipped");
    p2.style.zIndex = 2;
    currentState = 2;
  } else if (currentState === 2) {
    p3.classList.add("flipped");
    p3.style.zIndex = 3;
    currentState = 3;
  }
}

// Turn page backward
function goPrev() {
  if (currentState === 1) {
    p1.classList.remove("flipped");
    p1.style.zIndex = 3;
    book.style.transform = "translateX(0%)";
    currentState = 0;
  } else if (currentState === 2) {
    p2.classList.remove("flipped");
    p2.style.zIndex = 2;
    currentState = 1;
  } else if (currentState === 3) {
    p3.classList.remove("flipped");
    p3.style.zIndex = 1;
    currentState = 2;
  }
}

// Click listener to handle forward/backward flips based on clicked area
document.querySelectorAll(".paper").forEach((paper) => {
  paper.addEventListener("click", (e) => {
    if (paper.classList.contains("flipped")) {
      goPrev();
    } else {
      goNext();
    }
  });
});