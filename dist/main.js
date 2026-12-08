/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./js/main.js"
/*!********************!*\
  !*** ./js/main.js ***!
  \********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_accordion_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/accordion.js */ \"./js/modules/accordion.js\");\n/* harmony import */ var _modules_dropdown_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/dropdown.js */ \"./js/modules/dropdown.js\");\n/* harmony import */ var _modules_fetch_animais_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/fetch-animais.js */ \"./js/modules/fetch-animais.js\");\n/* harmony import */ var _modules_fetch_btc_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/fetch-btc.js */ \"./js/modules/fetch-btc.js\");\n/* harmony import */ var _modules_funcionamento_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/funcionamento.js */ \"./js/modules/funcionamento.js\");\n/* harmony import */ var _modules_menu_mobile_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/menu-mobile.js */ \"./js/modules/menu-mobile.js\");\n/* harmony import */ var _modules_modal_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/modal.js */ \"./js/modules/modal.js\");\n/* harmony import */ var _modules_scroll_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./modules/scroll.js */ \"./js/modules/scroll.js\");\n/* harmony import */ var _modules_tab_navegacao_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./modules/tab-navegacao.js */ \"./js/modules/tab-navegacao.js\");\n/* harmony import */ var _modules_tooltip_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./modules/tooltip.js */ \"./js/modules/tooltip.js\");\n/* harmony import */ var _modules_slide_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./modules/slide.js */ \"./js/modules/slide.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n(0,_modules_tab_navegacao_js__WEBPACK_IMPORTED_MODULE_8__[\"default\"])();\r\n(0,_modules_accordion_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\r\n_modules_scroll_js__WEBPACK_IMPORTED_MODULE_7__.scroll.smoothScroll();\r\n_modules_scroll_js__WEBPACK_IMPORTED_MODULE_7__.scroll.scrollAnimation();\r\n(0,_modules_modal_js__WEBPACK_IMPORTED_MODULE_6__[\"default\"])();\r\n(0,_modules_tooltip_js__WEBPACK_IMPORTED_MODULE_9__[\"default\"])();\r\n(0,_modules_dropdown_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\r\n(0,_modules_menu_mobile_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])();\r\n(0,_modules_funcionamento_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"])();\r\n(0,_modules_fetch_animais_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\r\n(0,_modules_fetch_btc_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\r\n\r\nconst slide = new _modules_slide_js__WEBPACK_IMPORTED_MODULE_10__.SlideNav(\".slide\", \".wrapper\");\r\nslide.init();\r\nslide.addControl(\".custom-controls\");\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/main.js?\n}");

/***/ },

/***/ "./js/modules/accordion.js"
/*!*********************************!*\
  !*** ./js/modules/accordion.js ***!
  \*********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ accordionNav)\n/* harmony export */ });\nfunction accordionNav() {\r\n  const accordion_list = document.querySelectorAll(\r\n    '[data-anime=\"accordion\"] dt',\r\n  );\r\n\r\n  function accordionAtivo() {\r\n    this.classList.toggle(\"ativo\");\r\n    this.nextElementSibling.classList.toggle(\"ativo\");\r\n  }\r\n\r\n  if (accordion_list.length > 0) {\r\n    accordion_list.forEach((i) => {\r\n      i.addEventListener(\"click\", accordionAtivo);\r\n    });\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/accordion.js?\n}");

/***/ },

/***/ "./js/modules/debounce.js"
/*!********************************!*\
  !*** ./js/modules/debounce.js ***!
  \********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ debounce)\n/* harmony export */ });\nfunction debounce(callback, delay) {\r\n  let timer;\r\n  return (...args) => {\r\n    if (timer) clearTimeout(timer);\r\n    timer = setTimeout(() => {\r\n      callback(...args);\r\n      timer = null;\r\n    }, delay);\r\n  };\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/debounce.js?\n}");

/***/ },

