import accordionNav from "./modules/accordion.js";
import dropDownMenu from "./modules/dropdown.js";
import animaisFetch from "./modules/fetch-animais.js";
import btc from "./modules/fetch-btc.js";
import funcionamento from "./modules/funcionamento.js";
import menuMobile from "./modules/menu-mobile.js";
import modal from "./modules/modal.js";
import { scroll } from "./modules/scroll.js";
import tabNav from "./modules/tab-navegacao.js";
import tooltip from "./modules/tooltip.js";
import { SlideNav } from "./modules/slide.js";

tabNav();
accordionNav();
scroll.smoothScroll();
scroll.scrollAnimation();
modal();
tooltip();
dropDownMenu();
menuMobile();
funcionamento();
animaisFetch();
btc();

const slide = new SlideNav(".slide", ".wrapper");
slide.init();
slide.addControl(".custom-controls");
