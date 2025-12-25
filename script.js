// Dom

const redbtnELm = document.getElementById("red");
const greenbtnElm = document.getElementById("green");
const bluebtnElm = document.getElementById("blue");
const yellowbtnElm = document.getElementById("yellow");
const purplebtnElm = document.getElementById("purple");
const orangebtnaElm = document.getElementById("orange");

let isRed = false;
let isgreen = false;
let isblue = false;
let isyellow = false;
let ispurple = false;
let isorange = false;

redbtnELm.addEventListener("click", function () {
  if (!isRed) {
    document.body.style.backgroundColor = "red";
    isRed = true;
  } else {
    document.body.style.backgroundColor = "white";
    isRed = false;
  }
});

greenbtnElm.addEventListener("click", function () {
  if (!isgreen) {
    document.body.style.backgroundColor = "green";
    isgreen = true;
  } else {
    document.body.style.backgroundColor = "white";
    isgreen = false;
  }
});

bluebtnElm.addEventListener("click", function () {
  if (!isblue) {
    document.body.style.backgroundColor = "blue";
    isblue = true;
  } else {
    document.body.style.backgroundColor = "white";
    isblue = false;
  }
});

yellowbtnElm.addEventListener("click", function () {
  if (!isyellow) {
    document.body.style.backgroundColor = "yellow";
    isyellow = true;
  } else {
    document.body.style.backgroundColor = "white";
    isyellow = false;
  }
});

purplebtnElm.addEventListener("click", function () {
  if (!ispurple) {
    document.body.style.backgroundColor = "purple";
    ispurple = true;
  } else {
    document.body.style.backgroundColor = "white";
    ispurple = false;
  }
});

orangebtnaElm.addEventListener("click", function () {
  if (!isorange) {
    document.body.style.backgroundColor = "orange";
    isorange = true;
  } else document.body.style.backgroundColor = "white";
  isorange = false;
});
