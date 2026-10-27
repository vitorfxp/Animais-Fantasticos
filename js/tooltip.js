export default function tooltip() {
  const tooltips = document.querySelectorAll("[data-tooltip]");

  tooltips.forEach((i) => {
    i.addEventListener("mouseover", OnMouseOver);
  });

  function OnMouseOver(event) {
    const tooltipBox = criarToolTip(this);

    mouse_move.tooltipBox = tooltipBox;
    this.addEventListener("mousemove", mouse_move);
    mouse_leave.element = this;
    mouse_leave.tooltipBox = tooltipBox;
    this.addEventListener("mouseleave", mouse_leave);
  }

  const mouse_move = {
    handleEvent(event) {
      this.tooltipBox.style.top = event.pageY + 20 + "px";
      this.tooltipBox.style.left = event.pageX + 20 + "px";
    },
  };

  const mouse_leave = {
    handleEvent() {
      this.tooltipBox.remove();
      this.element.removeEventListener("mouseleave", mouse_leave);
    },
  };

  function criarToolTip(element) {
    const tooltip = document.createElement("div");
    const text = element.getAttribute("aria-label");
    tooltip.classList.add("tooltip");
    tooltip.innerText = text;
    document.body.appendChild(tooltip);
    return tooltip;
  }
}
