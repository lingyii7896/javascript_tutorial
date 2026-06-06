/**
對04 -> 進行優化寫法
    node.js 中有一個內置的 promise的方法，叫做 promisefy
    promisefy 位在 util 的模塊內
    可以傳入一個 '(err, val) => {}' 參數 (回調函數)，並返回一個 promise
 */

// 引入 fs 模塊
const fs = require('fs')

// 引入 util 模塊
const util = require('util')

// 透過 node內置來達到 想要的封裝
const myReadFile = util.promisify(fs.readFile)

/* 
const myReadFile = (path) => {
    return new Promise((rsolve, reject) => {
        fs.readFile(path, (err, data) => {
            if(err) {
                reject(err)
            } else {
                rsolve(data)
            }
        })
    })
}*/

// 使用
myReadFile('./resource/content.txt')
.then(val => {
    console.log(val.toString())
}, res => {
    console.warn(res)
})

// 跑跑看
// node 05-doPromise.js