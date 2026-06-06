/*
    node.js 的 fs模塊
    可以針對計算機的硬盤進行讀寫操作

    先安裝 node.js 模塊
*/
const fs = require('fs');

//- 一般寫法 
fs.readFile('./resource/content.txt', (err, data) => { 
    // 參1: 目標文件的路徑; 參2: 回調函式
    // (err, data) err: 出現錯誤時的反饋, data: 讀取到的結果

    if(err){
        throw err;
    } else {
        console.log(data)       //<Buffer e6 96 87 e5 ad 97 e6 aa 94>  //須轉型字串
        console.log(data.toString())
    }

})

// 切到所在的資料夾後，跑 node看看 => node 02-noPromise.js
