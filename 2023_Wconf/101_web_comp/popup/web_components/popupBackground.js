class popupBackground extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.template = document.createElement("template");
    this.template.innerHTML = `
			<section class="popup-background" >
			</section>
		`;

    this.styles = document.createElement("style");
    this.styles.textContent = `
			:host {
				position: fixed;
				top: 0;
				left: 0;
				z-index: 10;
				width: 100vw;
				height: 100vh;
				overflow: hidden;
				background-color: rgba(0, 0, 0, 0.5);
			}
      
      .popup-content {
        color: #279c3a;
        text-align: center;
        & h3 {
          font-size: 40px;
          margin: 75px 0 30px;
        }
        & p {
          margin-bottom: 15px;
        }
        & b {
          display: inline-block;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          border: 10px dotted #279c3a;
          animation: blink 10s infinite linear;
        }
      }
      @keyframes blink {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
		`;

    this.popupBody = this.querySelector("popup-body");

    this.shadowRoot.appendChild(this.template.content.cloneNode(true));
    this.shadowRoot.appendChild(this.styles);
  }

  connectedCallback() {
    this.shadowRoot
      .querySelector(".popup-background")
      .appendChild(this.popupBody);
    this.render();
  }
  render() {
    this.addEventListener("click", this.closePopup);
    this.popupBody.addEventListener("popupRemovedViaButton", this.closePopup);
  }

  closePopup = () => {
    this.remove();
  }
}

export default popupBackground;
