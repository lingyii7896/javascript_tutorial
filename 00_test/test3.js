
//// -- 基本型別

//1. 數字
123
console.log(123)

//2. 布林
true
console.log(true)

//3. 字串
'測試的字段'
console.log('測試的字段')

//4. null
null
console.log(null)

var x = null; //初始不給值，預設給 null
x = 123;  //在適當的時機賦值

//5. undefined
undefined
console.log(undefined)



//// -- 複合型別

//1. array
let arr = [1, '字串', false, []]
console.log(arr)

//2. object
let obj = {a: 111, b: '字串', c: false}
console.log(obj)



//// -- 函式、函數、function

//
function funcX () {
    console.log('my name is funcX')
}

var funcY = function () {
    console.log('my name is funcY')
}

console.log('funcX', funcX)
console.log('funcY', funcY)


funcY()
funcX()

alert()

//others
// NaN
// console.log(NaN)

// new Date()
// console.log(new Date())