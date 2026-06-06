/** 
對02 -> 進行優化寫法
    1.  封裝一個函數 myReadFile 來讀取文件內容
    2.  參數: path -> 文件路徑
    3.  返回: promise 對象 (可以直接 .then )
*/

// 封裝
const myReadFile = (path) => {
    const fs = require('fs');
    return new Promise((rsolve, reject) => {    //return 重要!  //promise 可以 return
        fs.readFile(path, (err, data) => {
            if(err) {
                reject(err)
            } else {
                rsolve(data)
            }
        })
    })
}

// 使用
myReadFile('./resource/content.txt')
.then(val => {
    console.log(val.toString())
}, res => {
    console.warn(res)
})

// 跑跑看
// node 04-doPromise.js


// 目前對封裝的想法
    // 用一個 function 包裹住
    // 可以帶參數進去
    // 使用 return 將結果帶出
    // 需要使用時再呼叫