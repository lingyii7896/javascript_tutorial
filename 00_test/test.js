// console.log('test.js')

var A = 123

console.log('A', A)

A = 666

console.log('A', A)

A++

console.log('A', A)

A = A + 1

console.log('A', A)

++A

console.log('A', A)


//const
const B = 100
console.log('B', B)

// const 值 無法再被改變
//B = 200
//++B
//B++
//B = B+1
//B += 10
//console.log('B', B)


//let
let C = 12
console.log('C', C)

C += 10
console.log('C', C)

C = 669

let D = 100
var E = 666

console.log('D', D)
console.log('E', E)

if (A === C) {
    console.log('執行以下動作，在對的情況')

    //let D = 1000
    let D = 1000

    //var D = 1200
    console.log('D', D)

    var E = 777
    console.log('E', E)
} else {

    D = 999
    console.log('執行以下動作，在錯的情況')
}

console.log('結束 if else 判斷式')
console.log('D', D)
console.log('E', E)






///------------------------///
const title = document.getElementById('fileTitle')
// console.log('title', title)
// console.log('title.innerText', title.innerText)

title.innerText = '這是我的測試檔案'


// title.addEventListener('click', function() {
//     //alert('我的標題')
//     title.innerText = '這是我的測試檔案'
// })



/** 筆記
 * 
 * 
 * 
 * 
 * 
 */