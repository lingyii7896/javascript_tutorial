import myCounter from "./my_counter.js";
customElements.define("my-counter", myCounter);

class myCounterMaker extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.template = document.createElement("template");
    this.template.innerHTML = `
			<div class="maker" >
				<header class="maker__header">
					<b class="maker__deco">░</b>
					<span>計數器數量總共</span>
					<b class="maker__quantity"></b> 
					<span>個</span>
				</header>
				<div class="maker__bar">
						<b class="maker__deco">░</b>
						<h1>計數器生產器</h1>
						<button id="addCounterBtn">新增</button>
				</div>
				<section class="maker__body">
				</section>
				<footer  class="maker__footer">
					<b class="maker__deco">░</b>
					<span>計數器總分數共</span>
					<p>
					<b class="maker__count"></b> 
					<span>分</span>
					</p>
				</footer>	
			</div>
		`;

    this.styles = document.createElement("style");
    this.styles.textContent = `
			:host {
				--main-color: #022173;
			}
			.maker {
				position: relative;
				box-sizing: border-box;
				border: 5px solid var(--main-color);
				width: 95%;
				height: 95vh;
				margin: 2.5vh auto;
				& * {
					font-family: "SimSun", "NSimSun", "MingLiU", "PMingLiU", serif;
					font-size: 30px;
				}
				.maker__deco {
					padding: 0 30px 0 0;
				}
				.maker__header {
					color: var(--main-color);
					padding: 10px;
					background-color: #fff;
					font-size: 0px;
				}
				.maker__bar {
					display: flex;
					justify-content: flex-start;
					align-items: center;
					padding: 0 5px;
					border: 5px solid var(--main-color);
					background-color: var(--main-color);
					color: #fff;
					& h1 {
						margin: 0;
						padding: 20px 0;
						flex-grow: 1;
					}
					& button {
						padding: 10px 40px;
						margin-right: -10px;
						letter-spacing: 5px;
						font-size: 50px;
						color: var(--main-color);
						background-color: #ddd;
						cursor: pointer;
						&:hover {
							background-color: #ccc;
						}
						&:active {
							background-color: #aaa;
							color: #fff;
						}
					}
				}
				.maker__quantity {
					margin: 0 10px;
				}
				.maker__body {
					box-sizing: border-box;
					padding: 10px;
					padding-right: 0;
					padding-bottom: 120px;
					overflow-y: auto;
					height: calc(100% - 75px - 70px);
				}
				.maker__footer {
					color: var(--main-color);
					font-size: 0px;
					position: absolute;
					bottom: -4px;
					left: -4px;
					z-index: 3;
					width: 262px;
					border: 5px solid var(--main-color);
					padding: 10px;
					background-color: #fff;
					& p {
						text-align: right;
						margin: 10px 0 0;
					}
				}
			}
		`;

    this.shadowRoot.appendChild(this.template.content.cloneNode(true));
    this.shadowRoot.appendChild(this.styles);

    this.counters = this.querySelectorAll("my-counter");
    this.countersArr = [...this.counters];
  }

  connectedCallback() {
    this.render();
    this.renderQuantity();
    this.renderCount();
  }

  render() {
    this.renderBody();
    console.log(this.countersArr);
  }
  renderBody() {
    this.shadowRoot
      .querySelector(".maker__body")
      .insertAdjacentHTML("beforeend", this.innerHTML);

    // this.countersArr.forEach((counter) => {
    //   console.log(counter.shadowRoot.querySelector("#count").innerText * 1);
    // });
  }
  renderCount() {
    this.shadowRoot.querySelector(".maker__count").innerText =
      this.countersArr.reduce((acc, cur) => {
        //console.log(cur.shadowRoot.querySelector("#count").innerText * 1);
        return acc + cur.shadowRoot.querySelector("#count").innerText * 1;
      }, 0);
    // this.querySelectorAll("my-counter").forEach((counter) => {
    //   console.log(counter.shadowRoot.querySelector("#count").innerText * 1);
    // });
    console.log(this.querySelectorAll("my-counter")[0].shadowRoot);
  }
  renderQuantity() {
    this.shadowRoot.querySelector(".maker__quantity").innerText = this.padZero(
      this.countersArr.length
    );
  }
  padZero(num) {
    return num.toString().padStart(2, "0");
  }
  test() {
    alert("test");
  }
}

export default myCounterMaker;
