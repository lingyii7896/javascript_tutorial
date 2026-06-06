//
let pendingTodoList = document.querySelector(
  '.todo-list[data-status="pending"]'
);
let completedTodoList = document.querySelector(
  '.todo-list[data-status="completed"]'
);

function handleInsertTodoDom(todoListDom, todoData) {
  todoListDom.insertAdjacentHTML(
    "beforeend",
    `
      <li class="todo-item" data-task-id="${todoData.key}">
        <nav class="todo-item__actions">
          <button
            class="todo-item__btn"
            data-action="toggle-expand"
          ></button>
          <button class="todo-item__btn" data-action="edit-task"></button>
          <button class="todo-item__btn" data-action="delete-task"></button>
          <button
            class="todo-item__btn"
            data-action="${
              todoData.isDone ? "mark-incomplete" : "mark-complete"
            }"
          ></button>
        </nav>
        <div class="todo-item__content">
          <p class="todo-item__title">${todoData.title}</p>
          <article class="todo-item__detail">
            ${todoData.notes}
          </article>
        </div>
      </li>
        `
  );

  /**
   * 三元運算子：根據 "?" 前面的條件 (轉換成 boolean) 決定其值
   * let a = 123  //a 為 123
   * let b = 999  //b 為 999
   * let c = 1000 > 900 ? 123 : 999  //c 為 123
   * let d = 'abcd' === 'abcde' ? 100 : 777  //d 為 777
   *
   */
}

//
document.addEventListener("DOMContentLoaded", function () {
  axios
    .get(
      "https://todo-test-26825-default-rtdb.asia-southeast1.firebasedatabase.app/todos/.json"
    )
    .then(({ data }) => {
      console.log("data: ", data);

      for (const key in data) {
        console.log(key);
        console.log(data[key]);
        /**
         * x.a  代表要找 x object 裡面的 a 值，就是要找 "a"
         *
         * let a = "id"
         * x[a] 代表要找 x object 裡面的 id 值，a 相當於一個變數
         */

        let todo = data[key];
        todo.key = key;

        if (todo.isDone) {
          handleInsertTodoDom(completedTodoList, todo);
        } else {
          handleInsertTodoDom(pendingTodoList, todo);
        }
      }
    })
    .catch((err) => {
      console.log("err: ", err);
    });
});