/***/ "./js/modules/dropdown.js"
/*!********************************!*\
  !*** ./js/modules/dropdown.js ***!
  \********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ dropDownMenu)\n/* harmony export */ });\n/* harmony import */ var _outside_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./outside.js */ \"./js/modules/outside.js\");\n\r\n\r\nfunction dropDownMenu() {\r\n  const dropdownMenus = document.querySelectorAll(\"[data-dropdown]\");\r\n  dropdownMenus.forEach((menu) => {\r\n    [\"click\"].forEach((userEvent) => {\r\n      menu.addEventListener(userEvent, handleClick);\r\n    });\r\n  });\r\n\r\n  function handleClick(event) {\r\n    event.preventDefault();\r\n    this.classList.add(\"active\");\r\n    (0,_outside_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(this, [\"touchstart\", \"click\"], () => {\r\n      this.classList.remove(\"active\");\r\n    });\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/dropdown.js?\n}");

/***/ },

/***/ "./js/modules/fetch-animais.js"
/*!*************************************!*\
  !*** ./js/modules/fetch-animais.js ***!
  \*************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ animaisFetch)\n/* harmony export */ });\n/* harmony import */ var _numeros_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./numeros.js */ \"./js/modules/numeros.js\");\n\r\n\r\nfunction animaisFetch() {\r\n  async function fetchApi(url) {\r\n    try {\r\n      const animaisResponse = await fetch(url);\r\n      const animaisJson = await animaisResponse.json();\r\n      const numeroGrid = document.querySelector(\".numeros-grid\");\r\n\r\n      animaisJson.forEach((e) => {\r\n        const div = createAnimais(e);\r\n        numeroGrid.appendChild(div);\r\n      });\r\n      (0,_numeros_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\r\n    } catch (error) {\r\n      console.log(error);\r\n    }\r\n  }\r\n\r\n  function createAnimais(animal) {\r\n    const div = document.createElement(\"div\");\r\n    div.classList.add(\"numero-animal\");\r\n\r\n    div.innerHTML = `<h3>${animal.especie}</h3> <span data-numero>${animal.total}</span>`;\r\n\r\n    return div;\r\n  }\r\n\r\n  fetchApi(\"./animais.json\");\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/fetch-animais.js?\n}");

/***/ },

/***/ "./js/modules/fetch-btc.js"
/*!*********************************!*\
  !*** ./js/modules/fetch-btc.js ***!
  \*********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ btc)\n/* harmony export */ });\nfunction btc() {\r\n  async function fetchBtc() {\r\n    const response = await fetch(\"https:/blockchain.info/ticker\");\r\n    const responseJson = await response.json();\r\n    const preco = document.querySelector(\".btc-preco\");\r\n    preco.innerText = (1000 / responseJson.BRL.sell).toFixed(4);\r\n  }\r\n  try {\r\n    fetchBtc();\r\n  } catch (error) {\r\n    console.log(error);\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/fetch-btc.js?\n}");

/***/ },

/***/ "./js/modules/funcionamento.js"
/*!*************************************!*\
  !*** ./js/modules/funcionamento.js ***!
  \*************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ funcionamento)\n/* harmony export */ });\nfunction funcionamento() {\r\n  const funcionamento = document.querySelector(\"[data-semana]\");\r\n  const dias_semana = funcionamento.dataset.semana.split(\",\").map(Number);\r\n  const horario = funcionamento.dataset.horario.split(\",\").map(Number);\r\n\r\n  const data_agora = new Date();\r\n  const dia_agora = data_agora.getDay();\r\n  const horario_agora = data_agora.getHours();\r\n\r\n  const dia_aberto = dias_semana.includes(dia_agora);\r\n\r\n  const horario_aberto =\r\n    horario_agora >= horario[0] && horario_agora < horario[1];\r\n\r\n  if (dia_aberto && horario_aberto) {\r\n    funcionamento.classList.add(\"aberto\");\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/funcionamento.js?\n}");

/***/ },

