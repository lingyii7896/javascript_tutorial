# 可拖曳的元素（HTML5 Drag and Drop API）

如何在 vscode 查看 md 檔:

1. 對 md 檔點擊右鍵
2. 點擊 `Open Preview`

&nbsp;
![intro](./imgs/intro0.png)

## 定義

HTML5 中的 Drag & Drop API 可以讓我們在瀏覽器中做到拖曳元素、排序元素、或者是讓使用者透過拖拉的方式把要上傳的檔案拉到瀏覽器當中。

在學習 HTML5 Drag & Drop API 時，最重要的是去區分 `Drag Source` 和 `Drop Target`，因為它們會需要各自去監聽不同的事件。

![intro](./imgs/intro1.png)

## 介紹

- `Drag Source` 指的是被點擊要拖曳的物件，也就是藍色的圓，通常是一個 element
- `Drop Target` 指的是拖曳的物件被放置的區域，也就是右邊的綠色區域，通常是一個 div container

## 事件

### Drag & Drop 提供的間事件主要包含:

`dragstart`, `drag`, `dragend`, `dragenter`, `dragover`, `dragleave`, `drop`

其中有些是針對 Drag Source 的，有些則是針對 Drop Target 的，整理如下表：

![table](./imgs/table.png)

**包含依序觸發的時間順序**

### dragover

- 有預設事件
- 預設事件是: 禁止 drop
- 因此如果要 drop 時，要阻止他的預設行為

&nbsp;

## 步驟

### 步驟一

```html
<section class="container" id="originContainer">
  <!-- draggable 元素 -->
  <div class="box" draggable="true" id="box"></div>
</section>

<!-- drop 容器 -->
<section class="container" id="dropContainer"></section>
```

### 步驟二

```js
var box = document.getElementById("box");
var originContainer = document.getElementById("originContainer");
var dropContainer = document.getElementById("dropContainer");
```

### 步驟三

```js
//
dropContainer.addEventListener("dragover", function (e) {
  e.preventDefault();
  /**
   * dragover 的預設事件:
   * 不讓你 drop
   */
  console.log("@@@@@@");
});

//
dropContainer.addEventListener("drop", function (e) {
  e.preventDefault();
  dropContainer.appendChild(box);
});
```

&nbsp;

## 補充

### draggable="true"

針對要 draggable 的元素，需要寫下: `draggble="true"` 才會觸發 draggable

&nbsp;

### 什麼是 `preventDefault()`

有些特定的 html 元素，有自己預設的觸發事件 & 處理行為

```
i.e. a 標籤
觸發事件: click
處理行為: 導航頁面到指定連結
```

&nbsp;
阻止預設事件: 阻止該元素原本的預設行為

```
i.e. 阻止 a 標籤點擊之後做跳轉
```
