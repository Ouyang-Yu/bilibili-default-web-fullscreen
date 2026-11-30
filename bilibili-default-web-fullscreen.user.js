// ==UserScript==
// @name         b站默认网页全屏
// @namespace    https://github.com/Ouyang-Yu/bilibili-default-web-fullscreen
// @version      1.1.0
// @author       Ouyang-Yu
// @description  B站播放页默认首屏 100vh 网页全屏，支持直接下滑看评论，隐藏顶栏、低频按钮及视觉干扰元素
// @license      MIT
// @icon         https://www.bilibili.com/favicon.ico
// @homepageURL  https://github.com/Ouyang-Yu/bilibili-default-web-fullscreen
// @supportURL   https://github.com/Ouyang-Yu/bilibili-default-web-fullscreen/issues
// @match        http*://www.bilibili.com/video/*
// @match        http*://www.bilibili.com/bangumi/play/*
// @match        http*://www.bilibili.com/list/*
// @match        http*://www.bilibili.com/festival/*
// @match        http*://www.bilibili.com/cheese/play/*
// @grant        GM_addStyle
// @grant        GM_addValueChangeListener
// @grant        GM_deleteValue
// @grant        GM_deleteValues
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @run-at       document-start
// @compatible   firefox 117+
// @compatible   chrome 120+
// @compatible   edge 120+
// @noframes
// ==/UserScript==