/***/ "./js/modules/menu-mobile.js"
/*!***********************************!*\
  !*** ./js/modules/menu-mobile.js ***!
  \***********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ menuMobile)\n/* harmony export */ });\n/* harmony import */ var _outside_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./outside.js */ \"./js/modules/outside.js\");\n\r\n\r\nfunction menuMobile() {\r\n  const button = document.querySelector('[data-menu=\"button\"]');\r\n  const list = document.querySelector('[data-menu=\"list\"]');\r\n  const eventos = [\"touchstart\", \"click\"];\r\n\r\n  function openMenu(event) {\r\n    event.preventDefault();\r\n    list.classList.add(\"ativo\");\r\n    button.classList.add(\"ativo\");\r\n    (0,_outside_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(list, eventos, () => {\r\n      list.classList.remove(\"ativo\");\r\n      button.classList.remove(\"ativo\");\r\n    });\r\n  }\r\n\r\n  eventos.forEach((i) => {\r\n    button.addEventListener(i, openMenu);\r\n  });\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/menu-mobile.js?\n}");

/***/ },

/***/ "./js/modules/modal.js"
/*!*****************************!*\
  !*** ./js/modules/modal.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ modal)\n/* harmony export */ });\nfunction modal() {\r\n  const botaoAbrir = document.querySelector('[data-modal=\"abrir\"]');\r\n  const botaoFechar = document.querySelector('[data-modal=\"fechar\"]');\r\n  const modal = document.querySelector(\".modal-container\");\r\n\r\n  function abrir(event) {\r\n    event.preventDefault();\r\n    modal.classList.add(\"ativo\");\r\n  }\r\n\r\n  function fechar(event) {\r\n    event.preventDefault();\r\n    modal.classList.remove(\"ativo\");\r\n  }\r\n\r\n  function cliqueFora(event) {\r\n    if (event.target === this) {\r\n      fechar(event);\r\n    }\r\n  }\r\n\r\n  if (botaoAbrir && botaoFechar && modal) {\r\n    botaoAbrir.addEventListener(\"click\", abrir);\r\n    botaoFechar.addEventListener(\"click\", fechar);\r\n    modal.addEventListener(\"click\", cliqueFora);\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/modal.js?\n}");

/***/ },

/***/ "./js/modules/numeros.js"
/*!*******************************!*\
  !*** ./js/modules/numeros.js ***!
  \*******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ numeros)\n/* harmony export */ });\nfunction numeros() {\r\n  const numeros = document.querySelectorAll(\"[data-numero]\");\r\n  function animacao() {\r\n    numeros.forEach((i) => {\r\n      const total = +i.innerText;\r\n      const incremento = Math.floor(total / 50);\r\n\r\n      let start = 0;\r\n      const timer = setInterval(() => {\r\n        start = incremento + start;\r\n\r\n        i.innerText = start;\r\n\r\n        if (start > total) {\r\n          i.innerText = total;\r\n          clearInterval(timer);\r\n        }\r\n      }, 25 * Math.random());\r\n    });\r\n  }\r\n\r\n  function handleMutation(mutation) {\r\n    if (mutation[0].target.classList.contains(\"ativo\")) {\r\n      observer.disconnect();\r\n      animacao();\r\n    }\r\n  }\r\n\r\n  const observeTarget = document.querySelector(\".numeros\");\r\n  const observer = new MutationObserver(handleMutation);\r\n\r\n  observer.observe(observeTarget, {\r\n    attributes: true,\r\n  });\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/numeros.js?\n}");

/***/ },

/***/ "./js/modules/outside.js"
/*!*******************************!*\
  !*** ./js/modules/outside.js ***!
  \*******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ outsideClick)\n/* harmony export */ });\nfunction outsideClick(element, events, callback) {\n  const html = document.documentElement;\n  const outside = \"data-outside\";\n\n  if (!element.hasAttribute(outside)) {\n    events.forEach((userEvent) => {\n      setTimeout(() => {\n        html.addEventListener(userEvent, handleOutsideClick);\n      }, 0);\n    });\n    element.setAttribute(outside, \"\");\n  }\n  function handleOutsideClick(event) {\n    if (!element.contains(event.target)) {\n      element.removeAttribute(outside);\n      events.forEach((userEvent) => {\n        html.removeEventListener(userEvent, handleOutsideClick);\n      });\n      callback();\n    }\n  }\n}\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/outside.js?\n}");

/***/ },

