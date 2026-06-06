class TodoList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.items = [
      { text: "買牛奶", id: 1 },
      { text: "買麵包", id: 2 },
      { text: "買雞蛋", id: 3 },
    ];
  }

  connectedCallback() {
    this.render();
  }

  addItem(item) {
    this.items.push(item);
    this.render();
  }

  clearAll() {
    this.items = [];
    this.render();
  }

  render() {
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
    <div>總筆數: ${this.items.length}</div>
    <hr>
    <ul id="list">
      ${this.items
        .map(
          (item) =>
            `<li><todo-item text="${item.text}" todo_id="${item.id}"></todo-item></li>`
        )
        .join("")}
    </ul>
  `;

    this.shadowRoot
      .getElementById("add")
      .addEventListener("click", () => {
        const input = this.shadowRoot.getElementById("newItem");
        const text = input.value;
        if (text) {
          this.addItem({
            text,
            id: Date.now(),
          });
          input.value = "";
        }
      });

    this.shadowRoot
      .getElementById("clearAll")
      .addEventListener("click", () => {
        this.clearAll();
      });

    this.shadowRoot
      .getElementById("viewData")
      .addEventListener("click", () => {
        console.log(this.items);
      });

    this.shadowRoot.querySelectorAll("todo-item").forEach((item) => {
      item.addEventListener("itemRemoved", () => {
        this.items = this.items.filter(
          (i) => i.id != item.getAttribute("todo_id")
        );
        this.render();
      });
      item.addEventListener("itemEdited", (event) => {
        //console.log("event.detail", event.detail);
        const { id, text } = event.detail;
        this.items = this.items.map((item) => ({
          ...item,
          text: item.id == id ? text : item.text,
        }));
        this.render();
      });
    });
  }
}

export default TodoList;
