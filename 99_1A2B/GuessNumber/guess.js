// 宣告：出題目
// 創 0~9 array、空的 answer array、a、b
let pool = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
let answer = [];
let a = 0;
let b = 0;
// 對 pool 迭代四次，每次抽離一個數，並推進 answer 中
// 用 pool 長度，去作為隨機數，用隨機數去選擇下一次被抽離的數
for (let i = 0; i < 4; i++) {
  let index = Math.floor(Math.random() * pool.length); // 用長度取隨機數
  answer.push(pool[index]); // 將隨機數對應到 pool 中的值推到 answer
  pool.splice(index, 1); // 將隨機數對應到 pool 中的值從 pool 中移除
};

// 宣告：猜測按鈕
let guessBtn = document.getElementById("btn");  

// 點擊猜測後執行 newGuess 事件
guessBtn.addEventListener("click", newGuess)
// newGuess 內容：抓取 input 的值，將 input 的值新建到紀錄板塊
function newGuess() {
  let userN = document.getElementById("inp").value; // 抓取 input 的值
  
  // 檢查 userN 是否符合規定
  // 若符合則與 answer 比對
  // 將比對結果與 userN 新建到板塊上
  if (check(userN)) {    
  // 與 answer 比對     
  compared(userN);
  console.log(a, b);
  console.log(answer);
  document.getElementById("compared-list").innerHTML += 
    `<div>
    <span class="compared">${a}A${b}B</span>
    <span class="userNum">${userN}</span>
  </div>`; // 新建到紀錄板塊
  } else {
    alert("請輸入四位不重複的數字");
  }
}

// check
function check (userN) {
  if (userN.length === 4) {
    userN = userN.replace(/\s*/g,""); // str.replace() 去除所有空格，回傳一個新的 str

    // 若長度=4 去掉空格後 長度還是4 且 將字串轉數字(parseFloat)後是數值 且 是有限的(非 NaN)    
    if (userN.length === 4 && (!isNaN(parseFloat(userN)) && isFinite(userN))) {
      
      // split('') 轉成 array 且用 sort() 排序
      // 若排序後 當前值與下一個值相等 false 
      let userGuessSort = userN.split('').sort();
      //console.log(userG);
      for (let i = 0; i < userGuessSort.length; i++) {
        if (userGuessSort[i] === userGuessSort[i+1]) {
          //console.log("fales");
          return false;
        }
      }
      return true; 
    } else {
      return false
    }
  } else {
    return false;
  }
}

// compared 內容
// 將 userN 處理後運用 split() 轉為 array
// userN 的 array 去與 answer 的 array 去迭代對比
function compared (userN) {

  let userGuess = userN.split(''); // str.split('') 分隔每一個字符，回傳一個 array
  for (let i = 0; i < userGuess.length; i++) {
    let index = answer.indexOf(userGuess[i])
    if (index != -1) {
      if (userGuess[index] === answer[index]) {
        a++;
      } else {
        b++;
      }
      }     
    }
}