(async function () {
  'use strict';

  const videoCSS = `/* 首屏强制 100vh 播放器，隐藏顶栏，直接下滑看评论 */
:root {
  --layout-padding-input: 30px;
  --navbar-height: 64px;
  --player-height: 100vh !important;
  --player-height-record: 100vh !important;
}

body {
  --layout-padding: min(var(--layout-padding-input), 15vw);
}

#biliMainHeader {
  margin-top: 100vh !important;
  height: 0 !important;
  min-height: 0 !important;
  margin-bottom: 0;
  position: initial;
}

#biliMainHeader > * {
  display: none !important;
}

#playerWrap.player-wrap,
#bilibili-player-wrap {
  position: absolute !important;
  left: 0 !important;
  right: 0 !important;
  top: 0 !important;
  height: 100vh !important;
  padding-right: 0 !important;
  background-color: #000;
  z-index: 100000 !important;
}

#bilibili-player {
  height: 100% !important;
  width: 100% !important;
  box-shadow: none !important;

  .bpx-player-container {
    box-shadow: none;
  }

  .bpx-player-video-info {
    color: hsla(0, 0%, 100%, .9) !important;
    margin-right: 10px;
    width: auto !important;
  }

  .bpx-player-video-btn-dm,
  .bpx-player-dm-setting,
  .bpx-player-dm-switch {
    fill: hsla(0, 0%, 100%, .9) !important;
  }

  .bpx-player-dm-hint>a {
    color: hsla(0, 0%, 100%, .6) !important;
    fill: hsla(0, 0%, 100%, .6) !important;
  }
}

.bpx-player-container:not(:fullscreen) .bpx-player-video-wrap>video {
  max-height: var(--player-height);
}

.bpx-docker:has(>.bpx-player-container[data-screen="mini"]) {
  height: var(--player-height-record);
}

.bpx-player-container:not([data-screen="mini"]) .bpx-player-video-area:has(>.bpx-state-loading) video,
.bpx-player-video-wrap>video:not([src]) {
  height: 100vh;
}

.bpx-player-cmd-dm-wrap { position: absolute; }
.bpx-player-loading-panel-blur { display: flex !important; }
.bpx-player-top-left-title,
.bpx-player-top-left-music,
.bpx-player-top-mask { display: block !important; }
.bpx-player-top-mask { transition-property: none !important; }

/* 隐藏低频按钮与多余弹幕栏 */
.bpx-player-sending-area,
.bpx-player-ctrl-wide,
.bpx-player-ctrl-web {
  display: none;
}

#app {
  width: 100% !important;
  max-width: 100% !important;
}

.video-container-v1,
.left-container,
.main-container,
.playlist-container--left {
  position: static !important;
}

.video-container-v1,
.main-container,
.playlist-container {
  padding: 0 var(--layout-padding) !important;
  max-width: none !important;
  min-width: auto !important;
}

.left-container,
.plp-l,
.playlist-container--left {
  flex: 1;
  width: auto;
}

.plp-r {
  position: sticky !important;
  padding-top: 0 !important;
}

.playlist-container--left,
.bilibili-player-wrap {
  z-index: 1 !important;
}

.main-container {
  width: auto !important;
  box-sizing: border-box;
  display: flex;

  >:nth-last-child(2)[class^=dialogcoin_coin_dialog_mask] { z-index: 100001; }
  >:last-child[class^=navTools_floatNavExp] { z-index: 2 !important; }
}

.special {
  >.special-cover { max-height: var(--player-height); }
  .main-container { margin-top: 0 !important; }
}

.player-left-components { padding-right: 30px !important; }
.toolbar { padding-top: 0; }
#viewbox_report,
.video-info-container { height: auto; }
.video-title { white-space: normal !important; }
#bgm-entry { z-index: 114514 !important; left: 0 !important; }
.note-pc,
.be-settings .sidebar { z-index: 114514 !important; }
.fixed-sidenav-storage { z-index: initial !important; }

.bpx-player-container[data-screen="mini"] {
  right: var(--mini-right, 52px) !important;
  bottom: var(--mini-bottom, 8px) !important;
}

/* ===== 开关样式（由 html[data-wb-*] 控制） ===== */
html[data-wb-mini] {
  .bpx-player-container {
    min-width: 180px;

    &[data-screen="mini"] {
      max-width: var(--mini-width, 320px) !important;
      width: auto !important;
      height: auto !important;

      .bpx-player-video-wrap>video {
        max-height: calc(100vh - 16px - var(--navbar-height));
      }
    }
  }

  .bpx-player-mini-resizer {
    position: absolute;
    left: 0;
    width: 10px;
    height: 100%;
    cursor: ew-resize;
  }
}

html[data-wb-compact] {
  .bpx-player-control-bottom { padding: 0 20px !important; }
  .bpx-player-control-bottom>* { flex: initial !important; }
  .bpx-player-control-bottom-left,
  .bpx-player-control-bottom-right { min-width: auto !important; gap: 8px; }
  .bpx-player-control-bottom-left>.be-video-control-bar-extend { gap: 8px; }
  .bpx-player-control-bottom-center { flex: 1 !important; padding: 0 20px !important; }
  .bpx-player-control-bottom-right>.bpx-player-ctrl-btn:hover { padding: 0; }
  .bpx-player-ctrl-btn { margin: 0 !important; width: fit-content !important; }
  .bpx-player-ctrl-time { width: 130px !important; }
  .bpx-player-ctrl-time-seek { width: 100% !important; padding: 0 !important; left: 0 !important; }
  .bpx-player-ctrl-time-label { text-align: center !important; text-indent: 0 !important; }
  .bpx-player-sending-bar { background-color: transparent !important; max-width: 90% !important; }
  .bpx-player-video-inputbar { max-width: none !important; }
  .bpx-player-video-inputbar-wrap { width: auto; }
}

html[data-wb-show-info] .bpx-player-video-info {
  display: flex !important;
}

html[data-wb-hide-controls] {
  .bpx-player-control-mask,
  .bpx-player-control-top,
  .bpx-player-control-bottom,
  .bpx-player-pbp { opacity: 0 !important; }

  .bpx-player-top-wrap:hover { opacity: 1 !important; }

  .bpx-player-control-wrap:not(:hover) .bpx-player-shadow-progress-area {
    opacity: 1 !important;
    visibility: visible !important;
  }

  .bpx-player-control-wrap:hover {
    .bpx-player-control-mask,
    .bpx-player-control-top,
    .bpx-player-control-bottom,
    .bpx-player-pbp { opacity: 1 !important; }
  }
}

html[data-wb-pause-show] .bpx-player-container.bpx-state-paused {
  .bpx-player-top-wrap,
  .bpx-player-control-top,
  .bpx-player-control-bottom,
  .bpx-player-control-mask {
    opacity: 1 !important;
    visibility: visible !important;
  }

  div.bpx-player-shadow-progress-area { visibility: hidden !important; }

  .bpx-player-pbp {
    bottom: 100% !important;
    margin-bottom: 5px;
    opacity: 1 !important;
    left: 0;
    right: 0;
    width: auto !important;

    .bpx-player-pbp-pin { opacity: 1 !important; }
  }
}`;

  const panelCSS = `#bili-web-fullscreen-panel {
  --wb-bg: var(--Wh0, #FFF);
  --wb-fg: var(--Ga10, #18191C);
  --wb-blue: 0, 174, 236;
  --wb-red: 248, 90, 84;

  position: fixed;
  inset: 0;
  width: fit-content;
  height: fit-content;
  max-width: 80vw;
  max-height: 80vh;
  z-index: 114514;
  padding: 12px;
  border-radius: 10px;
  margin: auto;
  box-sizing: border-box;
  overflow: auto;
  flex-direction: column;
  gap: 10px;
  border: 2px solid rgba(var(--wb-blue), 0.8);
  background: var(--wb-bg);
  color: var(--wb-fg);
  font-size: 16px;
  opacity: 0.94;

  &:popover-open { display: flex; }
  &:hover { opacity: 1; }

  >header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: bold;
    gap: 16px;
  }

  #wb-close {
    padding: 4px 8px;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: var(--wb-fg);
    cursor: pointer;

    &:hover { background: rgb(var(--wb-red)); color: #fff; }
  }

  >fieldset {
    border: none;
    border-radius: 8px;
    padding: 10px;
    margin: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 16px;
    background: rgba(127, 127, 127, 0.1);
  }

  label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
  }

  input[type=checkbox] {
    width: 38px;
    height: 20px;
    border-radius: 20px;
    background: #ccc;
    appearance: none;
    cursor: pointer;
    position: relative;
    transition: .2s;

    &::before {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #fff;
      transition: .2s;
    }

    &:checked {
      background: rgb(var(--wb-blue));
      &::before { transform: translateX(18px); }
    }
  }

  input[type=number] {
    width: 48px;
    padding: 2px 6px;
    border: 1px solid rgb(var(--wb-blue));
    border-radius: 5px;
    background: none;
    color: var(--wb-fg);
  }

  button[data-option] {
    padding: 4px 10px;
    border: 1px solid #C9CCD0;
    border-radius: 5px;
    background: none;
    color: var(--wb-fg);
    cursor: pointer;

    &:hover { border-color: rgb(var(--wb-blue)); }
  }
}`;

  const panelHTML = `<header>
  <span>b站默认网页全屏 选项</span>
  <button id="wb-close" popovertarget="bili-web-fullscreen-panel" title="关闭">✕</button>
</header>
<fieldset>
  <label data-option="左右边距" title="下方评论区左右边距(px)，右键重置"><input type="number" min="0">左右边距</label>
  <label data-option="紧凑控件间距" title="右键重置"><input type="checkbox">紧凑控件间距</label>
  <label data-option="显示观看信息" title="在线人数/弹幕数，右键重置"><input type="checkbox">显示观看信息</label>
  <label data-option="隐藏控件" title="默认隐藏控件区，悬浮显示"><input type="checkbox">隐藏控件</label>
  <label data-option="暂停显示控件" title="暂停时常驻显示控件"><input type="checkbox">暂停显示控件</label>
  <label data-option="小窗样式" title="可拖拽小窗与左侧拉宽"><input type="checkbox">小窗样式</label>
  <label><button data-option="重置小窗位置">重置小窗位置</button></label>
</fieldset>`;

  /* ===== 工具函数 ===== */
  const waitReady = () => new Promise((resolve) => {
    if (document.readyState === "loading") {
      window.addEventListener("DOMContentLoaded", () => resolve(), { once: true });
    } else {
      resolve();
    }
  });

  const waitFor = (getter, retry = 100, interval = 100) => new Promise((resolve, reject) => {
    const first = getter();
    if (first) return resolve(first);
    const id = setInterval(() => {
      const res = getter();
      if (res) {
        clearInterval(id);
        return resolve(res);
      }
      if (--retry <= 0) {
        clearInterval(id);
        return reject(new Error("元素加载超时"));
      }
    }, interval);
  });

  const observeFor = (className, parent, timeout = 10000) => new Promise((resolve, reject) => {
    const elem = parent.getElementsByClassName(className)[0];
    if (elem instanceof HTMLElement) return resolve(elem);
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node instanceof HTMLElement && node.classList.contains(className)) {
            clearTimeout(timer);
            observer.disconnect();
            return resolve(node);
          }
        }
      }
    });
    const timer = timeout > 0 ? setTimeout(() => {
      observer.disconnect();
      reject(new Error(`等待 .${className} 超时`));
    }, timeout) : 0;
    observer.observe(parent, { childList: true });
  });

  const toggleAttr = (attr) => (enable) => document.documentElement.toggleAttribute(attr, Boolean(enable));

  /* ===== 选项定义与立即生效 ===== */
  const options = {
    左右边距: {
      fallback: 30,
      apply: (val) => document.documentElement.style.setProperty("--layout-padding-input", `${val}px`)
    },
    小窗样式: { fallback: true, apply: toggleAttr("data-wb-mini") },
    紧凑控件间距: { fallback: true, apply: toggleAttr("data-wb-compact") },
    暂停显示控件: { fallback: false, apply: toggleAttr("data-wb-pause-show") },
    显示观看信息: { fallback: true, apply: toggleAttr("data-wb-show-info") },
    隐藏控件: { fallback: true, apply: toggleAttr("data-wb-hide-controls") }
  };

  const videoStyle = GM_addStyle(videoCSS);
  for (const [name, opt] of Object.entries(options)) {
    opt.apply(GM_getValue(name, opt.fallback));
    GM_addValueChangeListener(name, (_k, _o, v) => opt.apply(v ?? opt.fallback));
  }

  /* ===== 懒加载设置面板 ===== */
  let panelEl = null;
  let onResetMini = null;

  function ensurePanel() {
    if (panelEl) return panelEl;
    GM_addStyle(panelCSS);
    panelEl = document.createElement("div");
    panelEl.id = "bili-web-fullscreen-panel";
    panelEl.popover = "auto";
    panelEl.innerHTML = panelHTML;
    document.body.appendChild(panelEl);

    for (const [name, opt] of Object.entries(options)) {
      const input = panelEl.querySelector(`label[data-option="${name}"]>input`);
      if (!input) continue;
      const init = GM_getValue(name);
      if (input.type === "checkbox") {
        input.checked = init ?? opt.fallback;
        input.onchange = () => GM_setValue(name, input.checked);
        input.parentElement.oncontextmenu = (e) => {
          e.preventDefault();
          input.checked = opt.fallback;
          GM_deleteValue(name);
        };
      } else if (input.type === "number") {
        input.value = String(init ?? opt.fallback);
        input.oninput = () => {
          if (!input.value) {
            input.value = String(opt.fallback);
            return GM_deleteValue(name);
          }
          const val = Number(input.value);
          if (Number.isInteger(val)) GM_setValue(name, val);
        };
        input.parentElement.oncontextmenu = (e) => {
          e.preventDefault();
          input.value = String(opt.fallback);
          GM_deleteValue(name);
        };
      }
    }

    panelEl.querySelector(`button[data-option="重置小窗位置"]`)?.addEventListener("click", () => {
      GM_deleteValues(["小窗右", "小窗下", "小窗宽度"]);
      onResetMini?.();
    });

    return panelEl;
  }

  GM_registerMenuCommand("选项", () => waitReady().then(() => ensurePanel().showPopover()));

  document.addEventListener("keydown", (ev) => {
    if (!ev.repeat && ev.key === "W" && ev.altKey && ev.shiftKey && !ev.ctrlKey && !ev.metaKey) {
      ev.stopImmediatePropagation();
      ev.stopPropagation();
      if (document.body) ensurePanel().togglePopover();
    }
  });

  /* ===== 播放器初始化 ===== */
  await waitReady();
  const player = document.getElementById("bilibili-player");
  if (!player) {
    videoStyle.remove();
    return;
  }

  const container = await waitFor(() => player.getElementsByClassName("bpx-player-container")[0]);

  if (container.getAttribute("data-screen") !== "mini") {
    container.setAttribute("data-screen", "web");
  }
  container.setAttribute = new Proxy(container.setAttribute.bind(container), {
    apply: (target, thisArg, [name, val]) =>
      target.apply(thisArg, [name, name === "data-screen" && val !== "mini" ? "web" : val])
  });

  /* ===== 方向键自动聚焦（穿透 Shadow DOM + 防跳滚 + 首屏限定上下键） ===== */
  container.tabIndex = -1;
  const isEditable = (ev) => ev.composedPath().some((n) =>
    n instanceof HTMLElement && (n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.tagName === "SELECT" || n.isContentEditable)
  );

  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const isLR = e.key === "ArrowLeft" || e.key === "ArrowRight";
    const isUD = e.key === "ArrowUp" || e.key === "ArrowDown";
    if (!isLR && !isUD) return;
    if (isUD && window.scrollY >= window.innerHeight * 0.5) return;
    if (isEditable(e)) return;

    const active = document.activeElement;
    if (!active || !container.contains(active)) {
      container.focus({ preventScroll: true });
    }
  }, true);

  /* ===== 小窗宽度与位置（rAF 渲染 + mouseup 单次保存） ===== */
  const setVar = (k, v) => container.style.setProperty(k, `${v}px`);
  setVar("--mini-width", GM_getValue("小窗宽度", 320));
  setVar("--mini-right", GM_getValue("小窗右", 52));
  setVar("--mini-bottom", GM_getValue("小窗下", 8));

  GM_addValueChangeListener("小窗宽度", (_k, _o, v) => setVar("--mini-width", v ?? 320));
  GM_addValueChangeListener("小窗右", (_k, _o, v) => setVar("--mini-right", v ?? 52));
  GM_addValueChangeListener("小窗下", (_k, _o, v) => setVar("--mini-bottom", v ?? 8));

  onResetMini = () => {
    setVar("--mini-width", 320);
    setVar("--mini-right", 52);
    setVar("--mini-bottom", 8);
  };

  const miniResizer = document.createElement("div");
  miniResizer.className = "bpx-player-mini-resizer";
  miniResizer.addEventListener("mousedown", (ev) => {
    if (ev.button !== 0) return;
    ev.stopImmediatePropagation();
    ev.preventDefault();
    const rightEdge = container.getBoundingClientRect().right;
    let curW = null, rafId = 0;

    const onMove = (ev2) => {
      curW = Math.round(Math.max(rightEdge - ev2.clientX + 1, 180));
      if (!rafId) rafId = requestAnimationFrame(() => { rafId = 0; setVar("--mini-width", curW); });
    };
    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
      if (curW !== null) { setVar("--mini-width", curW); GM_setValue("小窗宽度", curW); }
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp, { once: true });
  });

  const videoArea = container.getElementsByClassName("bpx-player-video-area")[0];
  if (videoArea instanceof HTMLElement) {
    observeFor("bpx-player-mini-warp", videoArea, 0).then((warp) => {
      warp.appendChild(miniResizer);
      warp.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        const { right, bottom } = warp.getBoundingClientRect();
        const ox = right - ev.clientX, oy = bottom - ev.clientY;
        const winW = window.innerWidth, winH = window.innerHeight;
        let curRt = null, curBt = null, rafId = 0;

        const onMove = (ev2) => {
          curRt = Math.round(Math.max(winW - ev2.clientX - ox, 0));
          curBt = Math.round(Math.max(winH - ev2.clientY - oy, 0));
          if (!rafId) rafId = requestAnimationFrame(() => {
            rafId = 0;
            setVar("--mini-right", curRt);
            setVar("--mini-bottom", curBt);
          });
        };
        const onUp = () => {
          document.removeEventListener("mousemove", onMove);
          if (rafId) cancelAnimationFrame(rafId);
          if (curRt !== null && curBt !== null) {
            setVar("--mini-right", curRt);
            setVar("--mini-bottom", curBt);
            GM_setValue("小窗右", curRt);
            GM_setValue("小窗下", curBt);
          }
        };
        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp, { once: true });
      });
    }).catch(console.error);
  }

  /* ===== 弹幕输入栏移至播放器底部居中 ===== */
  const sendingBar = player.getElementsByClassName("bpx-player-sending-bar")[0];
  const bottomCenter = container.getElementsByClassName("bpx-player-control-bottom-center")[0];
  if (sendingBar instanceof HTMLElement && bottomCenter) {
    const videoInfo = await observeFor("bpx-player-video-info", sendingBar);
    const danmaku = videoInfo.parentElement;
    if (danmaku) {
      bottomCenter.replaceChildren(danmaku);
      document.addEventListener("fullscreenchange", () => {
        if (!document.fullscreenElement && !bottomCenter.contains(danmaku)) {
          bottomCenter.replaceChildren(danmaku);
        }
      });
    }
  }
})();
