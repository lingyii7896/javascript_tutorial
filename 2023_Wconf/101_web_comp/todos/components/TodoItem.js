class TodoItem extends HTMLElement {
    static get observedAttributes() {
      return ["text"];
    }
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.editStatus = false;
    }

    render() {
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

      this.shadowRoot
        .querySelector(".dele")
        .addEventListener("click", () => {
          //this.remove();
          this.dispatchEvent(new Event("itemRemoved"));
        });

      this.shadowRoot
        .querySelector(".edit")
        .addEventListener("click", () => {
          this.edit();
        });
    }

    edit() {
      this.editStatus = !this.editStatus;

      if (this.editStatus) {
        this.shadowRoot.querySelector("p").style.display = "none";
        this.shadowRoot.querySelector("input").style.display = "block";
      } else {
        this.setAttribute(
          "text",
          this.shadowRoot.querySelector("input").value
        );
        this.shadowRoot.querySelector("p").style.display = "block";
        this.shadowRoot.querySelector("input").style.display = "none";
      }
    }

    connectedCallback() {
      this.render();
    }

    attributeChangedCallback(attr, oldVal, newVal) {
      console.log(attr, oldVal, newVal);
      if (attr !== "text") return;
      if (!oldVal) return;
      if (oldVal === newVal) return;

      this.dispatchEvent(
        new CustomEvent("itemEdited", {
          detail: { text: newVal, id: this.getAttribute("todo_id") },
        })
      );
    }
  }

export default TodoItem;
