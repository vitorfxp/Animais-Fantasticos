import debounce from "./debounce.js";

class Slide {
  constructor(slide, wrapper) {
    this.slide = document.querySelector(slide);
    this.wrapper = document.querySelector(wrapper);
    this.dist = { finalPosition: 0, startX: 0, movement: 0 };
    this.ativo = "ativo";
    this.changeEvent = new Event("changeEvent");
  }

  transition(active) {
    this.slide.style.transition = active ? "transform 0.3s" : "";
  }

  moveSlide(distX) {
    this.dist.movePosition = distX;
    this.slide.style.transform = `translate3d(${distX}px, 0, 0)`;
  }

  updatePosition(clientX) {
    this.dist.movement = (this.dist.startX - clientX) * 1.6;
    const result = this.dist.finalPosition - this.dist.movement;

    const first = this.slideArray[0].position;
    const last = this.slideArray[this.slideArray.length - 1].position;

    return Math.min(first, Math.max(last, result));
  }

  onStart(event) {
    let type_movement;
    if (event.type === "mousedown") {
      event.preventDefault();
      this.dist.startX = event.clientX;
      type_movement = {
        move: "mousemove",
        end: "mouseup",
      };
    } else {
      this.dist.startX = event.changedTouches[0].clientX;
      type_movement = {
        move: "touchmove",
        end: "touchend",
      };
    }

    document.addEventListener(type_movement.move, this.onMove);
    document.addEventListener(type_movement.end, this.onEnd);
    this.transition(false);
  }

  onMove(event) {
    const pointerPosition =
      event.type === "mousemove"
        ? event.clientX
        : event.changedTouches[0].clientX;
    const final_position = this.updatePosition(pointerPosition);
    this.moveSlide(final_position);
  }

  onEnd() {
    document.removeEventListener("mousemove", this.onMove);
    document.removeEventListener("mouseup", this.onEnd);
    document.removeEventListener("touchmove", this.onMove);
    document.removeEventListener("touchend", this.onEnd);

    this.dist.finalPosition = this.dist.movePosition;
    this.transition(true);
    this.changeSlideOnEnd();
  }

  changeSlideOnEnd() {
    if (this.dist.movement > 120 && this.index.after !== undefined) {
      this.activeAfterSlide();
    } else if (this.dist.movement < -120 && this.index.before !== undefined) {
      this.activeBeforeSlide();
    } else {
      this.changeSlide(this.index.active);
    }
  }

  addSlideEvents() {
    this.wrapper.addEventListener("mousedown", this.onStart);
    this.wrapper.addEventListener("touchstart", this.onStart);
  }

  // slide configs

  slidePosition(slide) {
    const margin = this.wrapper.offsetWidth / 2 - slide.offsetWidth / 2;
    return -(slide.offsetLeft - margin);
  }

  slidesConfig() {
    this.slideArray = [...this.slide.children].map((element) => {
      const position = this.slidePosition(element);
      return { element, position };
    });
  }

  slidesIndexNav(index) {
    const last = this.slideArray.length - 1;
    this.index = {
      before: index > 0 ? index - 1 : undefined,
      active: index,
      after: index === last ? undefined : index + 1,
    };
  }

  changeSlide(index) {
    const active = this.slideArray[index];
    this.moveSlide(active.position);
    this.slidesIndexNav(index);
    this.dist.finalPosition = active.position;
    this.changeActiveClass();
    this.wrapper.dispatchEvent(this.changeEvent);
  }

  changeActiveClass() {
    this.slideArray.forEach((item) =>
      item.element.classList.remove(this.ativo),
    );
    this.slideArray[this.index.active].element.classList.add(this.ativo);
  }

  activeBeforeSlide() {
    if (this.index.before !== undefined) {
      this.changeSlide(this.index.before);
    }
  }

  activeAfterSlide() {
    if (this.index.after !== undefined) {
      this.changeSlide(this.index.after);
    }
  }

  onResize() {
    setTimeout(() => {
      this.slidesConfig();
      this.changeSlide(this.index.active);
    }, 1000);
  }

  addResize() {
    window.addEventListener("resize", this.onResize);
  }

  bindEvents() {
    this.onStart = this.onStart.bind(this);
    this.onMove = this.onMove.bind(this);
    this.onEnd = this.onEnd.bind(this);
    this.activeBeforeSlide = this.activeBeforeSlide.bind(this);
    this.activeAfterSlide = this.activeAfterSlide.bind(this);
    this.onResize = debounce(this.onResize.bind(this), 200);
  }

  init() {
    this.bindEvents();
    this.transition(true);
    this.addSlideEvents();
    this.slidesConfig();
    this.addResize();
    this.changeSlide(0);
    return this;
  }
}

export class SlideNav extends Slide {
  constructor(slide, wrapper) {
    super(slide, wrapper);
    this.bindControl();
  }

  createControl() {
    const control = document.createElement("ul");
    control.dataset.control = "slide";

    this.slideArray.forEach((index) => {
      control.innerHTML += `<li><a href=#slide${index + 1}></a></li> `;
    });
    this.wrapper.appendChild(control);

    return control;
  }

  eventControl(item, index) {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      this.changeSlide(index);
    });
    this.wrapper.addEventListener("changeEvent", this.activeControlItem);
  }

  activeControlItem() {
    this.controlArray.forEach((item) => item.classList.remove(this.ativo));
    this.controlArray[this.index.active].classList.add(this.ativo);
  }

  addControl(customControl) {
    this.control =
      document.querySelector(customControl) || this.createControl();
    this.controlArray = [...this.control.children];
    this.activeControlItem();
    this.controlArray.forEach(this.eventControl);
  }

  bindControl() {
    this.eventControl = this.eventControl.bind(this);
    this.activeControlItem = this.activeControlItem.bind(this);
  }
}