/***/ "./js/modules/scroll.js"
/*!******************************!*\
  !*** ./js/modules/scroll.js ***!
  \******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   scroll: () => (/* binding */ scroll)\n/* harmony export */ });\nclass Scroll {\r\n  smoothScroll() {\r\n    const links_internos = document.querySelectorAll(\r\n      '[data-menu=\"suave\"] a[href^=\"#\"]',\r\n    );\r\n\r\n    function scrollSection(event) {\r\n      event.preventDefault();\r\n      const href = event.currentTarget.getAttribute(\"href\");\r\n      const section = document.querySelector(href);\r\n\r\n      section.scrollIntoView({\r\n        behavior: \"smooth\",\r\n        block: \"start\",\r\n      });\r\n    }\r\n\r\n    links_internos.forEach((i) => {\r\n      i.addEventListener(\"click\", scrollSection);\r\n    });\r\n  }\r\n  scrollAnimation() {\r\n    const sections = document.querySelectorAll('[data-anime=\"scroll\"]');\r\n\r\n    function animaScroll() {\r\n      sections.forEach((i) => {\r\n        const topo = i.getBoundingClientRect().top;\r\n        const isSectionVisible = topo - window.innerHeight * 0.6 < 0;\r\n        if (isSectionVisible) {\r\n          i.classList.add(\"ativo\");\r\n        } else if (i.classList.contains(\"ativo\")) {\r\n          i.classList.remove(\"ativo\");\r\n        }\r\n      });\r\n    }\r\n\r\n    animaScroll();\r\n\r\n    window.addEventListener(\"scroll\", animaScroll);\r\n  }\r\n}\r\n\r\nconst scroll = new Scroll();\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/scroll.js?\n}");

/***/ },

/***/ "./js/modules/slide.js"
/*!*****************************!*\
  !*** ./js/modules/slide.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   SlideNav: () => (/* binding */ SlideNav)\n/* harmony export */ });\n/* harmony import */ var _debounce_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./debounce.js */ \"./js/modules/debounce.js\");\n\r\n\r\nclass Slide {\r\n  constructor(slide, wrapper) {\r\n    this.slide = document.querySelector(slide);\r\n    this.wrapper = document.querySelector(wrapper);\r\n    this.dist = { finalPosition: 0, startX: 0, movement: 0 };\r\n    this.ativo = \"ativo\";\r\n    this.changeEvent = new Event(\"changeEvent\");\r\n  }\r\n\r\n  transition(active) {\r\n    this.slide.style.transition = active ? \"transform 0.3s\" : \"\";\r\n  }\r\n\r\n  moveSlide(distX) {\r\n    this.dist.movePosition = distX;\r\n    this.slide.style.transform = `translate3d(${distX}px, 0, 0)`;\r\n  }\r\n\r\n  updatePosition(clientX) {\r\n    this.dist.movement = (this.dist.startX - clientX) * 1.6;\r\n    const result = this.dist.finalPosition - this.dist.movement;\r\n\r\n    const first = this.slideArray[0].position;\r\n    const last = this.slideArray[this.slideArray.length - 1].position;\r\n\r\n    return Math.min(first, Math.max(last, result));\r\n  }\r\n\r\n  onStart(event) {\r\n    let type_movement;\r\n    if (event.type === \"mousedown\") {\r\n      event.preventDefault();\r\n      this.dist.startX = event.clientX;\r\n      type_movement = {\r\n        move: \"mousemove\",\r\n        end: \"mouseup\",\r\n      };\r\n    } else {\r\n      this.dist.startX = event.changedTouches[0].clientX;\r\n      type_movement = {\r\n        move: \"touchmove\",\r\n        end: \"touchend\",\r\n      };\r\n    }\r\n\r\n    document.addEventListener(type_movement.move, this.onMove);\r\n    document.addEventListener(type_movement.end, this.onEnd);\r\n    this.transition(false);\r\n  }\r\n\r\n  onMove(event) {\r\n    const pointerPosition =\r\n      event.type === \"mousemove\"\r\n        ? event.clientX\r\n        : event.changedTouches[0].clientX;\r\n    const final_position = this.updatePosition(pointerPosition);\r\n    this.moveSlide(final_position);\r\n  }\r\n\r\n  onEnd() {\r\n    document.removeEventListener(\"mousemove\", this.onMove);\r\n    document.removeEventListener(\"mouseup\", this.onEnd);\r\n    document.removeEventListener(\"touchmove\", this.onMove);\r\n    document.removeEventListener(\"touchend\", this.onEnd);\r\n\r\n    this.dist.finalPosition = this.dist.movePosition;\r\n    this.transition(true);\r\n    this.changeSlideOnEnd();\r\n  }\r\n\r\n  changeSlideOnEnd() {\r\n    if (this.dist.movement > 120 && this.index.after !== undefined) {\r\n      this.activeAfterSlide();\r\n    } else if (this.dist.movement < -120 && this.index.before !== undefined) {\r\n      this.activeBeforeSlide();\r\n    } else {\r\n      this.changeSlide(this.index.active);\r\n    }\r\n  }\r\n\r\n  addSlideEvents() {\r\n    this.wrapper.addEventListener(\"mousedown\", this.onStart);\r\n    this.wrapper.addEventListener(\"touchstart\", this.onStart);\r\n  }\r\n\r\n  // slide configs\r\n\r\n  slidePosition(slide) {\r\n    const margin = this.wrapper.offsetWidth / 2 - slide.offsetWidth / 2;\r\n    return -(slide.offsetLeft - margin);\r\n  }\r\n\r\n  slidesConfig() {\r\n    this.slideArray = [...this.slide.children].map((element) => {\r\n      const position = this.slidePosition(element);\r\n      return { element, position };\r\n    });\r\n  }\r\n\r\n  slidesIndexNav(index) {\r\n    const last = this.slideArray.length - 1;\r\n    this.index = {\r\n      before: index > 0 ? index - 1 : undefined,\r\n      active: index,\r\n      after: index === last ? undefined : index + 1,\r\n    };\r\n  }\r\n\r\n  changeSlide(index) {\r\n    const active = this.slideArray[index];\r\n    this.moveSlide(active.position);\r\n    this.slidesIndexNav(index);\r\n    this.dist.finalPosition = active.position;\r\n    this.changeActiveClass();\r\n    this.wrapper.dispatchEvent(this.changeEvent);\r\n  }\r\n\r\n  changeActiveClass() {\r\n    this.slideArray.forEach((item) =>\r\n      item.element.classList.remove(this.ativo),\r\n    );\r\n    this.slideArray[this.index.active].element.classList.add(this.ativo);\r\n  }\r\n\r\n  activeBeforeSlide() {\r\n    if (this.index.before !== undefined) {\r\n      this.changeSlide(this.index.before);\r\n    }\r\n  }\r\n\r\n  activeAfterSlide() {\r\n    if (this.index.after !== undefined) {\r\n      this.changeSlide(this.index.after);\r\n    }\r\n  }\r\n\r\n  onResize() {\r\n    setTimeout(() => {\r\n      this.slidesConfig();\r\n      this.changeSlide(this.index.active);\r\n    }, 1000);\r\n  }\r\n\r\n  addResize() {\r\n    window.addEventListener(\"resize\", this.onResize);\r\n  }\r\n\r\n  bindEvents() {\r\n    this.onStart = this.onStart.bind(this);\r\n    this.onMove = this.onMove.bind(this);\r\n    this.onEnd = this.onEnd.bind(this);\r\n    this.activeBeforeSlide = this.activeBeforeSlide.bind(this);\r\n    this.activeAfterSlide = this.activeAfterSlide.bind(this);\r\n    this.onResize = (0,_debounce_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(this.onResize.bind(this), 200);\r\n  }\r\n\r\n  init() {\r\n    this.bindEvents();\r\n    this.transition(true);\r\n    this.addSlideEvents();\r\n    this.slidesConfig();\r\n    this.addResize();\r\n    this.changeSlide(0);\r\n    return this;\r\n  }\r\n}\r\n\r\nclass SlideNav extends Slide {\r\n  constructor(slide, wrapper) {\r\n    super(slide, wrapper);\r\n    this.bindControl();\r\n  }\r\n\r\n  createControl() {\r\n    const control = document.createElement(\"ul\");\r\n    control.dataset.control = \"slide\";\r\n\r\n    this.slideArray.forEach((index) => {\r\n      control.innerHTML += `<li><a href=#slide${index + 1}></a></li> `;\r\n    });\r\n    this.wrapper.appendChild(control);\r\n\r\n    return control;\r\n  }\r\n\r\n  eventControl(item, index) {\r\n    item.addEventListener(\"click\", (event) => {\r\n      event.preventDefault();\r\n      this.changeSlide(index);\r\n    });\r\n    this.wrapper.addEventListener(\"changeEvent\", this.activeControlItem);\r\n  }\r\n\r\n  activeControlItem() {\r\n    this.controlArray.forEach((item) => item.classList.remove(this.ativo));\r\n    this.controlArray[this.index.active].classList.add(this.ativo);\r\n  }\r\n\r\n  addControl(customControl) {\r\n    this.control =\r\n      document.querySelector(customControl) || this.createControl();\r\n    this.controlArray = [...this.control.children];\r\n    this.activeControlItem();\r\n    this.controlArray.forEach(this.eventControl);\r\n  }\r\n\r\n  bindControl() {\r\n    this.eventControl = this.eventControl.bind(this);\r\n    this.activeControlItem = this.activeControlItem.bind(this);\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/slide.js?\n}");

