/*
    node.js 的 fs模塊
    可以針對計算機的硬盤進行讀寫操作
*/
const fs = require('fs');

//- Promise寫法
///** 
let p = new Promise((rsolve, reject) => {
    fs.readFile('./resource/content.txt', (err, data) => { 
       
        if (err) {
            reject(err)     //if 失敗
        } else {
            rsolve(data)    //if 成功
        }
    
    })
})
p.then( value => {
    console.log(value.toString())
}, reasn => {
    console.log(reasn)
})
//*/

// 切到所在的資料夾後，跑 node看看 => node 02-doPromise.js
//- OK


// 如何改成失敗的情況試試看呢?  // 解開下面註解看看
/** 
let p = new Promise((rsolve, reject) => {
    fs.readFile('./resource/content.tx', (err, data) => {   //這兒! 改寫錯誤檔案名
       
        if (err) {
            reject(err)
        } else {
            rsolve(data)
        }
    
    })
})

p.then( value => {
    console.log(value.toString())
}, reasn => {
    console.log(reasn)
})
*/