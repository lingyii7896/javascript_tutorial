class TodoList extends HTMLElement {
  constructor() {
    super();
    this.items = [
      {
        id: 1,
        text: "買牛奶",
      },
      {
        id: 2,
        text: "買麵包",
      },
      {
        id: 3,
        text: "買蛋",
      },
    ];

    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
          <style>
              #list {
                  padding: 0;
                  margin: 0;
              }
              li {
                  list-style: inside square;
              }
          </style>
          <input id="newItem" type="text" placeholder="新增項目" />
          <button id="add">新增</button>
          <button id="clearAll">刪除全部</button>
          <button id="viewData">查看資料</button>
          <div>總筆數: <b id="listNum">${this.items.length}</b></div>
          <hr>
          <ul id="list"></ul>
        `;
  }
  connectedCallback() {
    this.render();
    this.shadowRoot
      .getElementById("add")
      .addEventListener("click", () =>
        this.addItem(this.shadowRoot.getElementById("newItem").value)
      );
    this.shadowRoot.getElementById("viewData").addEventListener("click", () => {
      console.log(this.items);
    });
  }
  render = () => {
    this.shadowRoot.getElementById("listNum").innerText = this.items.length;

    this.shadowRoot.getElementById("list").innerHTML = `
                ${this.items
                  .map(
                    (item) =>
                      `<li><todo-item text="${item.text}" todo_id="${item.id}"></todo-item></li>`
                  )
                  .join("")}
                `;

    this.shadowRoot.querySelectorAll("todo-item").forEach((item) => {
      item.addEventListener("itemRemoved", () => {
        this.items = this.items.filter(
          (i) => i.id != item.getAttribute("todo_id")
        );
        this.render();
      });
    });

    this.shadowRoot
      .getElementById("clearAll")
      .addEventListener("click", this.delAll);
  };

  addItem = (text) => {
    if (!text) {
      alert("請輸入項目");
    } else {
      this.items = [...this.items, { id: Date.now(), text }];
      this.render();
    }
  };
  delAll = () => {
    this.items = [];
    this.render();
  };
}

export default TodoList;
