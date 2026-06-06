// 導入mathModule.js
import { add, subtract } from "./math_module.js";

// 使用導入的函數
console.log(add(5, 3)); // 輸出 8
console.log(subtract(5, 3)); // 輸出 2

console.log(window);
document.addEventListener("DOMContentLoaded", function () {
  console.log(document);
});

document.getElementById("testBtn").addEventListener("click", () => {
  console.log(this); // this is undefined
});
