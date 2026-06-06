class TodoItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
                    <style>
                        .item {
                            margin: -15px 10px 15px;
                            padding: 10px;
                            border: 1px solid #ccc;

                            & span {
                                color: #ccc;
                                font-family: arial;
                                font-size: 12px;
                                margin: 0 10px;
                            }
                            & input {
                                display: none;
                                width: calc(100% - 10px);
                                border: 1px solid #ccc;
                                &:focus {
                                    outline: none;
                                    border-color: #888;
                                }
                                margin: 15px 0;
                            }
                            & p {
                                margin: 15px 0;
                            }
                        }
                        .text {
                            margin-right: 10px;
                        }
                    </style>
                    <div class="item">
                        <button class="dele">刪除</button>
                        <button class="edit">編輯</button>
                        <span>${this.getAttribute("todo_id")}</span>
                        <p class="text">${this.getAttribute("text")}</p>
                        <input type="text" value="${this.getAttribute("text")}">
                    </div>
                `;
  }
  connectedCallback() {
    this.shadowRoot.querySelector(".dele").addEventListener("click", () => {
      this.dispatchEvent(new Event("itemRemoved"));
    });
  }
}

export default TodoItem;
