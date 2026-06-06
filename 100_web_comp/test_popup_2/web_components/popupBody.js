class popupBody extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.template = document.createElement("template");
    this.template.innerHTML = `
			<section class="popup-body" >
        <p class="popup-body--off-wrapper">
          <b class="popup-body--off-btn">×</b>
        </p>
        <slot name="popup-content"></slot>
			</section>
		`;

    this.styles = document.createElement("style");
    this.styles.textContent = `
			:host {
				--x: ${this.getAttribute("x") || 0}px;
				--y: ${this.getAttribute("y") || 0}px;
			}
			.popup-body {
				position: fixed;
				top: 0;
				left: 0;
				bottom: 0;
				right: 0;
				margin: auto;
				z-index: 11;
				width: 1024px;
				height: 688px;
				background-color: #fff;
        border-radius: 15px;

				transform: translate(var(--x), var(--y));
				cursor: grab;

				&:active {
					cursor: grabbing;
				}

        .popup-body--off-wrapper {
          margin: 0;
          padding: 0.5rem 0.7rem;
          text-align: right;
        }
        .popup-body--off-btn {
          cursor: pointer;
          font-size: 40px;
          color: #666;
          &:hover, &:active {
            color: #000;
          }
        }
			}
		`;

    this.shadowRoot.appendChild(this.styles);
    this.shadowRoot.appendChild(this.template.content.cloneNode(true));
  }

  //
  isDragging = false;
  offsetX = 0;
  offsetY = 0;
  movedX = 0;
  movedY = 0;

  //
  integer = (value) => Math.round(value * 10) / 10;

  connectedCallback() {
    this.render();
  }
  render() {
    this.addEventListener("mousedown", this.initDrag);
    this.addEventListener("mousemove", this.doDrag);
    this.addEventListener("mouseup", this.stopDrag);
    this.addEventListener("click", (event) => event.stopPropagation());
    this.shadowRoot
      .querySelector(".popup-body--off-btn")
      .addEventListener("click", () => {
        console.log("popupRemovedViaButton");
        this.dispatchEvent(new Event("popupRemovedViaButton", {
          bubbles: true,
          cancelable: true
        }));
      });
  }
  initDrag = (event) => {
    this.isDragging = true;
    this.offsetX = this.integer(event.clientX - this.movedX);
    this.offsetY = this.integer(event.clientY - this.movedY);
  };
  doDrag = (event) => {
    if (this.isDragging) {
      let x = this.integer(event.clientX - this.offsetX);
      let y = this.integer(event.clientY - this.offsetY);

      this.shadowRoot
        .querySelector(".popup-body")
        .style.setProperty("--x", x + "px");
      this.shadowRoot
        .querySelector(".popup-body")
        .style.setProperty("--y", y + "px");
      this.movedX = x;
      this.movedY = y;
    }
  };
  stopDrag = () => {
    this.isDragging = false;
  };

}

export default popupBody;
