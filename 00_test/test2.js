// 1. 確定有互相連結
// console.log('link success')

// 2. 綁定元素
var title = document.getElementById('fileTitle')

// 3. 確認綁定元素有成功
//console.log('title', title)

// 4. 添加事件聆聽
title.addEventListener('click', function() {

    //debugger

    // 5. 確認添加事件聆聽成功
    console.log('增加點擊事件成功')

    console.log('Z', Z)

    // 6. 正式開始寫內容
    // 6.1 改變 OK，但只有一次
    //title.innerText = '這是我的測試檔案'
    //title.innerText = 'This is my testing file'

    // // 6.2
    if (title.innerText === '這是我的測試檔案') {
        console.log('title --> 應變英文')
        title.innerText = 'This is my testing file'
    } else {
        console.log('title --> 應變中文')
        title.innerText = '這是我的測試檔案'
    }

    //結束
})
