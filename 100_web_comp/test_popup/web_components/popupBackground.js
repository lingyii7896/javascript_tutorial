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
