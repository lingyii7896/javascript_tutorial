var inputer = document.querySelector(".input_wrapper input");
var adder = document.querySelector(".input_wrapper button");
var ul = document.querySelector("ul");

adder.addEventListener("click", function () {
  var fruit = inputer.value;
  if (fruit === "") return alert("請輸入水果名稱");
  inputer.value = "";
  ul.insertAdjacentHTML(
    "beforeend",
    `<li>
      <p>${fruit}</p>
      <button>X</button>
    </li>`
  );
});

ul.addEventListener("click", function (e) {
  //alert("click ul");
  console.log("e.target", e.target);
  //console.log("this", this);

  console.log(e.target.tagName);

  if (e.target.tagName === "LI") {
    var fruit = e.target.querySelector("p").innerText;
    alert(fruit);
  }
  if (e.target.tagName === "P") {
    var fruit = e.target.innerText;
    alert(fruit);
  }
});

// var liArray = document.querySelectorAll("ul > li");
// for (let i = 0; i < liArray.length; i++) {
//   //
//   liArray[i].addEventListener("click", function () {
//     //
//     var fruit = liArray[i].querySelector("p").innerText;
//     alert(fruit);
//   });

//   //
//   liArray[i]
//     .querySelector("button")
//     .addEventListener("click", function (e) {
//       //
//       e.stopPropagation();
//       liArray[i].remove();
//     });
// }
