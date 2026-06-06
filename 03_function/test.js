console.log('function 介紹')

//// 定義函式

//定義 -- 1.
function funcA() {
    console.log('這是我的函式，名字叫: funcA')
}
//呼叫
funcA()


//定義 -- 2.
var funcB = function () {
    console.log('這是我的函式，名字叫: funcB')
}
//呼叫
funcB()

//定義 -- 3.
var funcC = () => {
    console.log('這是我的函式，名字叫: funcC')      //箭頭函式，先不用
}
//呼叫
funcC()


//// 不命名的情況
var myBtn = document.getElementById('myBtn')
var myPara = document.getElementById('myParagraph')

//click event
myBtn.addEventListener(
    'click', 
    function () {
        console.log('使用者點擊了按鈕--A')
    }
)
myBtn.onclick = function() {        //簡寫，易混淆，先不用
    console.log('使用者點擊了按鈕--B')
}

//mouseenter event
myPara.addEventListener(
    'mouseenter', 
    function() {
        console.log('使用者 hover 了 P 段落--A')
    }
)
myPara.onmouseenter = function() {
    console.log('使用者 hover 了 P 段落--B')
}



