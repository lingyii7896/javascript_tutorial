class myCounter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.template = document.createElement("template");
    this.template.innerHTML = `
			<div class="counter" >
				<b id="addBtn">+</b>
				<b id="count">100</b>
				<b id="minusBtn">-</b>
			</div>
		`;

    this.styles = document.createElement("style");
    this.styles.textContent = `
			:host {
				display: inline-block;
				margin: 10px;
				position: relative;
				overflow: hidden;
				box-shadow: 2px 2px 6px 2px rgba(0, 0, 0, 0.3);
				border: 5px solid #fff;
				border-radius: 20px;
				width: 200px;
				height: 200px;
			}
			.counter {
				box-sizing: border-box;
				width: 200px;
				height: 200px;
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				background-color: var(--bg, darkslategrey);
				color: #fff;
				
				& b {
					font-size: 30px;
					line-height: 1.5;
					margin: 10px auto;
					cursor: pointer;
					position: relative;
					z-index: 2;
				}

				&::before {
					content: "";
					position: absolute;
					display: block;
					margin: auto;
					bottom: 0;
					right: 0;
					top: 0;
					left: 0;
					z-index: 1;
					width: 50px;
					height: 200%;
					background-color: #fff;
					transform-origin: center;
					transform: rotate(45deg)  translateX(-200px);
					animation: moveX 4s infinite ease var(--shinning-delay, 0s);
				}
			}

			@keyframes moveX {
				0% {
					transform: rotate(45deg) translateX(-200px);
				}
				30% {
					transform: rotate(45deg) translateX(200px);
				}
				100% {	
					transform: rotate(45deg) translateX(200px);
				}
			}
		`;

    this.shadowRoot.appendChild(this.template.content.cloneNode(true));
    this.shadowRoot.appendChild(this.styles);
  }

  connectedCallback() {
    this.render();
  }
  render() {
    if (this.textContent)
      this.shadowRoot.querySelector("#count").innerText = this.textContent;

    this.shadowRoot.querySelector("#addBtn").addEventListener("click", () => {
      console.log("@@@");
      this.add();
    });
    this.shadowRoot.querySelector("#minusBtn").addEventListener("click", () => {
      this.minus();
    });
  }
  add() {
    this.shadowRoot.querySelector("#count").innerText =
      parseInt(this.shadowRoot.querySelector("#count").innerText) + 1;
  }
  minus() {
    this.shadowRoot.querySelector("#count").innerText =
      parseInt(this.shadowRoot.querySelector("#count").innerText) - 1;
    this.callParent();
  }
  callParent() {
    this.getRootNode().host.renderCount();
  }
}

export default myCounter;
