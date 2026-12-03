var __defProp = Object.defineProperty,
  __defNormalProp = (a, i, s) =>
    i in a
      ? __defProp(a, i, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: s,
        })
      : (a[i] = s),
  __publicField = (a, i, s) =>
    __defNormalProp(a, typeof i != "symbol" ? i + "" : i, s);
(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const n of document.querySelectorAll('link[rel="modulepreload"]')) o(n);
  new MutationObserver((n) => {
    for (const l of n)
      if (l.type === "childList")
        for (const r of l.addedNodes)
          r.tagName === "LINK" && r.rel === "modulepreload" && o(r);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(n) {
    const l = {};
    return (
      n.integrity && (l.integrity = n.integrity),
      n.referrerPolicy && (l.referrerPolicy = n.referrerPolicy),
      n.crossOrigin === "use-credentials"
        ? (l.credentials = "include")
        : n.crossOrigin === "anonymous"
        ? (l.credentials = "omit")
        : (l.credentials = "same-origin"),
      l
    );
  }
  function o(n) {
    if (n.ep) return;
    n.ep = !0;
    const l = s(n);
    fetch(n.href, l);
  }
})();
const menuButton = document.querySelector("[data-fls-menu]");
const navigation = document.getElementById("site-menu");
const mobileMenu = window.matchMedia("(max-width: 64.06125em)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMenuOpen(open) {
  const root = document.documentElement;
  const padding = open ? window.innerWidth - root.clientWidth : 0;
  document.body.style.paddingRight = padding ? `${padding}px` : "";
  root.toggleAttribute("data-fls-menu-open", open);
  root.toggleAttribute("data-fls-scrolllock", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navigation.inert = mobileMenu.matches && !open;
}

function gotoBlock(selector, accountForHeader = false, offset = 0) {
  const section = document.querySelector(selector);
  if (!section) return;
  if (document.documentElement.hasAttribute("data-fls-menu-open")) {
    setMenuOpen(false);
  }
  const header = document.querySelector(".header");
  const headerHeight = accountForHeader && header ? header.offsetHeight : 0;
  const top = section.getBoundingClientRect().top + window.scrollY - headerHeight - offset;
  window.scrollTo({ top, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

function menuInit() {
  setMenuOpen(false);
  menuButton.addEventListener("click", () => {
    setMenuOpen(!document.documentElement.hasAttribute("data-fls-menu-open"));
  });
  document.addEventListener("click", (event) => {
    if (document.documentElement.hasAttribute("data-fls-menu-open") &&
        !event.target.closest(".header__body")) {
      setMenuOpen(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.documentElement.hasAttribute("data-fls-menu-open")) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  mobileMenu.addEventListener("change", () => setMenuOpen(false));
}
if (menuButton && navigation) menuInit();
class DynamicAdapt {
  constructor() {
    (this.type = "max"), this.init();
  }
  init() {
    (this.objects = []),
      (this.daClassname = "--dynamic"),
      (this.nodes = [...document.querySelectorAll("[data-fls-dynamic]")]),
      this.nodes.forEach((i) => {
        const o = i.dataset.flsDynamic.trim().split(","),
          n = {};
        (n.element = i),
          (n.parent = i.parentNode),
          (n.destinationParent = (o[3] && i.closest(o[3].trim())) || document),
          o[3] && o[3].trim();
        const l = o[0] ? o[0].trim() : null;
        if (l) {
          const r = n.destinationParent.querySelector(l);
          r && (n.destination = r);
        }
        (n.breakpoint = o[1] ? o[1].trim() : "767.98"),
          (n.place = o[2] ? o[2].trim() : "last"),
          (n.index = this.indexInParent(n.parent, n.element)),
          this.objects.push(n);
      }),
      this.arraySort(this.objects),
      (this.mediaQueries = this.objects
        .map(({ breakpoint: i }) => `(${this.type}-width: ${i / 16}em),${i}`)
        .filter((i, s, o) => o.indexOf(i) === s)),
      this.mediaQueries.forEach((i) => {
        const s = i.split(","),
          o = window.matchMedia(s[0]),
          n = s[1],
          l = this.objects.filter(({ breakpoint: r }) => r === n);
        o.addEventListener("change", () => {
          this.mediaHandler(o, l);
        }),
          this.mediaHandler(o, l);
      });
  }
  mediaHandler(i, s) {
    i.matches
      ? s.forEach((o) => {
          o.destination && this.moveTo(o.place, o.element, o.destination);
        })
      : s.forEach(({ parent: o, element: n, index: l }) => {
          n.classList.contains(this.daClassname) && this.moveBack(o, n, l);
        });
  }
  moveTo(i, s, o) {
    s.classList.add(this.daClassname);
    const n = i === "last" || i === "first" ? i : parseInt(i, 10);
    n === "last" || n >= o.children.length
      ? o.append(s)
      : n === "first"
      ? o.prepend(s)
      : o.children[n].before(s);
  }
  moveBack(i, s, o) {
    s.classList.remove(this.daClassname),
      i.children[o] !== void 0 ? i.children[o].before(s) : i.append(s);
  }
  indexInParent(i, s) {
    return [...i.children].indexOf(s);
  }
  arraySort(i) {
    if (this.type === "min")
      i.sort((s, o) =>
        s.breakpoint === o.breakpoint
          ? s.place === o.place
            ? 0
            : s.place === "first" || o.place === "last"
            ? -1
            : s.place === "last" || o.place === "first"
            ? 1
            : 0
          : s.breakpoint - o.breakpoint
      );
    else {
      i.sort((s, o) =>
        s.breakpoint === o.breakpoint
          ? s.place === o.place
            ? 0
            : s.place === "first" || o.place === "last"
            ? 1
            : s.place === "last" || o.place === "first"
            ? -1
            : 0
          : o.breakpoint - s.breakpoint
      );
      return;
    }
  }
}
document.querySelector("[data-fls-dynamic]") &&
  new DynamicAdapt();
function pageNavigation() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-fls-scrollto]");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    const topOffset = Number(link.dataset.flsScrolltoTop) || 0;
    gotoBlock(link.dataset.flsScrollto, link.hasAttribute("data-fls-scrollto-header"), topOffset);
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  });
}
pageNavigation();
class MousePRLX {
  constructor(i, s = null) {
    let o = { init: !0 };
    if (((this.config = Object.assign(o, i)), this.config.init)) {
      const n = document.querySelectorAll("[data-fls-mouse]");
      n.length && this.paralaxMouseInit(n);
    }
  }
  paralaxMouseInit(i) {
    i.forEach((s) => {
      const o = s.closest("[data-fls-mouse-wrapper]"),
        n = s.dataset.flsMouseCx ? +s.dataset.flsMouseCx : 100,
        l = s.dataset.flsMouseCy ? +s.dataset.flsMouseCy : 100,
        r = s.hasAttribute("data-fls-mouse-dxr") ? -1 : 1,
        h = s.hasAttribute("data-fls-mouse-dyr") ? -1 : 1,
        c = s.dataset.prlxA ? +s.dataset.prlxA : 50;
      let d = 0,
        u = 0,
        m = 0,
        f = 0;
      w(), o ? T(o) : T();
      function w() {
        const E = m - d,
          S = f - u;
        (d = d + (E * c) / 1e3),
          (u = u + (S * c) / 1e3),
          (s.style.cssText = `transform: translate3D(${(r * d) / (n / 10)}%,${
            (h * u) / (l / 10)
          }%,0) rotate(0.02deg);`),
          requestAnimationFrame(w);
      }
      function T(E = window) {
        E.addEventListener("mousemove", function (S) {
          const _ = s.getBoundingClientRect().top + window.scrollY;
          if (_ >= window.scrollY || _ + s.offsetHeight >= window.scrollY) {
            const M = window.innerWidth,
              p = window.innerHeight,
              y = S.clientX - M / 2,
              g = S.clientY - p / 2;
            (m = (y / M) * 100), (f = (g / p) * 100);
          }
        });
      }
    });
  }
}
if (!reducedMotion.matches && document.querySelector("[data-fls-mouse]")) {
  new MousePRLX({});
}
function t(a, i, s) {
  return Math.max(a, Math.min(i, s));
}
class Animate {
  advance(i) {
    var s;
    if (!this.isRunning) return;
    let o = !1;
    if (this.lerp)
      (this.value =
        ((n = this.value),
        (l = this.to),
        (r = 60 * this.lerp),
        (h = i),
        (function (c, d, u) {
          return (1 - u) * c + u * d;
        })(n, l, 1 - Math.exp(-r * h)))),
        Math.round(this.value) === this.to &&
          ((this.value = this.to), (o = !0));
    else {
      this.currentTime += i;
      const c = t(0, this.currentTime / this.duration, 1);
      o = c >= 1;
      const d = o ? 1 : this.easing(c);
      this.value = this.from + (this.to - this.from) * d;
    }
    var n, l, r, h;
    (s = this.onUpdate) == null || s.call(this, this.value, o),
      o && this.stop();
  }
  stop() {
    this.isRunning = !1;
  }
  fromTo(
    i,
    s,
    {
      lerp: o = 0.1,
      duration: n = 1,
      easing: l = (c) => c,
      onStart: r,
      onUpdate: h,
    }
  ) {
    (this.from = this.value = i),
      (this.to = s),
      (this.lerp = o),
      (this.duration = n),
      (this.easing = l),
      (this.currentTime = 0),
      (this.isRunning = !0),
      r?.(),
      (this.onUpdate = h);
  }
}
class Dimensions {
  constructor({
    wrapper: i,
    content: s,
    autoResize: o = !0,
    debounce: n = 250,
  } = {}) {
    __publicField(this, "resize", () => {
      this.onWrapperResize(), this.onContentResize();
    }),
      __publicField(this, "onWrapperResize", () => {
        this.wrapper === window
          ? ((this.width = window.innerWidth),
            (this.height = window.innerHeight))
          : ((this.width = this.wrapper.clientWidth),
            (this.height = this.wrapper.clientHeight));
      }),
      __publicField(this, "onContentResize", () => {
        this.wrapper === window
          ? ((this.scrollHeight = this.content.scrollHeight),
            (this.scrollWidth = this.content.scrollWidth))
          : ((this.scrollHeight = this.wrapper.scrollHeight),
            (this.scrollWidth = this.wrapper.scrollWidth));
      }),
      (this.wrapper = i),
      (this.content = s),
      o &&
        ((this.debouncedResize = (function (l, r) {
          let h;
          return function () {
            let c = arguments,
              d = this;
            clearTimeout(h),
              (h = setTimeout(function () {
                l.apply(d, c);
              }, r));
          };
        })(this.resize, n)),
        this.wrapper === window
          ? window.addEventListener("resize", this.debouncedResize, !1)
          : ((this.wrapperResizeObserver = new ResizeObserver(
              this.debouncedResize
            )),
            this.wrapperResizeObserver.observe(this.wrapper)),
        (this.contentResizeObserver = new ResizeObserver(this.debouncedResize)),
        this.contentResizeObserver.observe(this.content)),
      this.resize();
  }
  destroy() {
    var i, s;
    (i = this.wrapperResizeObserver) == null || i.disconnect(),
      (s = this.contentResizeObserver) == null || s.disconnect(),
      window.removeEventListener("resize", this.debouncedResize, !1);
  }
  get limit() {
    return {
      x: this.scrollWidth - this.width,
      y: this.scrollHeight - this.height,
    };
  }
}
class Emitter {
  constructor() {
    this.events = {};
  }
  emit(i, ...s) {
    let o = this.events[i] || [];
    for (let n = 0, l = o.length; n < l; n++) o[n](...s);
  }
  on(i, s) {
    var o;
    return (
      ((o = this.events[i]) != null && o.push(s)) || (this.events[i] = [s]),
      () => {
        var n;
        this.events[i] =
          (n = this.events[i]) == null ? void 0 : n.filter((l) => s !== l);
      }
    );
  }
  off(i, s) {
    var o;
    this.events[i] =
      (o = this.events[i]) == null ? void 0 : o.filter((n) => s !== n);
  }
  destroy() {
    this.events = {};
  }
}
const e = 100 / 6;
class VirtualScroll {
  constructor(i, { wheelMultiplier: s = 1, touchMultiplier: o = 1 }) {
    __publicField(this, "onTouchStart", (n) => {
      const { clientX: l, clientY: r } = n.targetTouches
        ? n.targetTouches[0]
        : n;
      (this.touchStart.x = l),
        (this.touchStart.y = r),
        (this.lastDelta = { x: 0, y: 0 }),
        this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: n });
    }),
      __publicField(this, "onTouchMove", (n) => {
        const { clientX: l, clientY: r } = n.targetTouches
            ? n.targetTouches[0]
            : n,
          h = -(l - this.touchStart.x) * this.touchMultiplier,
          c = -(r - this.touchStart.y) * this.touchMultiplier;
        (this.touchStart.x = l),
          (this.touchStart.y = r),
          (this.lastDelta = { x: h, y: c }),
          this.emitter.emit("scroll", { deltaX: h, deltaY: c, event: n });
      }),
      __publicField(this, "onTouchEnd", (n) => {
        this.emitter.emit("scroll", {
          deltaX: this.lastDelta.x,
          deltaY: this.lastDelta.y,
          event: n,
        });
      }),
      __publicField(this, "onWheel", (n) => {
        let { deltaX: l, deltaY: r, deltaMode: h } = n;
        (l *= h === 1 ? e : h === 2 ? this.windowWidth : 1),
          (r *= h === 1 ? e : h === 2 ? this.windowHeight : 1),
          (l *= this.wheelMultiplier),
          (r *= this.wheelMultiplier),
          this.emitter.emit("scroll", { deltaX: l, deltaY: r, event: n });
      }),
      __publicField(this, "onWindowResize", () => {
        (this.windowWidth = window.innerWidth),
          (this.windowHeight = window.innerHeight);
      }),
      (this.element = i),
      (this.wheelMultiplier = s),
      (this.touchMultiplier = o),
      (this.touchStart = { x: null, y: null }),
      (this.emitter = new Emitter()),
      window.addEventListener("resize", this.onWindowResize, !1),
      this.onWindowResize(),
      this.element.addEventListener("wheel", this.onWheel, { passive: !1 }),
      this.element.addEventListener("touchstart", this.onTouchStart, {
        passive: !1,
      }),
      this.element.addEventListener("touchmove", this.onTouchMove, {
        passive: !1,
      }),
      this.element.addEventListener("touchend", this.onTouchEnd, {
        passive: !1,
      });
  }
  on(i, s) {
    return this.emitter.on(i, s);
  }
  destroy() {
    this.emitter.destroy(),
      window.removeEventListener("resize", this.onWindowResize, !1),
      this.element.removeEventListener("wheel", this.onWheel, { passive: !1 }),
      this.element.removeEventListener("touchstart", this.onTouchStart, {
        passive: !1,
      }),
      this.element.removeEventListener("touchmove", this.onTouchMove, {
        passive: !1,
      }),
      this.element.removeEventListener("touchend", this.onTouchEnd, {
        passive: !1,
      });
  }
}
class Lenis {
  constructor({
    wrapper: i = window,
    content: s = document.documentElement,
    wheelEventsTarget: o = i,
    eventsTarget: n = o,
    smoothWheel: l = !0,
    syncTouch: r = !1,
    syncTouchLerp: h = 0.075,
    touchInertiaMultiplier: c = 35,
    duration: d,
    easing: u = (p) => Math.min(1, 1.001 - Math.pow(2, -10 * p)),
    lerp: m = !d && 0.1,
    infinite: f = !1,
    orientation: w = "vertical",
    gestureOrientation: T = "vertical",
    touchMultiplier: E = 1,
    wheelMultiplier: S = 1,
    autoResize: _ = !0,
    __experimental__naiveDimensions: M = !1,
  } = {}) {
    (this.__isSmooth = !1),
      (this.__isScrolling = !1),
      (this.__isStopped = !1),
      (this.__isLocked = !1),
      (this.onVirtualScroll = ({ deltaX: p, deltaY: y, event: g }) => {
        if (g.ctrlKey) return;
        const L = g.type.includes("touch"),
          H = g.type.includes("wheel");
        if (
          this.options.syncTouch &&
          L &&
          g.type === "touchstart" &&
          !this.isStopped &&
          !this.isLocked
        )
          return void this.reset();
        const W = p === 0 && y === 0,
          N =
            (this.options.gestureOrientation === "vertical" && y === 0) ||
            (this.options.gestureOrientation === "horizontal" && p === 0);
        if (W || N) return;
        let x = g.composedPath();
        if (
          ((x = x.slice(0, x.indexOf(this.rootElement))),
          x.find((v) => {
            var z, k, R, C, A;
            return (
              ((z = v.hasAttribute) === null || z === void 0
                ? void 0
                : z.call(v, "data-lenis-prevent")) ||
              (L &&
                ((k = v.hasAttribute) === null || k === void 0
                  ? void 0
                  : k.call(v, "data-lenis-prevent-touch"))) ||
              (H &&
                ((R = v.hasAttribute) === null || R === void 0
                  ? void 0
                  : R.call(v, "data-lenis-prevent-wheel"))) ||
              (((C = v.classList) === null || C === void 0
                ? void 0
                : C.contains("lenis")) &&
                !(
                  !((A = v.classList) === null || A === void 0) &&
                  A.contains("lenis-stopped")
                ))
            );
          }))
        )
          return;
        if (this.isStopped || this.isLocked) return void g.preventDefault();
        if (
          ((this.isSmooth =
            (this.options.syncTouch && L) || (this.options.smoothWheel && H)),
          !this.isSmooth)
        )
          return (this.isScrolling = !1), void this.animate.stop();
        g.preventDefault();
        let b = y;
        this.options.gestureOrientation === "both"
          ? (b = Math.abs(y) > Math.abs(p) ? y : p)
          : this.options.gestureOrientation === "horizontal" && (b = p);
        const O = L && this.options.syncTouch,
          q = L && g.type === "touchend" && Math.abs(b) > 5;
        q && (b = this.velocity * this.options.touchInertiaMultiplier),
          this.scrollTo(
            this.targetScroll + b,
            Object.assign(
              { programmatic: !1 },
              O
                ? { lerp: q ? this.options.syncTouchLerp : 1 }
                : {
                    lerp: this.options.lerp,
                    duration: this.options.duration,
                    easing: this.options.easing,
                  }
            )
          );
      }),
      (this.onNativeScroll = () => {
        if (!this.__preventNextScrollEvent && !this.isScrolling) {
          const p = this.animatedScroll;
          (this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.velocity = 0),
            (this.direction = Math.sign(this.animatedScroll - p)),
            this.emit();
        }
      }),
      (window.lenisVersion = "1.0.42"),
      (i !== document.documentElement && i !== document.body) || (i = window),
      (this.options = {
        wrapper: i,
        content: s,
        wheelEventsTarget: o,
        eventsTarget: n,
        smoothWheel: l,
        syncTouch: r,
        syncTouchLerp: h,
        touchInertiaMultiplier: c,
        duration: d,
        easing: u,
        lerp: m,
        infinite: f,
        gestureOrientation: T,
        orientation: w,
        touchMultiplier: E,
        wheelMultiplier: S,
        autoResize: _,
        __experimental__naiveDimensions: M,
      }),
      (this.animate = new Animate()),
      (this.emitter = new Emitter()),
      (this.dimensions = new Dimensions({
        wrapper: i,
        content: s,
        autoResize: _,
      })),
      this.toggleClassName("lenis", !0),
      (this.velocity = 0),
      (this.isLocked = !1),
      (this.isStopped = !1),
      (this.isSmooth = r || l),
      (this.isScrolling = !1),
      (this.targetScroll = this.animatedScroll = this.actualScroll),
      this.options.wrapper.addEventListener("scroll", this.onNativeScroll, !1),
      (this.virtualScroll = new VirtualScroll(n, {
        touchMultiplier: E,
        wheelMultiplier: S,
      })),
      this.virtualScroll.on("scroll", this.onVirtualScroll);
  }
  destroy() {
    this.emitter.destroy(),
      this.options.wrapper.removeEventListener(
        "scroll",
        this.onNativeScroll,
        !1
      ),
      this.virtualScroll.destroy(),
      this.dimensions.destroy(),
      this.toggleClassName("lenis", !1),
      this.toggleClassName("lenis-smooth", !1),
      this.toggleClassName("lenis-scrolling", !1),
      this.toggleClassName("lenis-stopped", !1),
      this.toggleClassName("lenis-locked", !1);
  }
  on(i, s) {
    return this.emitter.on(i, s);
  }
  off(i, s) {
    return this.emitter.off(i, s);
  }
  setScroll(i) {
    this.isHorizontal
      ? (this.rootElement.scrollLeft = i)
      : (this.rootElement.scrollTop = i);
  }
  resize() {
    this.dimensions.resize();
  }
  emit() {
    this.emitter.emit("scroll", this);
  }
  reset() {
    (this.isLocked = !1),
      (this.isScrolling = !1),
      (this.animatedScroll = this.targetScroll = this.actualScroll),
      (this.velocity = 0),
      this.animate.stop();
  }
  start() {
    this.isStopped && ((this.isStopped = !1), this.reset());
  }
  stop() {
    this.isStopped ||
      ((this.isStopped = !0), this.animate.stop(), this.reset());
  }
  raf(i) {
    const s = i - (this.time || i);
    (this.time = i), this.animate.advance(0.001 * s);
  }
  scrollTo(
    i,
    {
      offset: s = 0,
      immediate: o = !1,
      lock: n = !1,
      duration: l = this.options.duration,
      easing: r = this.options.easing,
      lerp: h = !l && this.options.lerp,
      onComplete: c,
      force: d = !1,
      programmatic: u = !0,
    } = {}
  ) {
    if ((!this.isStopped && !this.isLocked) || d) {
      if (["top", "left", "start"].includes(i)) i = 0;
      else if (["bottom", "right", "end"].includes(i)) i = this.limit;
      else {
        let m;
        if (
          (typeof i == "string"
            ? (m = document.querySelector(i))
            : i?.nodeType && (m = i),
          m)
        ) {
          if (this.options.wrapper !== window) {
            const w = this.options.wrapper.getBoundingClientRect();
            s -= this.isHorizontal ? w.left : w.top;
          }
          const f = m.getBoundingClientRect();
          i = (this.isHorizontal ? f.left : f.top) + this.animatedScroll;
        }
      }
      if (typeof i == "number") {
        if (
          ((i += s),
          (i = Math.round(i)),
          this.options.infinite
            ? u && (this.targetScroll = this.animatedScroll = this.scroll)
            : (i = t(0, i, this.limit)),
          o)
        )
          return (
            (this.animatedScroll = this.targetScroll = i),
            this.setScroll(this.scroll),
            this.reset(),
            void (c == null || c(this))
          );
        if (!u) {
          if (i === this.targetScroll) return;
          this.targetScroll = i;
        }
        this.animate.fromTo(this.animatedScroll, i, {
          duration: l,
          easing: r,
          lerp: h,
          onStart: () => {
            n && (this.isLocked = !0), (this.isScrolling = !0);
          },
          onUpdate: (m, f) => {
            (this.isScrolling = !0),
              (this.velocity = m - this.animatedScroll),
              (this.direction = Math.sign(this.velocity)),
              (this.animatedScroll = m),
              this.setScroll(this.scroll),
              u && (this.targetScroll = m),
              f || this.emit(),
              f &&
                (this.reset(),
                this.emit(),
                c?.(this),
                (this.__preventNextScrollEvent = !0),
                requestAnimationFrame(() => {
                  delete this.__preventNextScrollEvent;
                }));
          },
        });
      }
    }
  }
  get rootElement() {
    return this.options.wrapper === window
      ? document.documentElement
      : this.options.wrapper;
  }
  get limit() {
    return this.options.__experimental__naiveDimensions
      ? this.isHorizontal
        ? this.rootElement.scrollWidth - this.rootElement.clientWidth
        : this.rootElement.scrollHeight - this.rootElement.clientHeight
      : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
  }
  get isHorizontal() {
    return this.options.orientation === "horizontal";
  }
  get actualScroll() {
    return this.isHorizontal
      ? this.rootElement.scrollLeft
      : this.rootElement.scrollTop;
  }
  get scroll() {
    return this.options.infinite
      ? ((i = this.animatedScroll), (s = this.limit), ((i % s) + s) % s)
      : this.animatedScroll;
    var i, s;
  }
  get progress() {
    return this.limit === 0 ? 1 : this.scroll / this.limit;
  }
  get isSmooth() {
    return this.__isSmooth;
  }
  set isSmooth(i) {
    this.__isSmooth !== i &&
      ((this.__isSmooth = i), this.toggleClassName("lenis-smooth", i));
  }
  get isScrolling() {
    return this.__isScrolling;
  }
  set isScrolling(i) {
    this.__isScrolling !== i &&
      ((this.__isScrolling = i), this.toggleClassName("lenis-scrolling", i));
  }
  get isStopped() {
    return this.__isStopped;
  }
  set isStopped(i) {
    this.__isStopped !== i &&
      ((this.__isStopped = i), this.toggleClassName("lenis-stopped", i));
  }
  get isLocked() {
    return this.__isLocked;
  }
  set isLocked(i) {
    this.__isLocked !== i &&
      ((this.__isLocked = i), this.toggleClassName("lenis-locked", i));
  }
  get className() {
    let i = "lenis";
    return (
      this.isStopped && (i += " lenis-stopped"),
      this.isLocked && (i += " lenis-locked"),
      this.isScrolling && (i += " lenis-scrolling"),
      this.isSmooth && (i += " lenis-smooth"),
      i
    );
  }
  toggleClassName(i, s) {
    this.rootElement.classList.toggle(i, s),
      this.emitter.emit("className change", this);
  }
}
window.addEventListener("load", () => {
  document.documentElement.setAttribute("data-fls-loaded", "");
});
const lenis = new Lenis({
  duration: 0.6,
  easing: (a) => 1 - Math.pow(1 - a, 4),
  smooth: !0,
});
requestAnimationFrame(function updateScroll(time) {
  lenis.raf(time);
  requestAnimationFrame(updateScroll);
});

const particleLayer = document.getElementById("snow");
const compactViewport = window.matchMedia("(max-width: 480px)");

function updateStars() {
  const count = reducedMotion.matches ? 0 : compactViewport.matches ? 10 : 18;
  while (particleLayer.children.length > count) particleLayer.lastElementChild.remove();
  while (particleLayer.children.length < count) {
    const star = document.createElement("span");
    star.className = "snowflake";
    star.textContent = "✦";
    star.style.left = `${Math.random() * 100}%`;
    star.style.fontSize = `${6 + Math.random() * 8}px`;
    star.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
    const duration = 12 + Math.random() * 10;
    star.style.animationDuration = `${duration}s`;
    star.style.animationDelay = `${-Math.random() * duration}s`;
    star.style.opacity = 0.15 + Math.random() * 0.35;
    particleLayer.appendChild(star);
  }
}
if (particleLayer) {
  updateStars();
  compactViewport.addEventListener("change", updateStars);
  reducedMotion.addEventListener("change", updateStars);
}