/***/ },

/***/ "./js/modules/tab-navegacao.js"
/*!*************************************!*\
  !*** ./js/modules/tab-navegacao.js ***!
  \*************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ tabNav)\n/* harmony export */ });\nfunction tabNav() {\r\n  const tab_menu = document.querySelectorAll('[data-tab=\"menu\"] li');\r\n  const tab_content = document.querySelectorAll('[data-tab=\"content\"] section');\r\n  tab_content[0].classList.add(\"ativo\");\r\n\r\n  function tabAtiva(index) {\r\n    tab_content.forEach((item) => {\r\n      item.classList.remove(\"ativo\");\r\n    });\r\n    const direcao = tab_content[index].dataset.anime;\r\n    tab_content[index].classList.add(\"ativo\", direcao);\r\n  }\r\n\r\n  if (tab_menu.length > 0 && tab_content.length > 0) {\r\n    tab_menu.forEach((i, index) => {\r\n      i.addEventListener(\"click\", function () {\r\n        tabAtiva(index);\r\n      });\r\n    });\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/tab-navegacao.js?\n}");

/***/ },

/***/ "./js/modules/tooltip.js"
/*!*******************************!*\
  !*** ./js/modules/tooltip.js ***!
  \*******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ tooltip)\n/* harmony export */ });\nfunction tooltip() {\r\n  const tooltips = document.querySelectorAll(\"[data-tooltip]\");\r\n\r\n  tooltips.forEach((i) => {\r\n    i.addEventListener(\"mouseover\", OnMouseOver);\r\n  });\r\n\r\n  function OnMouseOver(event) {\r\n    const tooltipBox = criarToolTip(this);\r\n\r\n    mouse_move.tooltipBox = tooltipBox;\r\n    this.addEventListener(\"mousemove\", mouse_move);\r\n    mouse_leave.element = this;\r\n    mouse_leave.tooltipBox = tooltipBox;\r\n    this.addEventListener(\"mouseleave\", mouse_leave);\r\n  }\r\n\r\n  const mouse_move = {\r\n    handleEvent(event) {\r\n      this.tooltipBox.style.top = event.pageY + 20 + \"px\";\r\n      this.tooltipBox.style.left = event.pageX + 20 + \"px\";\r\n    },\r\n  };\r\n\r\n  const mouse_leave = {\r\n    handleEvent() {\r\n      this.tooltipBox.remove();\r\n      this.element.removeEventListener(\"mouseleave\", mouse_leave);\r\n    },\r\n  };\r\n\r\n  function criarToolTip(element) {\r\n    const tooltip = document.createElement(\"div\");\r\n    const text = element.getAttribute(\"aria-label\");\r\n    tooltip.classList.add(\"tooltip\");\r\n    tooltip.innerText = text;\r\n    document.body.appendChild(tooltip);\r\n    return tooltip;\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://animais-fantasticos/./js/modules/tooltip.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./js/main.js");
/******/ 	
/******/ })()
;