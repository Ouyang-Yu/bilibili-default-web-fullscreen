// ==UserScript==
// @name         b站默认网页全屏
// @namespace    https://github.com/Ouyang-Yu/bilibili-default-web-fullscreen
// @version      1.0.0
// @author       Ouyang-Yu
// @description  B站播放页默认首屏 100vh 网页全屏，支持直接下滑看评论，隐藏顶栏、低频按钮及视觉干扰元素
// @license      MIT
// @icon         https://www.bilibili.com/favicon.ico
// @homepageURL  https://github.com/Ouyang-Yu/bilibili-default-web-fullscreen
// @supportURL   https://github.com/Ouyang-Yu/bilibili-default-web-fullscreen/issues
// @match        http*://*.bilibili.com/*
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
// @downloadURL  https://raw.githubusercontent.com/Ouyang-Yu/bilibili-default-web-fullscreen/main/bilibili-default-web-fullscreen.user.js
// @updateURL    https://raw.githubusercontent.com/Ouyang-Yu/bilibili-default-web-fullscreen/main/bilibili-default-web-fullscreen.user.js
// ==/UserScript==

(async function () {
  'use strict';

  const VIDEO_PATH_RE = /^\/(video|bangumi\/play|list|festival|cheese\/play)\b/;

  const styles = {
    common: `html {
  --layout-padding-input: 30px;
  --navbar-height: 64px;
}

body {
  --layout-padding: min(var(--layout-padding-input), 15vw);
}

#biliMainHeader {
  height: auto !important;
  min-height: var(--navbar-height) !important;
  margin-bottom: 0;
  position: initial;
  visibility: initial !important;

  >.bili-header {
    min-width: auto !important;
    max-width: none !important;
    min-height: auto !important;

    >.bili-header__bar {
      position: relative !important;
      height: var(--navbar-height);
      max-width: none !important;
    }
  }

  >.custom-navbar {
    position: relative;
    z-index: 3 !important;
  }
}

.center-search-container {
  min-width: 0;
}`,

    video: `/* 首屏强制 100vh 播放器，隐藏顶栏，直接下滑看评论 */
:root {
  --player-height: 100vh !important;
  --player-height-record: 100vh !important;
}

#biliMainHeader {
  margin-top: 100vh !important;
  height: 0 !important;
  min-height: 0 !important;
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

.bpx-player-cmd-dm-wrap {
  position: absolute;
}

.bpx-player-loading-panel-blur {
  display: flex !important;
}

.bpx-player-top-left-title,
.bpx-player-top-left-music,
.bpx-player-top-mask {
  display: block !important;
}

.bpx-player-top-mask {
  transition-property: none !important;
}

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

body>.custom-navbar {
  z-index: 0 !important;
}

.custom-navbar .popup[data-popper-placement="top"] {
  inset: auto auto var(--navbar-height) 0 !important;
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

  >:nth-last-child(2)[class^=dialogcoin_coin_dialog_mask] {
    z-index: 100001;
  }

  >:last-child[class^=navTools_floatNavExp] {
    z-index: 2 !important;
  }
}

.special {
  >.special-cover {
    max-height: var(--player-height);
  }

  .main-container {
    margin-top: 0 !important;
  }
}

.player-left-components {
  padding-right: 30px !important;
}

.toolbar {
  padding-top: 0;
}

#viewbox_report,
.video-info-container {
  height: auto;
}

.video-title {
  white-space: normal !important;
}

#bgm-entry {
  z-index: 114514 !important;
  left: 0 !important;
}

.note-pc,
.be-settings .sidebar {
  z-index: 114514 !important;
}

.fixed-sidenav-storage {
  z-index: initial !important;
}

.bpx-player-container[data-screen="mini"] {
  right: var(--mini-right, 52px) !important;
  bottom: var(--mini-bottom, 8px) !important;
}

/* ===== 开关样式（通过 html[data-wb-*] 控制） ===== */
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
  .bpx-player-control-bottom {
    padding: 0 20px !important;
  }

  .bpx-player-control-bottom>* {
    flex: initial !important;
  }

  .bpx-player-control-bottom-left,
  .bpx-player-control-bottom-right {
    min-width: auto !important;
    gap: 8px;
  }

  .bpx-player-control-bottom-left>.be-video-control-bar-extend {
    gap: 8px;
  }

  .bpx-player-control-bottom-center {
    flex: 1 !important;
    padding: 0 20px !important;
  }

  .bpx-player-control-bottom-right>.bpx-player-ctrl-btn:hover {
    padding: 0;
  }

  .bpx-player-ctrl-btn {
    margin: 0 !important;
    width: fit-content !important;
  }

  .bpx-player-ctrl-time {
    width: 130px !important;
  }

  .bpx-player-ctrl-time-seek {
    width: 100% !important;
    padding: 0 !important;
    left: 0 !important;
  }

  .bpx-player-ctrl-time-label {
    text-align: center !important;
    text-indent: 0 !important;
  }

  .bpx-player-sending-bar {
    background-color: transparent !important;
    max-width: 90% !important;
  }

  .bpx-player-video-inputbar {
    max-width: none !important;
  }

  .bpx-player-video-inputbar-wrap {
    width: auto;
  }
}

html[data-wb-show-info] .bpx-player-video-info {
  display: flex !important;
}

html[data-wb-hide-controls] {
  .bpx-player-control-mask,
  .bpx-player-control-top,
  .bpx-player-control-bottom,
  .bpx-player-pbp {
    opacity: 0 !important;
  }

  .bpx-player-top-wrap:hover {
    opacity: 1 !important;
  }

  .bpx-player-control-wrap:not(:hover) .bpx-player-shadow-progress-area {
    opacity: 1 !important;
    visibility: visible !important;
  }

  .bpx-player-control-wrap:hover {
    .bpx-player-control-mask,
    .bpx-player-control-top,
    .bpx-player-control-bottom,
    .bpx-player-pbp {
      opacity: 1 !important;
    }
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

  div.bpx-player-shadow-progress-area {
    visibility: hidden !important;
  }

  .bpx-player-pbp {
    bottom: 100% !important;
    margin-bottom: 5px;
    opacity: 1 !important;
    left: 0;
    right: 0;
    width: auto !important;

    .bpx-player-pbp-pin {
      opacity: 1 !important;
    }
  }
}`,

    t: `#app {
  >.bg+.content {
    width: auto;
    margin: 10px 0;

    >.card {
      margin: 0 var(--layout-padding);
    }

    >.sidebar-wrap {
      right: 58px;
      margin-right: var(--layout-padding);
    }
  }

  >[class^=bili-dyn-home] {
    margin: 0 var(--layout-padding);

    .left .bili-dyn-live-users {
      margin-bottom: 10px;
      position: initial !important;
      transform: none !important;
    }

    .right {
      width: initial;

      .bili-dyn-banner {
        display: none;
      }

      .bili-dyn-topic-box {
        transform: none !important;
      }
    }

    main {
      flex: 1;
    }

    .bili-dyn-sidebar {
      right: var(--layout-padding);
      transform: none;
    }
  }
}

html[data-wb-sticky-aside] #app .left {
  height: fit-content;
  position: sticky;
  top: 72px;
}`,

    space: `#app .space-main,
.nav-bar__main,
.header .header-upinfo {
  --side-padding: var(--layout-padding) !important;
}

#app,
.header-upinfo,
.nav-bar__main,
.space-main,
.bili-dyn-list {
  max-width: none !important;
}

#app {
  margin: 0 var(--layout-padding);
}

#biliMainHeader {
  height: initial !important;
}

div.wrapper,
.search-page {
  width: auto !important;
  margin: 0;
}

#page-index>div.col-1 {
  max-width: calc(100% - 400px);
  width: round(down, calc(100% - 400px), 180px);

  .section {
    >.content {
      width: auto;
    }

    &.video>.content,
    &.coin>.content,
    .channel-video {
      margin-left: -10px;
      overflow: auto !important;
      scroll-snap-type: both mandatory;

      >.small-item {
        padding: 10px !important;
        scroll-snap-align: start;
      }

      &::after {
        content: none;
      }
    }

    &.fav>.content {
      margin-top: -14px;
      margin-left: -10px;

      >.fav-item {
        margin: 14px 10px;
      }
    }

    &.bangumi>.content>.large-item {
      margin-right: 0;
    }
  }

  .article-content {
    width: calc(100% - 135px);
  }
}

#page-dynamic>div.col-1 {
  width: calc(100% - 360px);
}

#page-video {
  width: 100% !important;

  >.col-full {
    display: flex;

    >.main-content {
      flex: 1;

      .cube-list {
        width: auto !important;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  }
}

.channel-index {
  width: auto !important;

  .channel-list {
    gap: 20px;

    &::before,
    &::after {
      content: none;
    }

    .channel-item {
      margin: 0 !important;
    }
  }
}

#page-fav,
#page-follows {
  .col-full {
    display: flex !important;

    .fav-main,
    .follow-main {
      flex: 1;
    }
  }

  .fav-content>.fav-video-list {
    margin: 10px;

    >.small-item {
      margin: 10px !important;
    }
  }
}

#page-bangumi,
#page-pgc {
  .section>.content {
    width: initial;

    .pgc-space-follow-page {
      padding-left: 0;
    }
  }
}`,

    search: `.i_wrapper {
  padding: 0 var(--layout-padding) !important;
}`,

    read: `#app {
  margin: 0 var(--layout-padding);

  >.article-detail {
    width: auto;

    .article-up-info {
      width: auto;
      margin: 0 80px 20px;
    }

    .right-side-bar {
      right: 0;
    }
  }
}`,

    opus: `div.opus-detail {
  width: initial;
  margin: 0 var(--layout-padding);
}

.right-sidebar-wrap {
  margin-left: 0;
  right: 0;
}`,

    message: `#message-navbar {
  display: none;
}

.container {
  max-width: none !important;
  width: auto !important;
}

.space-right-top {
  padding-top: 0 !important;
}`,

    home: `div#i_cecream {
  max-width: none;
}

.feed-roll-btn {
  left: initial !important;
  right: 0 !important;
  transform: translateX(min(calc(var(--layout-padding) - 10px), calc(100% + 10px))) !important;

  .roll-btn {
    aspect-ratio: 1/1;

    >span {
      display: none;
    }

    >svg {
      margin-bottom: 0 !important;
    }
  }
}

.feed-card,
.floor-single-card,
.bili-video-card {
  margin-top: 0 !important;
}`,

    panel: `@supports not (selector(:popover-open)) {
  .wb-button-group::before {
    content: '浏览器内核版本不完全适配脚本，请考虑升级';
    color: red;
  }
}

.wb-button-group::before {
  content: '浏览器内核版本不完全适配脚本，请考虑升级';
  color: red;
}

#bili-web-fullscreen-panel {
  --wb-bg: var(--Wh0, #FFF);
  --wb-fg: var(--Ga10, #18191C);
  --wb-white: rgb(255, 255, 255);
  --wb-blue: 0, 174, 236;
  --wb-red: 248, 90, 84;

  position: fixed;
  inset: 0;
  height: fit-content;
  max-height: 80vh;
  width: fit-content;
  max-width: 80vw;
  z-index: 114514;
  padding: 10px;
  border-radius: 10px;
  margin: auto;
  box-sizing: border-box;
  overflow: auto;
  flex-direction: column;
  gap: 10px;

  border: 2px solid rgba(var(--wb-blue), 0.8);
  background-color: var(--wb-bg);
  color: var(--wb-fg);
  font-size: 20px;
  opacity: 0.9;

  &:popover-open {
    display: flex;
  }

  &:hover {
    opacity: 1;
  }

  >header {
    position: sticky;
    z-index: 2;
    top: -10px;
    display: flex;
    justify-content: space-between;
    margin: -10px;
    background-color: var(--wb-bg);
    font-weight: bold;

    &::before {
      content: "b站默认网页全屏 选项";
      align-self: center;
      margin-left: 10px;
      margin-right: auto;
    }
  }

  .wb-button-group {
    display: flex;
    margin-bottom: 10px;

    >* {
      height: 100%;
    }
  }

  div.wb-button-group::before {
    display: none;
  }

  #wb-close {
    padding: 4px;
    color: var(--wb-fg);
    display: flex;
    font-size: 16px;
    width: fit-content;
    height: fit-content;
    border-radius: 0;
    outline: none;
    box-shadow: none;
    cursor: pointer;

    >svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
      fill-rule: evenodd;
      clip-rule: evenodd;
    }

    &:hover { background-color: rgb(var(--wb-red)); }
    &:active { background-color: rgba(var(--wb-red), 0.75); }
  }

  >fieldset {
    border: none;
    border-radius: 10px;
    padding: 10px;
    margin: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 15px;
    background-color: rgba(127, 127, 127, 0.1);

    &::before {
      content: attr(name);
      border-radius: 4px 4px 0 0;
      border-bottom: 2px solid rgba(127, 127, 127, 0.1);
      grid-column: 1 / -1;
    }
  }

  [data-option]::after {
    content: attr(data-option);
    text-wrap: nowrap;
  }

  [data-hint]:hover::before {
    position: absolute;
    bottom: 110%;
    left: 0;
    right: 0;
    margin: 0 auto;
    width: fit-content;
    padding: 3px 5px;
    border-radius: 5px;
    content: attr(data-hint);
    font-size: 12px;
    background-color: rgb(var(--wb-blue));
    color: var(--wb-white);
    white-space: pre-line;
  }

  label {
    display: inline-flex;
    gap: 10px;
    place-items: center;
    position: relative;
  }

  input,
  button {
    box-sizing: content-box;
    margin: 0;
    padding: 4px;
    height: 20px;
    font-size: 16px;
    line-height: 1;
    transition: .2s;

    &:hover { box-shadow: 0 0 8px rgb(var(--wb-blue)); }
    &:active { opacity: 0.5; }
  }

  input {
    &[type=checkbox] {
      box-sizing: content-box;
      border-radius: 20px;
      min-width: 40px;
      background-color: #ccc;
      appearance: none;
      cursor: pointer;

      &::before {
        content: "";
        position: relative;
        display: block;
        transition: 0.3s;
        height: 100%;
        aspect-ratio: 1/1;
        border-radius: 50%;
        background-color: #FFF;
      }

      &:checked {
        background-color: rgb(var(--wb-blue));
      }

      &:checked::before {
        transform: translateX(20px);
      }
    }

    &[type=number] {
      width: 40px;
      border: none;
      border-radius: 5px;
      outline: 2px solid rgb(var(--wb-blue));
      background: none;
      color: var(--wb-fg);
      appearance: textfield;

      &::-webkit-inner-spin-button {
        appearance: none;
      }
    }
  }

  button {
    border: none;
    background: none;
    border-radius: 5px;
    outline: 1px solid #C9CCD0;

    &:hover {
      outline: 2px solid rgb(var(--wb-blue));
    }
  }
}`
  };

  const panelHTML = `<header>
  <div class="wb-button-group">
    <button id="wb-close" popovertarget="bili-web-fullscreen-panel">
      <svg viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg"><path d="M12.8536 2.85355C13.0488 2.65829 13.0488 2.34171 12.8536 2.14645C12.6583 1.95118 12.3417 1.95118 12.1464 2.14645L7.5 6.79289L2.85355 2.14645C2.65829 1.95118 2.34171 1.95118 2.14645 2.14645C1.95118 2.34171 1.95118 2.65829 2.14645 2.85355L6.79289 7.5L2.14645 12.1464C1.95118 12.3417 1.95118 12.6583 2.14645 12.8536C2.34171 13.0488 2.65829 13.0488 2.85355 12.8536L7.5 8.20711L12.1464 12.8536C12.3417 13.0488 12.6583 13.0488 12.8536 12.8536C13.0488 12.6583 13.0488 12.3417 12.8536 12.1464L8.20711 7.5L12.8536 2.85355Z"></path></svg>
    </button>
  </div>
</header>
<fieldset name="通用">
  <label data-option="左右边距" data-hint="单位px(不会超过15%宽度)"><input type="number" min="0"></label>
</fieldset>
<fieldset name="播放页">
  <label data-option="紧凑控件间距"><input type="checkbox"></label>
  <label data-option="显示观看信息" data-hint="在线人数/弹幕数"><input type="checkbox"></label>
  <label data-option="隐藏控件" data-hint="默认隐藏控件区&#10;悬浮到相应位置以显示"><input type="checkbox"></label>
  <label data-option="暂停显示控件" data-hint="默认检测到鼠标活动显示控件&#10;需要一直显示请打开此选项"><input type="checkbox"></label>
  <label data-option="小窗样式" data-hint="试试拉一下小窗左侧？&#10;记录小窗宽度与位置"><input type="checkbox"></label>
  <label><button data-option="重置小窗位置"></button></label>
</fieldset>
<fieldset name="动态页">
  <label data-option="粘性侧栏" data-hint="可能导致侧栏显示不全"><input type="checkbox"></label>
</fieldset>`;

  /* ===== 工具函数 ===== */
  const waitReady = () => new Promise((resolve) => {
    if (document.readyState === "loading") {
      window.addEventListener("DOMContentLoaded", () => resolve(), { once: true });
    } else {
      resolve();
    }
  });

  const waitFor = (getter, desc = "元素", retry = 100, interval = 100) => new Promise((resolve, reject) => {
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
        return reject(new Error(`${desc}加载超时`));
      }
    }, interval);
  });

  const observeFor = (className, parent, timeout = 10000) => new Promise((resolve, reject) => {
    const elem = parent.getElementsByClassName(className)[0];
    if (elem instanceof HTMLElement) return resolve(elem);
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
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

  const toggleAttr = (attr) => (enable) => {
    document.documentElement.toggleAttribute(attr, Boolean(enable));
  };

  function bindOption(name, fallback, apply) {
    apply(GM_getValue(name, fallback));
    GM_addValueChangeListener(name, (_k, _o, newVal) => apply(newVal ?? fallback));
  }

  /* ===== 选项定义 ===== */
  const commonOptions = {
    左右边距: {
      fallback: 30,
      apply: (val) => document.documentElement.style.setProperty("--layout-padding-input", `${val}px`)
    }
  };

  const videoOptions = {
    小窗样式: { fallback: true, apply: toggleAttr("data-wb-mini") },
    紧凑控件间距: { fallback: true, apply: toggleAttr("data-wb-compact") },
    暂停显示控件: { fallback: false, apply: toggleAttr("data-wb-pause-show") },
    显示观看信息: { fallback: true, apply: toggleAttr("data-wb-show-info") },
    隐藏控件: { fallback: true, apply: toggleAttr("data-wb-hide-controls") }
  };

  const timelineOptions = {
    粘性侧栏: { fallback: false, apply: toggleAttr("data-wb-sticky-aside") }
  };

  const allOptions = { ...commonOptions, ...videoOptions, ...timelineOptions };

  function listenOptions(group) {
    for (const [name, opt] of Object.entries(group)) {
      bindOption(name, opt.fallback, opt.apply);
    }
  }

  /* ===== 设置面板懒加载 ===== */
  let panelEl = null;
  let onResetMini = null;

  function ensurePanel() {
    if (panelEl) return panelEl;
    GM_addStyle(styles.panel);
    panelEl = document.createElement("div");
    panelEl.id = "bili-web-fullscreen-panel";
    panelEl.popover = "auto";
    panelEl.innerHTML = panelHTML;
    document.body.appendChild(panelEl);

    for (const [name, opt] of Object.entries(allOptions)) {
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

  GM_registerMenuCommand("选项", () => {
    waitReady().then(() => ensurePanel().showPopover());
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.repeat) return;
    if (ev.key === "W" && ev.altKey && ev.shiftKey && !ev.ctrlKey && !ev.metaKey) {
      ev.stopImmediatePropagation();
      ev.stopPropagation();
      if (document.body) ensurePanel().togglePopover();
    }
  });

  GM_addStyle(styles.common);
  listenOptions(commonOptions);

  const url = new URL(window.location.href);

  switch (url.host) {
    case "www.bilibili.com": {
      if (url.pathname === "/") {
        GM_addStyle(styles.home);
        break;
      }
      if (url.pathname.startsWith("/read")) {
        GM_addStyle(styles.read);
        break;
      }
      if (url.pathname.startsWith("/opus")) {
        GM_addStyle(styles.opus);
        break;
      }
      if (!VIDEO_PATH_RE.test(url.pathname)) {
        break;
      }

      const videoStyle = GM_addStyle(styles.video);
      listenOptions(videoOptions);

      await waitReady();
      const player = document.getElementById("bilibili-player");
      if (!player) {
        videoStyle.remove();
        break;
      }

      const container = await waitFor(
        () => player.getElementsByClassName("bpx-player-container")[0],
        "播放器内容器"
      );

      if (container.getAttribute("data-screen") !== "mini") {
        container.setAttribute("data-screen", "web");
      }
      container.setAttribute = new Proxy(container.setAttribute.bind(container), {
        apply: (target, thisArg, [name, val]) =>
          target.apply(thisArg, [name, name === "data-screen" && val !== "mini" ? "web" : val])
      });

      /* ===== 方向键自动聚焦播放器 ===== */
      container.tabIndex = -1;
      const isEditableTarget = (ev) => {
        for (const node of ev.composedPath()) {
          if (!(node instanceof HTMLElement)) continue;
          const tag = node.tagName;
          if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || node.isContentEditable) {
            return true;
          }
        }
        return false;
      };

      window.addEventListener("keydown", (e) => {
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        const isLR = e.key === "ArrowLeft" || e.key === "ArrowRight";
        const isUD = e.key === "ArrowUp" || e.key === "ArrowDown";
        if (!isLR && !isUD) return;
        if (isUD && window.scrollY >= window.innerHeight * 0.5) return;
        if (isEditableTarget(e)) return;

        const activeElem = document.activeElement;
        if (!activeElem || !container.contains(activeElem)) {
          container.focus({ preventScroll: true });
        }
      }, true);

      /* ===== 小窗宽度与位置 ===== */
      const applyMiniVars = () => {
        container.style.setProperty("--mini-width", `${GM_getValue("小窗宽度", 320)}px`);
        container.style.setProperty("--mini-right", `${GM_getValue("小窗右", 52)}px`);
        container.style.setProperty("--mini-bottom", `${GM_getValue("小窗下", 8)}px`);
      };
      applyMiniVars();

      GM_addValueChangeListener("小窗宽度", (_k, _o, v) =>
        container.style.setProperty("--mini-width", `${v ?? 320}px`)
      );
      GM_addValueChangeListener("小窗右", (_k, _o, v) =>
        container.style.setProperty("--mini-right", `${v ?? 52}px`)
      );
      GM_addValueChangeListener("小窗下", (_k, _o, v) =>
        container.style.setProperty("--mini-bottom", `${v ?? 8}px`)
      );

      onResetMini = () => {
        container.style.setProperty("--mini-width", "320px");
        container.style.setProperty("--mini-right", "52px");
        container.style.setProperty("--mini-bottom", "8px");
      };

      const miniResizer = document.createElement("div");
      miniResizer.className = "bpx-player-mini-resizer";
      miniResizer.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        ev.stopImmediatePropagation();
        ev.preventDefault();

        const rightEdge = container.getBoundingClientRect().right;
        let currentWidth = null;
        let rafId = 0;

        const onMove = (ev2) => {
          currentWidth = Math.round(Math.max(rightEdge - ev2.clientX + 1, 180));
          if (!rafId) {
            rafId = requestAnimationFrame(() => {
              rafId = 0;
              container.style.setProperty("--mini-width", `${currentWidth}px`);
            });
          }
        };

        const onUp = () => {
          document.removeEventListener("mousemove", onMove);
          if (rafId) cancelAnimationFrame(rafId);
          if (currentWidth !== null) {
            container.style.setProperty("--mini-width", `${currentWidth}px`);
            GM_setValue("小窗宽度", currentWidth);
          }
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
            const offsetX = right - ev.clientX;
            const offsetY = bottom - ev.clientY;
            const winW = window.innerWidth;
            const winH = window.innerHeight;
            let curRt = null;
            let curBt = null;
            let rafId = 0;

            const onMove = (ev2) => {
              curRt = Math.round(Math.max(winW - ev2.clientX - offsetX, 0));
              curBt = Math.round(Math.max(winH - ev2.clientY - offsetY, 0));
              if (!rafId) {
                rafId = requestAnimationFrame(() => {
                  rafId = 0;
                  container.style.setProperty("--mini-right", `${curRt}px`);
                  container.style.setProperty("--mini-bottom", `${curBt}px`);
                });
              }
            };

            const onUp = () => {
              document.removeEventListener("mousemove", onMove);
              if (rafId) cancelAnimationFrame(rafId);
              if (curRt !== null && curBt !== null) {
                container.style.setProperty("--mini-right", `${curRt}px`);
                container.style.setProperty("--mini-bottom", `${curBt}px`);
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
      break;
    }

    case "t.bilibili.com":
      GM_addStyle(styles.t);
      listenOptions(timelineOptions);
      waitFor(() => document.getElementsByClassName("right")[0], "右侧栏").then((right) => {
        document.getElementsByClassName("left")[0]?.appendChild(right);
      }).catch(console.error);
      break;

    case "space.bilibili.com":
      GM_addStyle(styles.space);
      break;

    case "message.bilibili.com":
      GM_addStyle(styles.message);
      break;

    case "search.bilibili.com":
      GM_addStyle(styles.search);
      break;
  }
})();
