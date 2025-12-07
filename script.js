let main = document.querySelector("#main");
let Cursor = document.querySelector("#cursor");
let Images = document.querySelector("#image");

main.addEventListener("mousemove", function (dets) {
  gsap.to(Cursor, {
    x: dets.clientX,
    y: dets.clientY,
    opacity: 1,
  });
});
Images.addEventListener("mouseenter", function () {
  Cursor.innerHTML = "See More";

  gsap.to(Cursor, {
    scale: 2,
    backgroundColor: "#ffffff98",
    
    
  });
});

Images.addEventListener("mouseleave", function () {
  Cursor.innerHTML = "";
  gsap.to(Cursor, {
    scale: 1,
    opacity: 1,
    backgroundColor: "#fff",
  });
});
