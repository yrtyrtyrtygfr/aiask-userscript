// ==UserScript==
// @name         智能答题王
// @namespace    https://aitwo.icu/dt/independent
// @version      2.7.10
// @description  全平台网课答题助手，一键解析当前页面试题并获取答案，支持作业 / 考试 / 章节测验的自动收录与答题。已适配【超星学习通、知到智慧树、中国大学MOOC、职教云·智慧职教、云班课、国家开放大学、广东开放大学、上海开放大学、江苏开放大学、云南开放大学、四川开放大学、云上河开、安徽继续教育、河南继续教育、武汉理工继续教育、东北财经大学成教、芯位教育、青书学堂、优课在线UOOC、西财在线、华医网、麦能网、良师在线、川农在线、成教云、电大中专、京人平台、北京联大学堂、绎通继教云、继教云、继教在线、学起Plus、日照专业技术人员继续教育、亿学宝、文顶在线、柠檬文才、春风雨、出头系统、云幕学苑、21tb、168网校、learnin、广西自考助学、UMU互动平台】等 40+ 平台，更多平台持续适配中... 答题结果会自动上传到 aitwo.icu 题库（可在设置中关闭）；登录账号时用户名密码及三方 API Key 会明确发送至脚本配置的后端地址。
// @author       aitwo.icu
// @license      MIT
// @homepageURL  https://aitwo.icu/dt/
// @supportURL   https://aitwo.icu/dt/feedback.html
// @icon         https://aitwo.icu/dt/assets/icon-128.png?v=2.7.10
// @antifeature  payment  脚本包含积分充值与付费题库/AI 功能
// @antifeature  membership  部分云端功能需要登录账号
// @antifeature  tracking  答题结果会自动上传到 aitwo.icu 题库，可在设置中关闭
// @tag          智能答题王
// @tag          网课
// @tag          答题助手
// @tag          题库
// @tag          学习
// @tag          AI
// @tag          原创
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_registerMenuCommand
// @connect      aitwo.icu
// @match        https://new.oberyun.com/*
// @match        https://m.umu.cn/*
// @match        *://*.chaoxing.com/*
// @match        *://*.hlju.edu.cn/*
// @match        *://*.ecust.edu.cn/*
// @match        *://*.ouchn.cn/*
// @match        *://*.zhihuishu.com/*
// @match        *://course.ougd.cn/*
// @match        *://elearning.bjou.edu.cn/*
// @match        *://whkpc.hnqtyq.cn:5678/*
// @match        *://*.w-ling.cn/*
// @match        *://*.edu-edu.com/*
// @match        *://xuexi.jsou.cn/*
// @match        *://*.icve.com.cn/*
// @match        *://any.cnzx.info:81/*
// @match        *://www.icourse163.org/*
// @match        *://*.shou.org.cn/*
// @match        *://*.ahjxjy.cn/*
// @match        *://*.chinaedu.net/*
// @match        *://*.qingshuxuetang.com/*
// @match        *://cce.org.uooconline.com/*
// @match        *://*.courshare.cn/*
// @match        *://*.webtrn.cn/*
// @match        *://*.cj-edu.com/*
// @match        *://*.ytccr.com/*
// @match        *://*.exam-cloud.cn/*
// @match        *://*.open.ha.cn/*
// @match        *://lhycjy.cloudwis.tech/*
// @match        *://*.sclecb.cn/*
// @match        *://*.web2.superchutou.com/*
// @match        *://*.ls365.net/*
// @match        *://*.jijiaox.com/*
// @match        *://*.wencaischool.net/*
// @match        *://sdrz.gxk.yxlearning.com/*
// @match        *://*.crjxjy.net/*
// @match        *://*.cjnep.net/*
// @match        *://*.91huayi.com/*
// @match        *://teach.ynou.edu.cn/*
// @match        *://*.edu-edu.com.cn/*
// @match        *://*.21tb.com/*
// @match        *://*.168wangxiao.com/*
// @match        *://*.mynep.com/*
// @match        *://www.mosoteach.cn/*
// @match        *://*.aufe.edu.cn/*
// @match        *://*.learnin.com.cn/*
// @match        *://*.ouchn.edu.cn/*
// @match        *://*.swufe-online.com/*
// @match        *://ks.cqsdx.cn/*
// @match        *://*.qau.edu.cn/*
// @match        *://*.gdufemooc.cn/*
// @match        *://*.telfri-edu.com/*
// @match        *://www.beeline-ai.com/*
// @match        *://*.wxic.edu.cn/*
// @match        *://*.yxbyun.com/*
// @match        *://*.wdjycj.com/*
// @match        *://*.hbcjpt.com/*
// @match        *://*.csmu.edu.cn/*
// @match        *://*.ketangx.net/*
// @match        *://*.cnzx.info/*
// @match        *://*.xust.edu.cn/*
// @match        *://*.whut.edu.cn/*
// @match        *://*.lut.edu.cn/*
// @match        *://*.wwwwsoft.com/*
// @match        *://*.dufe.edu.cn/*
// @match        *://*.lygtc.edu.cn/*
// @match        *://*.cfyedu.com/*
// @match        *://*.iwdjy.com/*
// @match        *://*.jijiaool.com/*
// @match        *://lms.cjzx.hblll.com/*
// @match        *://*.ouc-online.com.cn/*
// @match        *://*.lsedu.vip/*
// @match        *://*.jxjypt.cn/*
// @match        *://*.jsnu.edu.cn/*
// @match        *://*.geovisearth.com/*
// @match        *://*.bgzk-edu.cn/*
// @match        *://*.cqie.cn/*
// @match        *://mooc1.ceduacad.ahut.edu.cn/*
// @match        https://ybu.edu-gp.com/*
// @run-at       document-idle
// ==/UserScript==

(function () {
'use strict';

/* ===== src/core/utils.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});

  function utf8Bytes(str) {
    const s = String(str);
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s);
    const out = [];
    for (let i = 0; i < s.length; i++) {
      let c = s.charCodeAt(i);
      if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
        const c2 = s.charCodeAt(i + 1);
        if (c2 >= 0xdc00 && c2 <= 0xdfff) {
          c = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
          i++;
        }
      }
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return new Uint8Array(out);
  }

  const MD5_S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
  ];
  const MD5_K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) {
    MD5_K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
  }

  function md5(input) {
    const bytes = typeof input === 'string' ? utf8Bytes(input) : input;
    const len = bytes.length;
    const paddedLen = ((len + 8) >>> 6) + 1 << 6;
    const buf = new Uint8Array(paddedLen);
    buf.set(bytes);
    buf[len] = 0x80;
    const bitLen = len * 8;
    const lo = bitLen >>> 0;
    const hi = Math.floor(bitLen / 0x100000000) >>> 0;
    buf[paddedLen - 8] = lo & 0xff;
    buf[paddedLen - 7] = (lo >>> 8) & 0xff;
    buf[paddedLen - 6] = (lo >>> 16) & 0xff;
    buf[paddedLen - 5] = (lo >>> 24) & 0xff;
    buf[paddedLen - 4] = hi & 0xff;
    buf[paddedLen - 3] = (hi >>> 8) & 0xff;
    buf[paddedLen - 2] = (hi >>> 16) & 0xff;
    buf[paddedLen - 1] = (hi >>> 24) & 0xff;

    let a0 = 0x67452301;
    let b0 = 0xefcdab89;
    let c0 = 0x98badcfe;
    let d0 = 0x10325476;
    const M = new Uint32Array(16);

    for (let off = 0; off < paddedLen; off += 64) {
      for (let j = 0; j < 16; j++) {
        const k = off + j * 4;
        M[j] = (buf[k] | (buf[k + 1] << 8) | (buf[k + 2] << 16) | (buf[k + 3] << 24)) >>> 0;
      }
      let A = a0;
      let B = b0;
      let C = c0;
      let D = d0;
      for (let i = 0; i < 64; i++) {
        let F;
        let g;
        if (i < 16) {
          F = (B & C) | (~B & D);
          g = i;
        } else if (i < 32) {
          F = (D & B) | (~D & C);
          g = (5 * i + 1) % 16;
        } else if (i < 48) {
          F = B ^ C ^ D;
          g = (3 * i + 5) % 16;
        } else {
          F = C ^ (B | ~D);
          g = (7 * i) % 16;
        }
        const sum = (A + F + MD5_K[i] + M[g]) >>> 0;
        const tmp = D;
        D = C;
        C = B;
        const rot = MD5_S[i];
        B = (B + ((sum << rot) | (sum >>> (32 - rot)))) >>> 0;
        A = tmp;
      }
      a0 = (a0 + A) >>> 0;
      b0 = (b0 + B) >>> 0;
      c0 = (c0 + C) >>> 0;
      d0 = (d0 + D) >>> 0;
    }

    const out = new Uint8Array(16);
    const vals = [a0, b0, c0, d0];
    for (let i = 0; i < 4; i++) {
      out[i * 4] = vals[i] & 0xff;
      out[i * 4 + 1] = (vals[i] >>> 8) & 0xff;
      out[i * 4 + 2] = (vals[i] >>> 16) & 0xff;
      out[i * 4 + 3] = (vals[i] >>> 24) & 0xff;
    }
    let hex = '';
    for (let i = 0; i < 16; i++) hex += out[i].toString(16).padStart(2, '0');
    return hex;
  }

  function toHalfWidth(str) {
    return String(str == null ? '' : str).replace(/[\uff01-\uff5e]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0)).replace(/\u3000/g, ' ');
  }

  function normalizeText(str) {
    return toHalfWidth(str)
      .replace(/\r/g, '')
      .replace(/[\u200b-\u200d\ufeff]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeKeyText(str) {
    return normalizeText(str)
      .toLowerCase()
      .replace(/^[\(（]?\s*\d+\s*[\)）]?[\.、．:：]\s*/g, '')
      .replace(/^第\s*\d+\s*题[\s:：.、]*/g, '')
      .replace(/[，。；：、,.!?！？"'“”‘’（）()\[\]【】《》<>]/g, '')
      .replace(/\s+/g, '');
  }

  function safeJsonParse(str, fallback) {
    if (typeof str !== 'string') return fallback;
    try {
      return JSON.parse(str);
    } catch {
      return fallback;
    }
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function byteLength(str) {
    return utf8Bytes(str).length;
  }

  function formatTime(ts) {
    const d = new Date(ts || Date.now());
    const p = (x) => String(x).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function compareVersions(a, b) {
    const pa = String(a || '').replace(/^v/i, '').split(/[.-]/).map((x) => parseInt(x, 10) || 0);
    const pb = String(b || '').replace(/^v/i, '').split(/[.-]/).map((x) => parseInt(x, 10) || 0);
    const n = Math.max(pa.length, pb.length);
    for (let i = 0; i < n; i++) {
      const x = pa[i] || 0;
      const y = pb[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }

  function pickPreferredModel(models) {
    const list = (Array.isArray(models) ? models : [])
      .map((x) => (typeof x === 'string' ? x : x && (x.id || x.name)))
      .map((s) => String(s || '').trim())
      .filter(Boolean);
    if (!list.length) return '';
    const bad = /(embed|whisper|tts|dall-?e|moderation|audio|image|rerank|transcribe|speech)/i;
    const usable = list.filter((x) => !bad.test(x));
    const pool = usable.length ? usable : list;
    const chatFirst = pool.find((x) => /chat|conversation|instruct/i.test(x));
    return chatFirst || pool[0];
  }

  App.md5 = md5;
  App.meta = {
    name: '智能答题王',
    edition: '独立版',
    version: '2.7.10',
    author: 'aitwo.icu',
    homepage: 'https://aitwo.icu/dt/',
    updateFile: 'independent.user.js',
    description:
      '智能答题王：自动识别当前页面试题并填写，支持自动答题、自动跳转、跳过已作答与无答案随机作答；悬浮球与面板可自由拖动，支持浅色/深色主题，头部实时显示账号与积分；支持填写自己的三方 OpenAI 兼容 API，未配置时由系统云端 AI 兜底；本地缓存、云端题库与一之题库代理，覆盖 40+ 网课与继续教育平台。只填写答案，不自动交卷。答题结果会自动上传到 aitwo.icu 题库（可在设置中关闭）；登录账号时用户名密码及三方 API Key 会明确发送至脚本配置的后端地址。',
    disclaimer: '本脚本仅供学习研究，请勿用于非法用途；提交前请自行核对答案。',
  };
  App.utils = {
    utf8Bytes,
    toHalfWidth,
    normalizeText,
    normalizeKeyText,
    safeJsonParse,
    sleep,
    clamp,
    byteLength,
    formatTime,
    compareVersions,
    pickPreferredModel,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== icon-data ===== */
(function () {
  const App = (globalThis.DTApp = globalThis.DTApp || {});
  if (App.meta) App.meta.iconDataUrl = 'data:image/png;base64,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';
})();

/* ===== src/core/codec.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const { md5, utils } = App;

  /**
   * 按服务端协议将参数拍平成签名串。
   * 规则：键名排序；跳过空值/空数组/空对象；数组元素为原始值时排序后逗号连接；顶层 html 字段不参与。
   */
  function flattenForSignature(obj, prefix) {
    const p = prefix || '';
    const out = [];
    const keys = Object.keys(obj || {}).sort();
    for (const k of keys) {
      if (!p && k === 'html') continue;
      const key = p ? `${p}.${k}` : k;
      const v = obj[k];
      if (v == null) continue;
      if (Array.isArray(v) && v.length === 0) continue;
      if (!Array.isArray(v) && typeof v === 'object' && Object.keys(v).length === 0) continue;
      if (Array.isArray(v)) {
        const primitive = v.every((x) => x === null || typeof x !== 'object');
        const s = primitive ? [...v].map((x) => String(x)).sort().join(',') : JSON.stringify(v);
        out.push(`${key}=${s}`);
      } else if (typeof v === 'object') {
        out.push(...flattenForSignature(v, key));
      } else {
        out.push(`${key}=${String(v)}`);
      }
    }
    return out;
  }

  function signatureOf(obj) {
    return md5(flattenForSignature(obj).join('&'));
  }

  function bytesToBase64(bytes) {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function base64ToBytes(b64) {
    const binary = atob(b64);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }

  function getSubtle() {
    const c = global.crypto || global.msCrypto;
    if (!c || !c.subtle) {
      const err = new Error('当前页面不是 HTTPS 安全环境，无法使用加密协议；请切换到 HTTPS 页面');
      err.code = 'NO_WEBCRYPTO';
      throw err;
    }
    return c.subtle;
  }

  async function aesEncrypt(plainText, aka) {
    const subtle = getSubtle();
    const keyBytes = utils.utf8Bytes(String(aka).slice(0, 16));
    const iv = utils.utf8Bytes('1234567890123456');
    const key = await subtle.importKey('raw', keyBytes, { name: 'AES-CBC' }, false, ['encrypt']);
    const enc = await subtle.encrypt({ name: 'AES-CBC', iv }, key, utils.utf8Bytes(plainText));
    return bytesToBase64(new Uint8Array(enc));
  }

  async function aesDecrypt(base64, aka) {
    const subtle = getSubtle();
    const keyBytes = utils.utf8Bytes(String(aka).slice(0, 16));
    const iv = utils.utf8Bytes('1234567890123456');
    const key = await subtle.importKey('raw', keyBytes, { name: 'AES-CBC' }, false, ['decrypt']);
    const dec = await subtle.decrypt({ name: 'AES-CBC', iv }, key, base64ToBytes(base64));
    return new TextDecoder().decode(dec);
  }

  /**
   * 构造 /v1/* 加密请求体与 aka 签名。
   */
  async function encodeSignedPayload(params) {
    const safe = params && typeof params === 'object' ? params : {};
    const aka = signatureOf(safe);
    const data = await aesEncrypt(JSON.stringify(safe), aka);
    return { aka, body: { data } };
  }

  App.codec = {
    flattenForSignature,
    signatureOf,
    aesEncrypt,
    aesDecrypt,
    encodeSignedPayload,
    bytesToBase64,
    base64ToBytes,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/core/transport.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});

  function gmRequest(opts) {
    const gm =
      typeof GM_xmlhttpRequest === 'function'
        ? GM_xmlhttpRequest
        : global.GM_xmlhttpRequest;
    if (typeof gm !== 'function') return null;
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (fn, value) => {
        if (settled) return;
        settled = true;
        fn(value);
      };
      const handle = gm({
        method: opts.method || 'GET',
        url: opts.url,
        headers: opts.headers || {},
        data: opts.body,
        timeout: opts.timeout || 30000,
        anonymous: opts.anonymous !== false,
        onload: (res) => {
          finish(resolve, {
            status: res.status || 0,
            headers: res.responseHeaders || '',
            text: res.responseText || '',
          });
        },
        onerror: (err) => {
          const e = new Error((err && err.error) || '网络请求失败');
          e.code = 'NETWORK_ERROR';
          finish(reject, e);
        },
        ontimeout: () => {
          const e = new Error('请求超时');
          e.code = 'TIMEOUT';
          finish(reject, e);
        },
        onabort: () => {
          const e = new Error('请求已取消');
          e.code = 'ABORTED';
          finish(reject, e);
        },
      });
      if (opts.signal) {
        const abort = () => {
          try {
            if (handle && typeof handle.abort === 'function') handle.abort();
          } catch {}
          const e = new Error('请求已取消');
          e.code = 'ABORTED';
          finish(reject, e);
        };
        if (opts.signal.aborted) abort();
        else opts.signal.addEventListener('abort', abort, { once: true });
      }
    });
  }

  async function fetchRequest(opts) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), opts.timeout || 30000);
    const onAbort = () => controller.abort();
    if (opts.signal) {
      if (opts.signal.aborted) controller.abort();
      else opts.signal.addEventListener('abort', onAbort, { once: true });
    }
    try {
      const res = await fetch(opts.url, {
        method: opts.method || 'GET',
        headers: opts.headers || {},
        body: opts.body,
        signal: controller.signal,
        credentials: 'omit',
      });
      const text = await res.text();
      return { status: res.status, headers: '', text };
    } catch (e) {
      const err = new Error(e && e.name === 'AbortError' ? '请求超时或已取消' : e.message || '网络请求失败');
      err.code = 'NETWORK_ERROR';
      throw err;
    } finally {
      clearTimeout(timeout);
      if (opts.signal) opts.signal.removeEventListener('abort', onAbort);
    }
  }

  let customTransport = null;

  function setTransport(fn) {
    customTransport = fn;
  }

  async function request(opts) {
    if (typeof customTransport === 'function') return customTransport(opts);
    const viaGm = gmRequest(opts);
    if (viaGm) return viaGm;
    return fetchRequest(opts);
  }

  App.transport = { request, setTransport };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/core/storage.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const { md5, utils } = App;

  const SETTINGS_KEY = 'dt_ind_settings_v2';
  const CACHE_KEY = 'dt_ind_cache_v2';
  const MAX_CACHE = 800;

  const DEFAULT_SETTINGS = {
    apiBase: 'https://aitwo.icu/dt',
    apiKey: '',
    username: '',
    nickname: '',
    score: 0,
    autoApply: true,
    autoCollect: true,
    useYizhi: true,
    useAI: true,
    aiMode: 'auto',
    customApiBase: '',
    customApiKey: '',
    customApiModel: '',
    autoAnswer: true,
    autoNext: false,
    skipAnswered: false,
    randomAnswer: false,
    theme: 'light',
    launcherPos: null,
    panelPos: null,
  };

  function hasGm() {
    return typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
  }

  function readRaw(key, fallback) {
    try {
      if (hasGm()) {
        const v = GM_getValue(key, null);
        return v == null ? fallback : v;
      }
      const v = global.localStorage ? global.localStorage.getItem(key) : null;
      return v == null ? fallback : v;
    } catch {
      return fallback;
    }
  }

  function writeRaw(key, value) {
    try {
      if (hasGm()) {
        GM_setValue(key, value);
        return;
      }
      if (global.localStorage) global.localStorage.setItem(key, value);
    } catch {}
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadSettings() {
    const raw = readRaw(SETTINGS_KEY, null);
    const saved = raw ? utils.safeJsonParse(typeof raw === 'string' ? raw : JSON.stringify(raw), {}) : {};
    const src = saved && typeof saved === 'object' ? saved : {};
    const merged = { ...DEFAULT_SETTINGS, ...src };
    if (src.aiMode == null && src.useAI === false) merged.aiMode = 'off';
    if (!['off', 'manual', 'auto'].includes(merged.aiMode)) merged.aiMode = 'auto';
    merged.useAI = merged.aiMode !== 'off';
    return merged;
  }

  function cacheKeyOf(q) {
    const type = String(q.type || '');
    const stem = utils.normalizeKeyText(q.question || q.stem || '');
    const options = Array.isArray(q.options)
      ? q.options.map((o) => utils.normalizeKeyText(typeof o === 'string' ? o : o.text || '')).join('|')
      : '';
    const matching = q && q.matching && Array.isArray(q.matching.rows)
      ? `::${q.matching.rows.map((r) => utils.normalizeKeyText(String((r && r.desc) || ''))).join('|')}`
      : '';
    return md5(`${type}::${stem}::${options}${matching}`);
  }

  function createStorage() {
    let settings = loadSettings();
    let cache = null;

    function loadCache() {
      if (cache) return cache;
      const raw = readRaw(CACHE_KEY, null);
      const obj = raw ? utils.safeJsonParse(typeof raw === 'string' ? raw : JSON.stringify(raw), {}) : {};
      cache = obj && typeof obj === 'object' ? obj : {};
      return cache;
    }

    function persistCache() {
      const entries = Object.entries(loadCache());
      if (entries.length > MAX_CACHE) {
        entries.sort((a, b) => (a[1].ts || 0) - (b[1].ts || 0));
        const trimmed = {};
        for (const [k, v] of entries.slice(entries.length - MAX_CACHE)) trimmed[k] = v;
        cache = trimmed;
      }
      writeRaw(CACHE_KEY, JSON.stringify(loadCache()));
    }

    return {
      getSettings() {
        return clone(settings);
      },
      updateSettings(patch) {
        const p = patch && typeof patch === 'object' ? patch : {};
        const next = { ...settings, ...p };
        if (p.aiMode != null && p.useAI == null) next.useAI = p.aiMode !== 'off';
        if (p.useAI != null && p.aiMode == null) next.aiMode = p.useAI === false ? 'off' : 'auto';
        if (!['off', 'manual', 'auto'].includes(next.aiMode)) next.aiMode = 'auto';
        next.useAI = next.aiMode !== 'off';
        settings = next;
        writeRaw(SETTINGS_KEY, JSON.stringify(settings));
        return clone(settings);
      },
      clearSession() {
        settings = { ...settings, apiKey: '', username: '', nickname: '', score: 0 };
        writeRaw(SETTINGS_KEY, JSON.stringify(settings));
      },
      cacheKeyOf,
      getCached(q) {
        const map = loadCache();
        const hit = map[cacheKeyOf(q)];
        if (!hit) return null;
        if (!hit.answer) return null;
        return { answer: hit.answer, source: '本地缓存', ts: hit.ts || 0 };
      },
      putCached(q, answer, source) {
        if (!answer) return;
        const map = loadCache();
        map[cacheKeyOf(q)] = {
          answer,
          source: source || '',
          ts: Date.now(),
          type: q.type || '',
          question: String(q.question || q.stem || '').slice(0, 500),
        };
        persistCache();
      },
      cacheStats() {
        const map = loadCache();
        return { count: Object.keys(map).length, max: MAX_CACHE };
      },
      clearCache() {
        cache = {};
        writeRaw(CACHE_KEY, '{}');
      },
    };
  }

  App.storage = { createStorage, cacheKeyOf, DEFAULT_SETTINGS };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/core/answer-utils.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const { md5, utils } = App;

  const TYPE_NAMES = {
    '0': '单选题',
    '1': '多选题',
    '2': '填空题',
    '3': '判断题',
    '4': '简答题',
    '5': '名词解释',
    '6': '论述题',
    '7': '计算题',
    '8': '其他',
    '15': '阅读理解',
    matching: '匹配题',
  };

  const TRUE_WORDS = ['对', '正确', '真', 'true', 't', '√', '✓', '1', '是', 'yes', 'y', 'right', 'correct'];
  const FALSE_WORDS = ['错', '错误', '假', '不正确', 'false', 'f', '×', '✕', 'x', '0', '否', 'no', 'n', 'wrong', 'incorrect'];

  function typeName(code) {
    return TYPE_NAMES[String(code)] || '题目';
  }

  function normBoolWord(s) {
    const k = String(s || '').trim().toLowerCase().replace(/\s+/g, '');
    if (TRUE_WORDS.includes(k)) return '正确';
    if (FALSE_WORDS.includes(k)) return '错误';
    return '';
  }

  function inferType(meta) {
    const hint = String((meta && meta.hint) || '');
    const kinds = Array.isArray(meta && meta.inputKinds) ? meta.inputKinds : [];
    const options = Array.isArray(meta && meta.options) ? meta.options : [];
    const optionTexts = options.map((o) => (typeof o === 'string' ? o : (o && o.text) || ''));

    if (/多选|多项选择|不定项/.test(hint)) return '1';
    if (/判断|对错|正误/.test(hint)) return '3';
    if (/单选|单项选择/.test(hint)) return '0';
    if (/填空|补空/.test(hint)) return '2';
    if (/简答|问答|论述|名词解释|计算|材料|分析/.test(hint)) return '4';

    if (kinds.includes('checkbox')) return '1';
    if (optionTexts.length === 2 && optionTexts.every((t) => normBoolWord(t))) return '3';
    if (kinds.includes('radio')) return '0';
    if (kinds.includes('textarea')) return '4';
    if (kinds.filter((k) => k === 'text').length >= 1) {
      if (kinds.filter((k) => k === 'text').length > 1) return '2';
      return optionTexts.length ? '0' : '2';
    }
    if (optionTexts.length) return '0';
    return '4';
  }

  // 与服务端题库哈希保持一致（客户端独立实现）
  function imageSrc(attrs) {
    const m = String(attrs).match(/(?:^|\s)src\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    return (m && (m[1] || m[2] || m[3])) || '';
  }

  function normalizeHashText(v) {
    return String(v == null ? '' : v).replace(/<img\b([^>]*)>/gi, (m, attrs) => {
      const src = imageSrc(attrs);
      return src ? `<img src="${src.replace(/[?#].*$/, '')}">` : '';
    });
  }

  function questionHash(type, question, options, sort) {
    const doSort = sort !== false;
    const arr = Array.from(options || []).map(normalizeHashText);
    if (doSort) arr.sort();
    const s = `${type}${normalizeHashText(question)}${arr.join('')}`;
    return md5(s.replace(/\s/g, ''));
  }

  function optionTextsOf(q) {
    const base = (q && Array.isArray(q.options) ? q.options : []).map((o) =>
      typeof o === 'string' ? o : String((o && (o.text || o.label || o.value)) || '')
    );
    if (q && String(q.type) === 'matching' && q.matching && Array.isArray(q.matching.rows)) {
      return [...q.matching.rows.map((r) => String((r && r.desc) || '')), ...base];
    }
    return base;
  }

  function matchingRowsOf(q) {
    return q && q.matching && Array.isArray(q.matching.rows) ? q.matching.rows : [];
  }

  function matchingOptionsOf(q) {
    if (q && q.matching && Array.isArray(q.matching.options) && q.matching.options.length) return q.matching.options;
    return q && Array.isArray(q.options) ? q.options : [];
  }

  function resolveMatchingOption(q, item) {
    const opts = matchingOptionsOf(q);
    let raw = String(item == null ? '' : item).trim();
    if (!raw) return null;
    raw = raw.replace(/^\s*[\(（\[]?\d{1,2}[\)）\]]?\s*[\.、．:：)）\-—]\s*/, '').trim() || raw;
    if (/^[A-Za-z]$/.test(raw)) {
      const idx = raw.toUpperCase().charCodeAt(0) - 65;
      if (idx >= 0 && idx < opts.length) return opts[idx];
    }
    const norm = (s) => utils.normalizeKeyText(String(s || '')).toLowerCase();
    const rawNorm = norm(raw);
    if (!rawNorm) return null;
    let found = opts.find((o) => o && String(o.id != null ? o.id : '').trim() === raw);
    if (found) return found;
    found = opts.find((o) => norm(o && o.text) === rawNorm);
    if (found) return found;
    found = opts.find((o) => o && o.letter && norm(o.letter) === rawNorm);
    if (found) return found;
    if (rawNorm.length >= 2) {
      found = opts.find((o) => {
        const no = norm(o && o.text);
        if (!no || no.length < 2) return false;
        return no === rawNorm || rawNorm.includes(no) || no.includes(rawNorm);
      });
      if (found) return found;
    }
    return null;
  }

  function normalizeMatchingInput(q, input) {
    const rows = matchingRowsOf(q);
    const finish = (arr) => {
      const out = [];
      for (const it of Array.isArray(arr) ? arr : []) {
        if (it == null) continue;
        const s = String(it).trim();
        if (!s) continue;
        const opt = resolveMatchingOption(q, s);
        out.push(opt ? String(opt.text || '') : s);
      }
      return out;
    };

    if (typeof input === 'string') {
      const t = input.trim();
      if (!t) return [];
      if (t[0] === '[' || t[0] === '{' || t[0] === '"') {
        const parsed = utils.safeJsonParse(t, null);
        if (parsed !== null) return normalizeMatchingInput(q, parsed);
      }
      const numbered = new Array(rows.length || 0).fill('');
      let gotNumbered = false;
      const re = /^(?:第?\s*)?(\d{1,2})\s*[\.、．:：)）\-—]\s*(.+)$/;
      for (const line of t.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)) {
        const mm = line.match(re);
        if (!mm) continue;
        const idx = parseInt(mm[1], 10) - 1;
        if (idx >= 0 && (!rows.length || idx < rows.length)) {
          numbered[idx] = mm[2].trim();
          gotNumbered = true;
        }
      }
      if (gotNumbered) return finish(numbered);
      const plainLines = t.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      if (plainLines.length > 1) return finish(plainLines.map((s) => s.replace(/^[-*•]\s*/, '').trim()));
      if (!/[\r\n]/.test(t) && /\d{1,2}\s*[\.、．:：)）\-—]\s*[A-Za-z]/.test(t)) {
        const pairs = [];
        const rx = /(\d{1,2})\s*[\.、．:：)）\-—]\s*([A-Za-z]{1,2})/g;
        let mm;
        while ((mm = rx.exec(t))) pairs[parseInt(mm[1], 10) - 1] = mm[2];
        if (pairs.filter(Boolean).length) return finish(pairs);
      }
      const tokens = t.split(/\s*(?:\||;|；)\s*/).map((s) => s.trim()).filter(Boolean);
      if (tokens.length > 1) return finish(tokens);
      const comma = t.split(/\s*[,，]\s*/).map((s) => s.trim()).filter(Boolean);
      if (comma.length > 1 && (!rows.length || comma.length >= rows.length)) return finish(comma);
      const words = t.split(/\s+/).map((s) => s.trim()).filter(Boolean);
      if (words.length > 1 && (!rows.length || words.length === rows.length)) {
        const matchedWords = words.filter((w) => resolveMatchingOption(q, w)).length;
        if (!rows.length || matchedWords >= Math.max(1, rows.length - 1)) return finish(words);
      }
      return finish([t]);
    }

    if (Array.isArray(input)) {
      const arr = [];
      for (const it of input) {
        if (it && typeof it === 'object') {
          const val = it.answer != null ? it.answer
            : it.right != null ? it.right
              : it.match != null ? it.match
                : it.target != null ? it.target
                  : it.value != null ? it.value
                    : it.correct != null ? it.correct
                      : it.text != null ? it.text : '';
          const left = it.left != null ? it.left
            : it.question != null ? it.question
              : it.desc != null ? it.desc
                : it.stem != null ? it.stem
                  : it.item != null ? it.item : '';
          if (left && rows.length) {
            const ln = utils.normalizeKeyText(String(left));
            const idx = rows.findIndex((r) => {
              const rn = utils.normalizeKeyText(String((r && r.desc) || ''));
              return rn && ln && (rn === ln || rn.includes(ln) || ln.includes(rn));
            });
            if (idx >= 0 && !arr[idx]) {
              arr[idx] = String(val);
              continue;
            }
          }
          arr.push(String(val));
        } else {
          arr.push(String(it == null ? '' : it));
        }
      }
      return finish(arr);
    }

    if (input && typeof input === 'object') {
      if (input.answer != null) return normalizeMatchingInput(q, input.answer);
      if (input.answers != null) return normalizeMatchingInput(q, input.answers);
      if (input.result != null) return normalizeMatchingInput(q, input.result);
      const keys = Object.keys(input);
      if (rows.length && keys.length) {
        const arr = new Array(rows.length).fill('');
        let gotMapping = false;
        for (const k of keys) {
          const rawVal = input[k];
          const val = rawVal && typeof rawVal === 'object'
            ? (rawVal.answer != null ? rawVal.answer : rawVal.right != null ? rawVal.right : rawVal.value != null ? rawVal.value : rawVal.text != null ? rawVal.text : '')
            : rawVal;
          let idx = -1;
          if (/^\d+$/.test(k)) {
            const n = parseInt(k, 10);
            if (n >= 1 && n <= rows.length) idx = n - 1;
          }
          if (idx < 0) {
            const kn = utils.normalizeKeyText(k);
            idx = rows.findIndex((r) => {
              const rn = utils.normalizeKeyText(String((r && r.desc) || ''));
              return rn && kn && (rn === kn || rn.includes(kn) || kn.includes(rn));
            });
          }
          if (idx >= 0) {
            arr[idx] = String(val == null ? '' : val);
            gotMapping = true;
          }
        }
        if (gotMapping) return finish(arr);
      }
      return finish(keys.map((k) => input[k]));
    }
    return [];
  }

  function matchingAnswerComplete(q, ans) {
    if (String(q && q.type) !== 'matching') return true;
    const rows = matchingRowsOf(q);
    if (!rows.length) return Array.isArray(ans) && ans.length > 0;
    if (!Array.isArray(ans) || ans.length < rows.length) return false;
    for (let i = 0; i < rows.length; i++) {
      if (!resolveMatchingOption(q, ans[i])) return false;
    }
    return true;
  }

  function fillBlankCount(q) {
    if (String(q && q.type) !== '2') return 0;
    const inputs = Array.isArray(q && q.inputs) ? q.inputs : [];
    if (!inputs.length) return 0;
    let count = 0;
    for (const it of inputs) {
      if (!it) continue;
      if (it.kind === 'select' || it.kind === 'custom-select') {
        count++;
      } else if (it.kind === 'text') {
        count++;
      } else if (it.kind === 'textarea') {
        const el = it.el;
        const cls = String((el && el.className) || '');
        const isRich =
          /short-answer-take/i.test(cls) ||
          (el && el.getAttribute && el.getAttribute('sim-editor') != null) ||
          Boolean(el && el.closest && el.closest('.simditor'));
        if (!isRich) count++;
      }
    }
    return count;
  }

  function fillAnswerComplete(q, ans) {
    const blanks = fillBlankCount(q);
    if (blanks <= 1) return true;
    if (!Array.isArray(ans)) return false;
    return ans.filter((x) => String(x == null ? '' : x).trim()).length >= blanks;
  }

  function splitChoiceLetters(raw) {
    if (Array.isArray(raw)) {
      const out = [];
      for (const x of raw) out.push(...splitChoiceLetters(x));
      return out;
    }
    const t = utils.toHalfWidth(String(raw == null ? '' : raw)).trim().toUpperCase();
    if (!t) return [];
    if (/^[A-Z]$/.test(t)) return [t];
    if (/^[A-Z]{2,8}$/.test(t)) return t.split('');
    const m = t.match(/[A-Z]/g);
    if (m && m.length && /^[A-Z\s,，、;；/|.]+$/.test(t)) return [...new Set(m)];
    return [];
  }

  function matchOptionIndexByItem(q, item) {
    const options = optionTextsOf(q);
    const raw = String(item == null ? '' : item).trim();
    if (!raw) return -1;
    const letter = raw.toUpperCase();
    if (/^[A-Z]$/.test(letter)) {
      const idx = letter.charCodeAt(0) - 65;
      if (idx >= 0 && idx < options.length) return idx;
    }
    const nItem = utils.normalizeKeyText(raw);
    if (!nItem) return -1;
    let found = options.findIndex((o) => utils.normalizeKeyText(o) === nItem);
    if (found >= 0) return found;

    const judge = normBoolWord(raw);
    if (judge) {
      found = options.findIndex((o) => normBoolWord(o) === judge);
      if (found >= 0) return found;
    }
    if (nItem.length >= 2) {
      found = options.findIndex((o) => {
        const no = utils.normalizeKeyText(o);
        return no.length >= 2 && (no.includes(nItem) || nItem.includes(no));
      });
      if (found >= 0) return found;
    }
    return -1;
  }

  /**
   * 将各种来源答案规范为题库标准数组（选项文本 / 判断词 / 填空数组 / 简答文本）。
   */
  function normalizeAnswer(q, raw) {
    if (raw == null) return [];
    const type = String(q && q.type != null ? q.type : '0');
    const options = optionTextsOf(q);

    if (type === 'matching') return normalizeMatchingInput(q, raw);

    let input = raw;
    if (typeof input === 'string') {
      const t = input.trim();
      if (!t) return [];
      if (t.startsWith('[') || t.startsWith('{') || t.startsWith('"')) {
        const parsed = utils.safeJsonParse(t, null);
        if (parsed !== null) input = parsed;
      }
    }
    if (input && typeof input === 'object' && !Array.isArray(input)) {
      input = input.answer != null ? input.answer : input.value != null ? input.value : input.text != null ? input.text : '';
    }

    if (type === '0' || type === '1') {
      const items = Array.isArray(input) ? input : splitChoiceLetters(input);
      if (!items.length && typeof input === 'string') {
        items.push(...String(input).split(/[\n,，;；|]+/).map((s) => s.trim()).filter(Boolean));
      }
      const idxs = [];
      for (const it of items) {
        const idx = matchOptionIndexByItem(q, it);
        if (idx >= 0 && !idxs.includes(idx)) idxs.push(idx);
      }
      if (idxs.length) {
        idxs.sort((a, b) => a - b);
        return idxs.map((i) => options[i]).filter(Boolean);
      }
      return items.map((x) => String(x).trim()).filter(Boolean);
    }

    if (type === '3') {
      const src = Array.isArray(input) ? input[0] : input;
      const j = normBoolWord(src);
      if (j) return [j];
      return [String(src == null ? '' : src).trim()].filter(Boolean);
    }

    if (type === '2') {
      const arr = Array.isArray(input)
        ? input
        : String(input).split(/\r?\n|\|\||\|/);
      return arr.map((x) => String(x).trim()).filter(Boolean);
    }

    const text = Array.isArray(input) ? input.join('\n') : String(input || '');
    return text.trim() ? [text.trim()] : [];
  }

  function selectOptionIndices(q, answer) {
    const canonical = normalizeAnswer(q, answer);
    const options = optionTextsOf(q);
    const out = [];
    for (const item of canonical) {
      const idx = matchOptionIndexByItem(q, item);
      if (idx >= 0 && !out.includes(idx)) out.push(idx);
    }
    if (!out.length && options.length) {
      // 答案本身可能直接是字母串（如 AB）
      const letters = splitChoiceLetters(Array.isArray(answer) ? answer.join('') : answer);
      for (const L of letters) {
        const idx = L.charCodeAt(0) - 65;
        if (idx >= 0 && idx < options.length && !out.includes(idx)) out.push(idx);
      }
    }
    return out.sort((a, b) => a - b);
  }

  function displayAnswer(q, answer) {
    const arr = normalizeAnswer(q, answer);
    if (String(q && q.type) === 'matching') {
      return arr.map((x, i) => `${i + 1}. ${x}`).join(' / ');
    }
    return arr.join(' / ');
  }

  function extractAiAnswer(text) {
    const t = String(text || '').trim();
    if (!t) return null;
    const candidates = [t];
    const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(t);
    if (fence) candidates.push(fence[1].trim());
    const start = t.indexOf('{');
    if (start >= 0) {
      let depth = 0;
      let inStr = false;
      let esc = false;
      for (let i = start; i < t.length; i++) {
        const c = t[i];
        if (inStr) {
          if (esc) esc = false;
          else if (c === '\\') esc = true;
          else if (c === '"') inStr = false;
        } else if (c === '"') inStr = true;
        else if (c === '{') depth++;
        else if (c === '}') {
          depth--;
          if (depth === 0) {
            candidates.push(t.slice(start, i + 1));
            break;
          }
        }
      }
    }
    for (const c of candidates) {
      const obj = utils.safeJsonParse(c, null);
      if (!obj || typeof obj !== 'object') continue;
      if (obj.answer != null) return obj.answer;
      if (obj.answers != null) return obj.answers;
      if (obj.result != null) return obj.result;
    }
    return null;
  }

  App.answer = {
    TYPE_NAMES,
    typeName,
    inferType,
    questionHash,
    optionTextsOf,
    normalizeAnswer,
    selectOptionIndices,
    displayAnswer,
    extractAiAnswer,
    normBoolWord,
    matchOptionIndexByItem,
    matchingRowsOf,
    matchingOptionsOf,
    resolveMatchingOption,
    normalizeMatchingInput,
    matchingAnswerComplete,
    fillBlankCount,
    fillAnswerComplete,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/core/api.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const { codec, transport, utils, answer } = App;

  function makeError(message, code, extra) {
    const err = new Error(message || '请求失败');
    err.code = code || 'API_ERROR';
    if (extra) Object.assign(err, extra);
    return err;
  }

  const SYSTEM_PROMPT = [
    '你是一个严谨的做题助手。根据用户给出的题目与选项直接作答，不要解释思考过程。',
    '只输出一个 JSON 对象，格式为 {"answer": ...}，不要输出 Markdown 代码块以外的任何内容。',
    '答题格式要求：',
    '- 单选题：返回单个选项字母，例如 "A"',
    '- 多选题：返回选项字母数组，例如 ["A","C"]',
    '- 判断题：返回 "正确" 或 "错误"',
    '- 填空题：按空格顺序返回字符串数组，例如 ["答案1","答案2"]',
    '- 匹配题：返回字符串数组，按左侧待匹配项顺序给出对应的右侧答案原文（或答案池字母），数组长度与左侧项数一致，例如 ["access","potential"]',
    '- 简答题：返回一段简洁的参考答案文本',
  ].join('\n');

  function buildUserPrompt(q) {
    const opts = Array.isArray(q.options) ? q.options : [];
    if (String(q && q.type) === 'matching' && q.matching && Array.isArray(q.matching.rows) && q.matching.rows.length) {
      const lines = [`题型：${answer.typeName(q.type)}`, `题干：${q.question || q.stem || ''}`, '左侧待匹配项（按顺序）：'];
      q.matching.rows.forEach((r, i) => lines.push(`${i + 1}. ${(r && r.desc) || ''}`));
      lines.push('右侧答案池：');
      const mopts = Array.isArray(q.matching.options) && q.matching.options.length ? q.matching.options : opts;
      mopts.forEach((o, i) => {
        const text = typeof o === 'string' ? o : (o && o.text) || '';
        const letter = (o && o.letter) || String.fromCharCode(65 + i);
        lines.push(`${letter}. ${text}`);
      });
      lines.push('作答要求：按左侧待匹配项顺序一一匹配右侧答案。answer 返回字符串数组，长度等于左侧项数，每项填写对应的右侧答案原文或字母，例如 ["access","potential"]');
      return lines.join('\n');
    }
    const lines = [`题型：${answer.typeName(q.type)}`, `题干：${q.question || q.stem || ''}`];
    const blanks = typeof answer.fillBlankCount === 'function' ? answer.fillBlankCount(q) : 0;
    if (blanks > 1) {
      lines.push(`作答要求：本题共有 ${blanks} 个空，answer 必须返回长度恰好为 ${blanks} 的字符串数组，按空格顺序逐空填写，不能漏项，也不要把多个空合并成一项。`);
    }
    if (opts.length) {
      lines.push('选项：');
      opts.forEach((o, i) => {
        const text = typeof o === 'string' ? o : (o && o.text) || '';
        const letter = String.fromCharCode(65 + i);
        lines.push(`${letter}. ${text}`);
      });
    }
    return lines.join('\n');
  }

  function buildAiRequest(q, settings) {
    const s = settings || {};
    const customApiBase = String(s.customApiBase || '').trim().replace(/\/+$/, '');
    const customApiKey = String(s.customApiKey || '').trim();
    const customApiModel = String(s.customApiModel || '').trim();
    const custom = Boolean(customApiBase && customApiKey && customApiModel);
    const payload = {
      stream: false,
      temperature: 0,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(q) },
      ],
    };
    if (custom) {
      payload.model = customApiModel;
      return {
        custom: true,
        payload,
        headers: {
          'x-ai-channel': 'custom-api',
          'x-ai-credential': customApiKey,
          'x-ai-base-url': customApiBase,
          'x-ai-model': customApiModel,
        },
      };
    }
    return {
      custom: false,
      payload,
      headers: {
        'x-ai-channel': 'deepseek',
        'x-ai-credential': 'aitwo-server',
      },
    };
  }

  function createApi(storage) {
    function base() {
      const s = storage.getSettings();
      return String(s.apiBase || 'https://aitwo.icu/dt').replace(/\/+$/, '');
    }

    function authHeaders(extra) {
      const s = storage.getSettings();
      const headers = { ...(extra || {}) };
      if (s.apiKey) headers.Authorization = `Bearer ${s.apiKey}`;
      return headers;
    }

    async function parseResponse(res, label) {
      let json = null;
      try {
        json = JSON.parse(res.text);
      } catch {
        throw makeError(`${label || '服务'}返回了无法解析的内容（HTTP ${res.status}）`, 'BAD_RESPONSE', { status: res.status });
      }
      return { json, status: res.status };
    }

    async function signedPost(path, params, opts) {
      const options = opts || {};
      const encoded = await codec.encodeSignedPayload(params || {});
      const headers = authHeaders({
        'Content-Type': 'application/json',
        aka: encoded.aka,
        ...(options.headers || {}),
      });
      const res = await transport.request({
        method: 'POST',
        url: base() + path,
        headers,
        body: JSON.stringify(encoded.body),
        timeout: options.timeout || 30000,
      });
      const { json, status } = await parseResponse(res, '服务器');
      if (status >= 400 || (json && json.code !== 200)) {
        const code = (json && json.code) || status || 'API_ERROR';
        const msg = (json && (json.message || json.msg)) || `请求失败（HTTP ${status}）`;
        throw makeError(msg, code, { status, data: json && json.data });
      }
      return json;
    }

    function applyUserData(data) {
      const user = data && data.user ? data.user : data;
      const patch = {};
      if (data && data.api_key) patch.apiKey = String(data.api_key);
      if (user && typeof user === 'object') {
        if (user.username != null) patch.username = String(user.username);
        if (user.nickname != null) patch.nickname = String(user.nickname);
        if (user.score != null) patch.score = Number(user.score) || 0;
      }
      return storage.updateSettings(patch);
    }

    return {
      buildUserPrompt,
      SYSTEM_PROMPT,
      encode: codec.encodeSignedPayload,

      async loginWithPassword(username, password) {
        const json = await signedPost('/v1/user/login', {
          login_type: 'password',
          username: String(username || '').trim(),
          password: String(password || ''),
        });
        const data = json.data || {};
        const apiKey = data.api_key || (data.user && data.user.api_key) || '';
        if (apiKey) applyUserData({ ...data, api_key: apiKey });
        return { user: data.user || null, apiKey };
      },

      async loginWithKey(apiKey) {
        const key = String(apiKey || '').trim();
        if (!key) throw makeError('请输入 API Key', 'BAD_INPUT');
        const prev = storage.getSettings().apiKey;
        storage.updateSettings({ apiKey: key });
        try {
          const json = await signedPost('/v1/user/login', { login_type: 'apikey', api_key: key });
          applyUserData(json.data || {});
          return { user: (json.data && json.data.user) || null, apiKey: key };
        } catch (e) {
          storage.updateSettings({ apiKey: prev || '' });
          throw e;
        }
      },

      async fetchMe() {
        const s = storage.getSettings();
        if (!s.apiKey) return null;
        const json = await signedPost('/v1/user/info', {});
        return applyUserData(json.data || {});
      },

      async logout() {
        try {
          if (storage.getSettings().apiKey) await signedPost('/v1/user/logout', {});
        } catch {}
        storage.clearSession();
      },

      async getNotice() {
        const json = await signedPost('/v1/aiAskNotice', {});
        return (json.data && json.data.notice) || '';
      },

      async searchQuestion(q) {
        const params = {
          type: String(q.type || '0'),
          question: String(q.question || q.stem || ''),
          options: answer.optionTextsOf(q),
        };
        const json = await signedPost('/v1/question/search', params);
        const data = json.data || {};
        return data.answer == null ? '' : data.answer;
      },

      async searchYizhi(q) {
        const params = {
          type: String(q.type || '0'),
          question: String(q.question || q.stem || ''),
          options: answer.optionTextsOf(q),
        };
        const json = await signedPost('/v1/question/yizhi', params, { timeout: 12000 });
        const data = json.data || {};
        return data.answer == null ? '' : data.answer;
      },

      async syncQuestions(list, pageType) {
        if (!Array.isArray(list) || !list.length) return { added: 0 };
        const json = await signedPost('/v1/question/sync', {
          pageType: String(pageType || 'page'),
          questionList: list.slice(0, 200),
        });
        return json.data || { added: 0 };
      },

      async askAi(q) {
        const s = storage.getSettings();
        if (!s.apiKey) throw makeError('请先登录后再使用 AI 答题', 'LOGIN_REQUIRED');
        const reqSpec = buildAiRequest(q, s);
        const res = await transport.request({
          method: 'POST',
          url: `${base()}/ai/chat`,
          headers: authHeaders({
            'Content-Type': 'application/json',
            ...reqSpec.headers,
          }),
          body: JSON.stringify(reqSpec.payload),
          timeout: 150000,
        });
        const { json, status } = await parseResponse(res, 'AI 服务');
        if (status >= 400 || (json && json.error)) {
          const errObj = (json && json.error) || {};
          const code = errObj.code || status || 'AI_ERROR';
          const msg =
            errObj.message ||
            (code === 402 || /INSUFFICIENT_POINTS/.test(String(code))
              ? '积分不足，请先到充值页充值后再使用 AI 答题'
              : `AI 请求失败（HTTP ${status}）`);
          throw makeError(msg, code, { status, data: json });
        }
        const content =
          (json &&
            json.choices &&
            json.choices[0] &&
            json.choices[0].message &&
            (typeof json.choices[0].message.content === 'string'
              ? json.choices[0].message.content
              : Array.isArray(json.choices[0].message.content)
                ? json.choices[0].message.content.map((x) => (x && x.text) || '').join('')
                : '')) ||
          '';
        const extracted = answer.extractAiAnswer(content);
        const raw = extracted == null ? content : extracted;
        const canonical = answer.normalizeAnswer(q, raw);
        if (!canonical.length) {
          throw makeError('AI 未返回可用答案', 'AI_EMPTY_ANSWER', { raw: content });
        }
        if (!answer.matchingAnswerComplete(q, canonical)) {
          throw makeError('AI 返回的匹配题答案不完整，请重试', 'AI_EMPTY_ANSWER', { raw: content });
        }
        if (!answer.fillAnswerComplete(q, canonical)) {
          const need = answer.fillBlankCount(q);
          throw makeError(`AI 返回的填空题答案不完整（共 ${need} 空，仅返回 ${canonical.length} 项），请重试`, 'AI_EMPTY_ANSWER', {
            raw: content,
          });
        }
        return { answer: canonical, raw, content };
      },

      async fetchCustomModels(apiBase, apiKey) {
        const rawBase = String(apiBase || '').trim().replace(/\/+$/, '');
        const key = String(apiKey || '').trim();
        if (!rawBase || !/^https:\/\//i.test(rawBase)) {
          throw makeError('三方 API 地址必须是 https:// 开头', 'CUSTOM_API_INVALID');
        }
        if (!key) throw makeError('请先填写三方 API Key', 'CREDENTIAL_MISSING');
        if (!storage.getSettings().apiKey) {
          throw makeError('请先登录账号后再自动识别模型', 'LOGIN_REQUIRED');
        }
        let res;
        try {
          res = await transport.request({
            method: 'GET',
            url: `${base()}/ai/models`,
            headers: authHeaders({
              Accept: 'application/json',
              'x-ai-base-url': rawBase,
              'x-ai-credential': key,
            }),
            timeout: 18000,
          });
        } catch (e) {
          throw makeError((e && e.message) || '自动识别模型失败，请检查网络', (e && e.code) || 'NETWORK_ERROR');
        }
        let json = null;
        try {
          json = JSON.parse(res.text);
        } catch {}
        if (res.status >= 400 || (json && json.error)) {
          const err = (json && json.error) || {};
          throw makeError(err.message || `自动识别模型失败（HTTP ${res.status}）`, err.code || res.status || 'MODELS_FAILED', { status: res.status });
        }
        const rawList = (json && (json.models || json.data)) || [];
        const models = [];
        for (const it of Array.isArray(rawList) ? rawList : []) {
          const id = typeof it === 'string' ? it : it && (it.id || it.name);
          const s = id ? String(id).trim() : '';
          if (s && !models.includes(s)) models.push(s);
        }
        if (!models.length) throw makeError('该服务未返回模型列表，请手动填写模型名称', 'MODELS_EMPTY');
        return models;
      },

      async checkUpdate() {
        const url = `${base()}/api/version?script=independent&t=${Date.now()}`;
        let res;
        try {
          res = await transport.request({
            method: 'GET',
            url,
            headers: { Accept: 'application/json' },
            timeout: 12000,
          });
        } catch (e) {
          throw makeError((e && e.message) || '检查更新失败，请检查网络', (e && e.code) || 'NETWORK_ERROR');
        }
        let json = null;
        try {
          json = JSON.parse(res.text);
        } catch {}
        if (res.status >= 400 || !json || typeof json !== 'object') {
          throw makeError('检查更新失败：服务端返回异常', 'BAD_RESPONSE', { status: res.status });
        }
        const data = json.data && typeof json.data === 'object' ? json.data : json;
        const latest = String(data.version || json.version || '').trim();
        if (!latest) throw makeError('检查更新失败：未获取到版本号', 'BAD_RESPONSE');
        const fallbackDownload = `${base()}/${(App.meta && App.meta.updateFile) || 'independent.user.js'}`;
        const current = (App.meta && App.meta.version) || '';
        let downloadUrl = String(data.download || json.download || '');
        if (!downloadUrl || !/\.user\.js(\?|$)/i.test(downloadUrl) || /\/index\.html?\//i.test(downloadUrl)) {
          downloadUrl = fallbackDownload;
        }
        let homeUrl = String(data.home || json.home || '');
        if (!homeUrl || /\/index\.html?\//i.test(homeUrl)) homeUrl = `${base()}/`;
        return {
          current,
          latest,
          hasUpdate: utils.compareVersions(latest, current) > 0,
          download: downloadUrl,
          home: homeUrl,
          updatedAt: String(data.code_updated_at || data.updated_at || json.code_updated_at || ''),
        };
      },

      openUpdate(url, latest) {
        const s = storage.getSettings();
        const raw = String(url || `${base()}/${(App.meta && App.meta.updateFile) || 'independent.user.js'}`);
        const sep = raw.includes('?') ? '&' : '?';
        const target = `${raw}${sep}v=${encodeURIComponent(String(latest || Date.now()))}&t=${Date.now()}`;
        try {
          global.open(target, '_blank', 'noopener');
        } catch {
          try {
            global.location.href = target;
          } catch {}
        }
        return target;
      },

      openSitePage(page) {
        const s = storage.getSettings();
        const target = String(page || '').replace(/^\/+/, '');
        const url = target ? `${base()}/${target}` : `${base()}/`;
        global.open(url, '_blank', 'noopener');
      },
    };
  }

  App.api = { createApi, makeError, buildUserPrompt, buildAiRequest, SYSTEM_PROMPT };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/core/engine.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const { answer, utils } = App;

  function isInsufficientPoints(e) {
    if (!e) return false;
    if (Number(e.code) === 402) return true;
    return /INSUFFICIENT_POINTS|积分不足/i.test(`${e.code || ''} ${e.message || ''}`);
  }

  function isLoginError(e) {
    return e && (Number(e.code) === 401 || /LOGIN_REQUIRED|未登录|API Key 无效/i.test(`${e.code || ''} ${e.message || ''}`));
  }

  function randomAnswerFor(q) {
    const type = String((q && q.type) || '0');
    const options = (q && Array.isArray(q.options) ? q.options : [])
      .map((o) => (typeof o === 'string' ? o : (o && o.text) || ''))
      .map((s) => String(s || '').trim())
      .filter(Boolean);
    if (!options.length) return [];
    const pick = () => options[Math.floor(Math.random() * options.length)];
    if (type === '1') {
      const count = 1 + Math.floor(Math.random() * options.length);
      const idx = options.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      return idx
        .slice(0, count)
        .sort((a, b) => a - b)
        .map((i) => options[i]);
    }
    if (type === '0' || type === '3') return [pick()];
    return [];
  }

  function createEngine(ctx) {
    const { storage, api } = ctx;

    function withRandomFallback(q, error, code) {
      const s = storage.getSettings();
      if (s.randomAnswer) {
        const rnd = randomAnswerFor(q);
        if (rnd.length) return { answer: rnd, source: '随机', raw: rnd, code: '' };
      }
      return { answer: [], source: '', error, code };
    }

    async function solveOne(q, run) {
      const settings = storage.getSettings();
      if (!settings.apiKey) {
        return { answer: [], source: '', error: '请先登录账号后再使用题库 / AI 答题', code: 'LOGIN_REQUIRED' };
      }

      const cached = storage.getCached(q);
      if (cached) {
        const ans = answer.normalizeAnswer(q, cached.answer);
        if (ans.length && answer.matchingAnswerComplete(q, ans) && answer.fillAnswerComplete(q, ans)) {
          return { answer: ans, source: '本地缓存', raw: cached.answer };
        }
      }

      try {
        const raw = await api.searchQuestion(q);
        const ans = answer.normalizeAnswer(q, raw);
        if (ans.length && answer.matchingAnswerComplete(q, ans) && answer.fillAnswerComplete(q, ans)) {
          storage.putCached(q, ans, '题库');
          return { answer: ans, source: '题库', raw };
        }
      } catch (e) {
        if (isLoginError(e)) {
          return { answer: [], source: '', error: e.message || '登录已失效，请重新登录', code: e.code || 401 };
        }
        if (isInsufficientPoints(e)) {
          return { answer: [], source: '', error: e.message || '积分不足', code: 402 };
        }
        // 题库查询失败不阻塞一之题库与 AI 兜底
      }

      if (String(q.type || '') !== 'matching' && settings.useYizhi !== false && typeof api.searchYizhi === 'function') {
        try {
          const yizhiRaw = await api.searchYizhi(q);
          const yizhiAns = answer.normalizeAnswer(q, yizhiRaw);
          if (yizhiAns.length && answer.fillAnswerComplete(q, yizhiAns)) {
            storage.putCached(q, yizhiAns, '一之题库');
            return { answer: yizhiAns, source: '一之题库', raw: yizhiRaw };
          }
        } catch (e) {
          if (isLoginError(e)) {
            return { answer: [], source: '', error: e.message || '登录已失效，请重新登录', code: e.code || 401 };
          }
          // 一之题库不可用时不阻塞 AI 兜底
        }
      }

      if (run.aiDisabled) {
        return { answer: [], source: '', error: run.aiDisabledReason || 'AI 已跳过', code: 'AI_SKIPPED' };
      }

      const live = storage.getSettings();
      const aiMode = live.aiMode || (live.useAI === false ? 'off' : 'auto');
      const allowAi = aiMode === 'auto' || (aiMode === 'manual' && run.manual);
      if (!allowAi) {
        const msg =
          aiMode === 'manual'
            ? '题库与一之题库未命中，当前为仅手动模式（点击「一键答题」可手动 AI 补答）'
            : '题库与一之题库未命中，且已关闭 AI 答题';
        return withRandomFallback(q, msg, 'NO_ANSWER');
      }

      try {
        const aiRes = await api.askAi(q);
        storage.putCached(q, aiRes.answer, 'AI');
        return { answer: aiRes.answer, source: 'AI', raw: aiRes.answer };
      } catch (e) {
        if (isInsufficientPoints(e)) {
          run.aiDisabled = true;
          run.aiDisabledReason = e.message || '积分不足，已停止后续 AI 尝试';
          return { answer: [], source: '', error: run.aiDisabledReason, code: 402 };
        }
        if (isLoginError(e)) {
          run.aiDisabled = true;
          run.aiDisabledReason = e.message || '登录已失效';
          return { answer: [], source: '', error: run.aiDisabledReason, code: e.code || 401 };
        }
        return withRandomFallback(q, e.message || 'AI 答题失败', e.code || 'AI_ERROR');
      }
    }

    async function solveBatch(questions, options) {
      const opts = options || {};
      const signal = opts.signal;
      const run = { aiDisabled: false, aiDisabledReason: '', manual: Boolean(opts.manual) };
      const syncMap = new Map();
      const results = [];
      const total = questions.length;
      let processed = 0;
      let answered = 0;
      let randomCount = 0;
      let skippedCount = 0;

      const readApply = () =>
        typeof opts.autoApply === 'function' ? Boolean(opts.autoApply()) : opts.autoApply !== false;
      const readCollect = () =>
        typeof opts.autoCollect === 'function' ? Boolean(opts.autoCollect()) : opts.autoCollect !== false;

      for (let i = 0; i < questions.length; i++) {
        if (signal && signal.aborted) break;
        const q = questions[i];
        let skipped = false;
        if (typeof opts.shouldSkip === 'function') {
          try {
            skipped = Boolean(opts.shouldSkip(q));
          } catch {
            skipped = false;
          }
        }
        if (skipped) {
          skippedCount++;
          const skippedResult = {
            index: i,
            id: q.id,
            skipped: true,
            answer: [],
            source: '已跳过',
            error: '',
            applied: false,
            applyError: '',
          };
          results.push(skippedResult);
          processed++;
          if (typeof opts.onQuestion === 'function') opts.onQuestion(i, skippedResult);
          if (typeof opts.onProgress === 'function') opts.onProgress(processed, total);
          continue;
        }

        let outcome;
        try {
          outcome = await solveOne(q, run);
        } catch (e) {
          outcome = { answer: [], source: '', error: e.message || '处理失败', code: e.code || 'ERROR' };
        }

        const autoApplyOn = readApply();
        const autoCollectOn = readCollect();
        let applied = false;
        let applyError = '';
        const hasAnswer = Array.isArray(outcome.answer) && outcome.answer.length > 0;
        if (hasAnswer) {
          answered++;
          if (outcome.source === '随机') randomCount++;
          if (autoApplyOn && typeof opts.apply === 'function') {
            try {
              const res = await opts.apply(q, outcome.answer);
              applied = Boolean(res && res.applied);
              if (!applied && res && res.reason) applyError = res.reason;
            } catch (e) {
              applyError = e.message || '自动填入失败';
            }
          }
          if (autoCollectOn && outcome.source !== '随机') {
            const optsText = answer.optionTextsOf(q);
            const hash = answer.questionHash(String(q.type || '0'), q.question || q.stem || '', optsText);
            if (!syncMap.has(hash)) {
              syncMap.set(hash, {
                type: String(q.type || '0'),
                question: String(q.question || q.stem || ''),
                options: optsText,
                answer: outcome.answer,
                hash,
                source: outcome.source,
              });
            }
          }
        }

        const result = {
          index: i,
          id: q.id,
          skipped: false,
          answer: outcome.answer || [],
          source: outcome.source || '',
          error: outcome.error || '',
          code: outcome.code || '',
          applied,
          applyError,
        };
        results.push(result);
        processed++;
        if (typeof opts.onQuestion === 'function') opts.onQuestion(i, result);
        if (typeof opts.onProgress === 'function') opts.onProgress(processed, total);
      }

      let syncResult = { added: 0 };
      let syncError = '';
      if (readCollect() && syncMap.size && !(signal && signal.aborted)) {
        try {
          syncResult = await api.syncQuestions(Array.from(syncMap.values()), opts.pageType || 'page');
        } catch (e) {
          syncError = e.message || '题库收录失败';
        }
      }

      return {
        total,
        processed,
        answered,
        randomCount,
        skippedCount,
        results,
        syncAdded: Number(syncResult && syncResult.added) || 0,
        syncError,
        aiDisabledReason: run.aiDisabledReason,
      };
    }

    return { solveOne, solveBatch };
  }

  App.engine = { createEngine, isInsufficientPoints, isLoginError, randomAnswerFor };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/adapters/base.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const { answer, utils } = App;

  const DEFAULT_CONTAINER_SELECTORS = [
    '[data-question-id]',
    '[data-question]',
    '[class*="question-item"]',
    '[class*="questionItem"]',
    '[class*="exam-question"]',
    '[class*="examQuestion"]',
    '[class*="exam-item"]',
    '[class*="examItem"]',
    '[class*="subject-item"]',
    '[class*="subjectItem"]',
    '[class*="topic-item"]',
    '[class*="topicItem"]',
    '[class*="quiz-item"]',
    '[class*="quizItem"]',
    '[class*="ques-item"]',
    '[class*="quesItem"]',
    '[class*="questionLi"]',
    '[class*="TiMu"]',
    '[class*="timu"]',
    '.question',
    '.subject',
    '.topic',
    '.exam-item',
  ];

  const DEFAULT_STEM_SELECTORS = [
    '.question-title',
    '.questionTitle',
    '.stem',
    '.subject-title',
    '.subjectTitle',
    '.timu-title',
    '.TiMu .Zy_TItle',
    '.topic-title',
    '.topicTitle',
    '.mark_name',
    '.q-title',
    '.qTitle',
    '.title-content',
  ];

  const DEFAULT_OPTION_SELECTORS = [
    '.option-item',
    '.optionItem',
    '.choice-item',
    '.choiceItem',
    '.answer-item',
    '.answerItem',
    '.option',
    '.choice',
    '[class*="option-item"]',
    '[class*="choice-item"]',
  ];

  function textOf(el) {
    if (!el) return '';
    return utils.normalizeText(el.innerText || el.textContent || '');
  }

  function waitMs(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function isVisible(el) {
    if (!el) return false;
    if (typeof el.getBoundingClientRect !== 'function') return true;
    try {
      const view = el.ownerDocument && el.ownerDocument.defaultView;
      if (view && view.getComputedStyle) {
        const cs = view.getComputedStyle(el);
        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
      }
      const r = el.getBoundingClientRect();
      if (r && (r.width > 0 || r.height > 0)) return true;
      if (typeof el.getClientRects === 'function' && el.getClientRects().length) return true;
      // 某些测试环境或尚未布局的节点：没有尺寸信息时不直接判不可见
      return !(el.ownerDocument && el.ownerDocument.defaultView);
    } catch {
      return true;
    }
  }

  function nodeDepth(el) {
    let d = 0;
    let p = el && el.parentElement;
    while (p && d < 100) {
      d++;
      p = p.parentElement;
    }
    return d;
  }

  function stripQuestionPrefix(text) {
    return String(text || '')
      .replace(/^\s*第\s*\d+\s*题[\s\.、．:：]*/, '')
      .replace(/^\s*(?:第\s*)?\d+\s*[\.、．)）:：]\s*/, '')
      .replace(/^\s*[\(（]\s*\d+\s*[\)）]\s*/, '')
      .replace(/^\s*(?:question|q)\s*\d+\s*[:：.)]\s*/i, '')
      .replace(/^\s*【\s*(?:单选|多选|判断|填空|简答|单选题|多选题|判断题|填空题|简答题|不定项)\s*】\s*/i, '')
      .replace(/\s*[\(（]\s*\d+(?:\.\d+)?\s*分\s*[\)）]\s*$/g, '')
      .trim();
  }

  function cleanOptionText(text, letter) {
    let s = utils.normalizeText(text);
    // 只剥离带分隔符的选项前缀，避免把 "B. by asking a question" 清洗成 "y asking a question"
    if (letter) {
      const safeLetter = String(letter).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      s = s.replace(new RegExp(`^${safeLetter}(?:\\s*[\\.、．)）:：]\\s*|\\s+)`, 'i'), '');
    }
    s = s.replace(/^[A-HＡ-Ｈ]\s*[\.、．)）:：]\s*/i, '');
    return s.trim();
  }

  function isOptionLike(el, node) {
    if (!el || el === node) return false;
    const cls = `${el.className || ''} ${el.id || ''}`.toLowerCase();
    if (/option|choice|answer-item|answeritem|option-item|optionitem|choice-item/.test(cls)) return true;
    const hasChoiceInput = el.querySelector && el.querySelector('input[type="radio"], input[type="checkbox"]');
    if (hasChoiceInput) return true;
    const t = textOf(el);
    return /^[A-HＡ-Ｈ]\s*[\.、．)）]/.test(t) && t.length <= 220;
  }

  class QuestionAdapter {
    constructor(config) {
      const cfg = config || {};
      this.id = cfg.id || 'generic';
      this.name = cfg.name || '通用页面';
      this.hosts = Array.isArray(cfg.hosts) ? cfg.hosts : [];
      this.containerSelectors = cfg.containerSelectors || DEFAULT_CONTAINER_SELECTORS;
      this.stemSelectors = cfg.stemSelectors || DEFAULT_STEM_SELECTORS;
      this.optionSelectors = cfg.optionSelectors || DEFAULT_OPTION_SELECTORS;
      this.maxQuestions = cfg.maxQuestions || 200;
    }

    matches(url) {
      let hostname = '';
      try {
        hostname = new URL(url || (global.location && global.location.href) || 'https://localhost').hostname;
      } catch {
        hostname = '';
      }
      if (!this.hosts.length) return false;
      return this.hosts.some((pattern) => hostMatches(hostname, pattern));
    }

    detectPageType() {
      const url = String((global.location && global.location.href) || '');
      const title = String((global.document && global.document.title) || '');
      const bodyText = String((global.document && global.document.body && global.document.body.textContent) || '').slice(0, 4000);
      const hay = `${url} ${title} ${bodyText}`;
      if (/考试|exam|期末|期中|补考|final/i.test(hay)) return { code: 'exam', label: '考试' };
      if (/作业|homework|assignment/i.test(hay)) return { code: 'homework', label: '作业' };
      if (/章节|测验|随堂|单元测试|chapter|quiz/i.test(hay)) return { code: 'chapter', label: '章节测验' };
      if (/练习|自测|刷题|practice/i.test(hay)) return { code: 'quiz', label: '练习' };
      return { code: 'page', label: '页面' };
    }

    queryRoot() {
      return (global.document && global.document.body) || null;
    }

    collectCandidateNodes() {
      const root = this.queryRoot();
      if (!root) return [];
      const set = new Set();
      for (const sel of this.containerSelectors) {
        try {
          root.querySelectorAll(sel).forEach((el) => set.add(el));
        } catch {}
      }
      const all = Array.from(set).filter((el) => el && isVisible(el));
      const filtered = all.filter((el) => {
        const t = textOf(el);
        if (t.length < 3) return false;
        // 国开 LMS 的纯文字材料/阅读理解说明节点 li.subject.text 没有作答控件，不是题目
        const cn = String(el.className || '');
        if (/\bsubject\b/.test(cn) && /\btext\b/.test(cn)) {
          try {
            if (!el.querySelector('textarea, input:not([type="hidden"]), select, [contenteditable="true"], .simditor, .matching-answer-box')) return false;
          } catch {}
        }
        if (/option-item|optionItem|choice-item|choiceItem|answer-item|answerItem/i.test(cn)) return false;
        const controls = el.querySelectorAll('input[type="radio"], input[type="checkbox"], input[type="text"], textarea, [contenteditable="true"]');
        const hasControl = controls.length > 0;
        const optionRows = el.querySelectorAll('li, label, .option, .choice, [class*="option"], [class*="choice"]').length;
        const looksLikeStem = /题|选择|判断|填空|简答/.test(t.slice(0, 80));
        return hasControl || (optionRows >= 2 && looksLikeStem) || (t.length >= 12 && /question|subject|topic|timu|ques/i.test(`${el.className || ''} ${el.id || ''}`));
      });
      filtered.sort((a, b) => nodeDepth(b) - nodeDepth(a));
      const kept = [];
      for (const el of filtered) {
        const t = textOf(el);
        // 跳过单独选项行
        if (/^[A-HＡ-Ｈ]\s*[\.、．)）]/.test(t) && t.length < 260 && el.querySelectorAll('input').length <= 1) continue;
        if (kept.some((k) => el.contains(k) && k !== el)) continue;
        if (kept.some((k) => k.contains(el) && k !== el)) continue;
        kept.push(el);
        if (kept.length >= this.maxQuestions) break;
      }
      // 恢复文档顺序
      kept.sort((a, b) => {
        if (a === b) return 0;
        const pos = a.compareDocumentPosition ? a.compareDocumentPosition(b) : 0;
        return pos & 4 ? -1 : pos & 2 ? 1 : 0;
      });
      return kept;
    }

    findQuestionNodes() {
      return this.collectCandidateNodes();
    }

    extractMatching(node) {
      if (!node) return null;
      let container = null;
      try {
        if (node.matches && node.matches('.matching-answer-box')) container = node;
        else if (node.querySelector) container = node.querySelector('.matching-answer-box');
      } catch {}
      if (!container && node.querySelector) {
        try {
          const poolCandidate = node.querySelector('#cloneable-source, .answer-pool .pool, .answer-pool [drag-cloneable], [drag-cloneable][drag-type="from"]');
          if (poolCandidate) container = (poolCandidate.closest && poolCandidate.closest('.matching-answer-box')) || node;
        } catch {}
      }
      if (!container || !container.querySelector) return null;
      let poolEl = null;
      try {
        poolEl = container.querySelector('#cloneable-source, .answer-pool .pool, .pool[drag-type="from"], [drag-cloneable][drag-type="from"]');
      } catch {}
      if (!poolEl) {
        try {
          poolEl = container.querySelector('.answer-pool');
        } catch {}
      }
      if (!poolEl) return null;

      const options = [];
      const seenIds = new Set();
      let poolNodes = [];
      try {
        poolNodes = Array.from(poolEl.querySelectorAll('.clone-area')).filter((el) => isVisible(el));
      } catch {}
      for (const el of poolNodes) {
        const cw = el.querySelector('.content-wrapper') || el.querySelector('match-subject-info') || el;
        let text = textOf(cw).trim();
        if (!text) text = textOf(el).trim();
        if (!text) continue;
        const id = String((el.getAttribute && el.getAttribute('data-drag-node-id')) || '').trim();
        if (id && seenIds.has(id)) continue;
        if (id) seenIds.add(id);
        options.push({ text, letter: String.fromCharCode(65 + options.length), id, el });
        if (options.length >= 30) break;
      }
      if (!options.length) return null;

      const rowEls = [];
      try {
        container.querySelectorAll('ul > li').forEach((li) => {
          if (li.querySelector && li.querySelector('.list-panel.option, [drag-type="to"], [drag-cloneable][drag-type="to"]')) rowEls.push(li);
        });
      } catch {}
      if (!rowEls.length) {
        try {
          container.querySelectorAll('.list-panel.option, [drag-type="to"]').forEach((el) => {
            if (el.closest && el.closest('li')) rowEls.push(el.closest('li'));
            else rowEls.push(el);
          });
        } catch {}
      }

      const rows = [];
      const seenTargets = new Set();
      for (const row of rowEls) {
        let target = null;
        try {
          if (row.matches && row.matches('.list-panel.option, [drag-type="to"]')) target = row;
          else if (row.querySelector) target = row.querySelector('.list-panel.option, [drag-cloneable][drag-type="to"], [drag-type="to"]');
        } catch {}
        if (!target || seenTargets.has(target)) continue;
        seenTargets.add(target);
        let desc = '';
        try {
          let descEl = row.querySelector ? row.querySelector('.list-panel:not(.option):not(.option-fill):not([drag-type="to"])') : null;
          if (descEl) desc = textOf(descEl).trim();
          if (!desc && row.cloneNode) {
            const clone = row.cloneNode(true);
            clone.querySelectorAll('.list-panel.option, [drag-type="to"], .line').forEach((x) => x.remove());
            desc = textOf(clone).trim();
          }
        } catch {}
        if (!desc || /^(信息|info|请从右侧拖入答案|please drag in answer from the right)$/i.test(desc)) continue;
        let currentText = '';
        let currentId = '';
        try {
          const clone = target.querySelector('.clone-area') || (target.matches && target.matches('.clone-area') ? target : null);
          if (clone) {
            currentText = textOf(clone.querySelector('.content-wrapper') || clone).trim();
            currentId = String((clone.getAttribute && clone.getAttribute('data-drag-node-id')) || '').trim();
          }
        } catch {}
        rows.push({ index: rows.length, desc, targetEl: target, currentText, currentId });
        if (rows.length >= 30) break;
      }
      if (!rows.length) return null;
      return { container, poolEl, rows, options };
    }

    parseInlineChoiceOptions(text) {
      const raw = utils.toHalfWidth(String(text || '')).replace(/\s+/g, ' ');
      if (!raw) return [];
      const markers = [];
      const re = /(?:^|[\s：:；;，,、])([A-H])\s*[:：\.、．)）]\s*/g;
      let m;
      while ((m = re.exec(raw))) {
        const letter = m[1].toUpperCase();
        const markerStart = m.index + m[0].indexOf(m[1]);
        const contentStart = m.index + m[0].length;
        markers.push({ letter, markerStart, contentStart });
        if (markers.length > 30) break;
      }
      const seq = [];
      for (const mk of markers) {
        if (mk.letter.charCodeAt(0) - 65 === seq.length) seq.push(mk);
      }
      if (seq.length < 2) return [];
      const out = [];
      for (let i = 0; i < seq.length; i++) {
        const end = i + 1 < seq.length ? seq[i + 1].markerStart : raw.length;
        const text = raw.slice(seq[i].contentStart, end).replace(/[\s，,；;、]+$/g, '').trim();
        if (!text) continue;
        out.push({ text, letter: seq[i].letter });
      }
      return out;
    }

    choiceOptionsForMapping(q) {
      const raw = Array.isArray(q && q.options) ? q.options : [];
      const valid = raw.filter((o) => {
        const t = typeof o === 'string' ? o : String((o && (o.text || o.label || o.value)) || '');
        return Boolean(t.trim()) && t.length <= 500;
      });
      const textOfOpt = (o) => (typeof o === 'string' ? o : String((o && (o.text || o.label || o.value)) || '')).trim();
      const suspicious =
        valid.length < 2 ||
        valid.every((o) => /^[A-H]$/i.test(textOfOpt(o))) ||
        valid.some((o) => this.parseInlineChoiceOptions(textOfOpt(o)).length >= 2);
      if (!suspicious && valid.length >= 2) return valid;
      const parsed = this.parseInlineChoiceOptions(q && q.question);
      if (parsed.length >= 2) return parsed;
      return valid;
    }

    extractOptions(node) {
      const set = new Set();
      const selectors = [...this.optionSelectors, 'label', 'li'];
      for (const sel of selectors) {
        try {
          node.querySelectorAll(sel).forEach((el) => set.add(el));
        } catch {}
      }
      let candidates = Array.from(set).filter((el) => {
        if (!el || el === node) return false;
        const t = textOf(el);
        if (!t || t.length > 500) return false;
        if (/button|submit|next|prev|上一题|下一题|提交|保存/.test(t)) return false;
        const hasInput = Boolean(el.querySelector('input[type="radio"], input[type="checkbox"]'));
        const cls = String(el.className || '').toLowerCase();
        if (el.tagName === 'SELECT' || (el.querySelector && el.querySelector('select'))) return false;
        if (/(?:^|\s)(?:select|dropdown|combobox|el-select|ant-select|ivu-select)(?:\s|$)/i.test(cls)) return false;
        if (/^请选择/.test(t) && t.length <= 12) return false;
        // 外层容器如果包含整组选项，不能当作单个选项（否则多个空都会被映射成 A）
        if (this.parseInlineChoiceOptions(t).length >= 2) return false;
        const classLike = /option|choice|answer-item|answeritem/.test(cls);
        const letterLike = /^[A-HＡ-Ｈ]\s*[\.、．)）:：]/.test(t);
        return hasInput || classLike || letterLike;
      });

      // 只保留最内层选项节点，并避免同一个 input 对应多个候选
      candidates.sort((a, b) => nodeDepth(b) - nodeDepth(a));
      const kept = [];
      for (const el of candidates) {
        if (kept.some((k) => el.contains(k) || k.contains(el))) continue;
        kept.push(el);
      }
      kept.sort((a, b) => {
        const pos = a.compareDocumentPosition ? a.compareDocumentPosition(b) : 0;
        return pos & 4 ? -1 : pos & 2 ? 1 : 0;
      });

      const options = [];
      const seen = new Set();
      for (const el of kept) {
        const input = el.querySelector('input[type="radio"], input[type="checkbox"]');
        let rawText = textOf(el);
        if (!rawText && el.closest) rawText = textOf(el.closest('label'));
        if (!rawText) continue;
        if (this.parseInlineChoiceOptions(rawText).length >= 2) continue;
        let letter = '';
        const lm = rawText.match(/^([A-HＡ-Ｈ])\s*[\.、．)）:：]/);
        if (lm) letter = utils.toHalfWidth(lm[1]).toUpperCase();
        const text = cleanOptionText(rawText, letter);
        if (!text) continue;
        if (!letter) letter = String.fromCharCode(65 + options.length);
        const dedupeKey = `${letter}::${utils.normalizeKeyText(text)}`;
        if (seen.has(dedupeKey)) continue;
        seen.add(dedupeKey);
        options.push({ text, letter, el, input });
        if (options.length >= 16) break;
      }
      if (!options.length) {
        // 兜底：直接扫描 radio/checkbox，取其 label 或父节点文字
        const inputs = node.querySelectorAll('input[type="radio"], input[type="checkbox"]');
        inputs.forEach((input) => {
          if (options.length >= 16) return;
          let host = input.closest && input.closest('label');
          if (!host && input.closest) host = input.closest('li, .option, .choice, [class*="option"], [class*="choice"]');
          if (!host) host = input.parentElement;
          const rawText = textOf(host);
          const letter = String.fromCharCode(65 + options.length);
          const text = cleanOptionText(rawText, '');
          if (!text || seen.has(text)) return;
          seen.add(text);
          options.push({ text, letter, el: host, input });
        });
      }
      return options;
    }

    extractStem(node, options) {
      for (const sel of this.stemSelectors) {
        let found = null;
        try {
          found = node.querySelector(sel);
        } catch {}
        if (found) {
          const t = textOf(found);
          if (t.length >= 2) return stripQuestionPrefix(t);
        }
      }
      // 克隆节点并移除选项与控件后提取正文
      let clone = null;
      try {
        clone = node.cloneNode(true);
      } catch {}
      const root = clone || node;
      const removeSelectors = [
        ...this.optionSelectors,
        'label',
        'li',
        'button',
        'input',
        'textarea',
        'select',
        'script',
        'style',
        'svg',
        'canvas',
        'img',
        '[contenteditable="true"]',
      ];
      for (const sel of removeSelectors) {
        try {
          root.querySelectorAll(sel).forEach((el) => el.remove());
        } catch {}
      }
      let text = stripQuestionPrefix(textOf(root));
      if (!text) {
        const raw = textOf(node);
        const optionTexts = options.map((o) => o.text).filter(Boolean);
        text = raw;
        for (const ot of optionTexts) {
          if (ot.length >= 2) text = text.replace(ot, ' ');
        }
        text = text
          .split(/\n+/)
          .filter((line) => {
            const s = line.trim();
            if (!s) return false;
            if (/^[A-HＡ-Ｈ]\s*[\.、．)）]/.test(s)) return false;
            if (/^(提交|保存|下一题|上一题|交卷|标记|收藏|答题卡)/.test(s)) return false;
            return true;
          })
          .join(' ');
        text = stripQuestionPrefix(utils.normalizeText(text));
      }
      return text.slice(0, 2000);
    }

    studyContextFor(node) {
      // 国开阅读理解/材料题：前面的 li.subject.text 是整组说明或阅读材料，需带入后续小题题干
      let prev = node && node.previousElementSibling;
      let guard = 0;
      while (prev && guard++ < 30) {
        const cn = String(prev.className || '');
        if (/\bsubject\b/.test(cn) && /\btext\b/.test(cn)) {
          let desc = '';
          try {
            const el = prev.querySelector('.subject-description, .summary-title') || prev;
            desc = textOf(el).trim();
          } catch {}
          if (desc) return desc.slice(0, 800);
        }
        prev = prev.previousElementSibling;
      }
      return '';
    }

    extractInputs(node) {
      const result = [];
      const seen = new Set();
      const push = (el, kind, frame) => {
        if (!el || seen.has(el)) return;
        if (el.disabled) return;
        const type = String(el.getAttribute && el.getAttribute('type') || '').toLowerCase();
        if (type === 'hidden' || type === 'radio' || type === 'checkbox' || type === 'file' || type === 'submit' || type === 'button') return;
        const placeholder = `${el.getAttribute && el.getAttribute('placeholder') || ''} ${el.className || ''}`;
        if (/search|搜索/.test(placeholder)) return;
        // Simditor / 富文本工具栏里的原生 select、input（字号、格式等）不是答题控件，不能当成交互题下拉框
        const isCarrier = el.tagName === 'TEXTAREA' && (/short-answer-take|sim-editor/i.test(String(el.className || '')) || (el.getAttribute && el.getAttribute('sim-editor') != null));
        if (!isCarrier && kind !== 'editable' && kind !== 'custom-select' && el.closest && el.closest('.simditor, .simditor-toolbar, .ql-toolbar, .tox-tinymce-aux, .edui-toolbar')) return;
        seen.add(el);
        result.push(frame ? { el, kind, frame } : { el, kind });
      };
      node.querySelectorAll('textarea').forEach((el) => push(el, 'textarea'));
      // 国开 LMS 等平台的下拉框是 Vue 自定义组件 .custom-select（input.select-input + .select-item），
      // 不是原生 <select>，必须把宿主组件本身作为下拉控件，不能当普通文本框直接写 value
      node.querySelectorAll('.custom-select').forEach((host) => {
        if (!host.querySelector('input.select-input, input')) return;
        push(host, 'custom-select');
      });
      node.querySelectorAll('select').forEach((el) => push(el, 'select'));
      node.querySelectorAll('input').forEach((el) => {
        if (el.closest && el.closest('.custom-select')) return;
        const type = String(el.getAttribute('type') || 'text').toLowerCase();
        if (el.readOnly) return;
        if (type === 'text' || type === 'number' || !el.getAttribute('type')) push(el, 'text');
      });
      node.querySelectorAll('[contenteditable="true"], [contenteditable=""]').forEach((el) => push(el, 'editable'));
      // 富文本编辑器（UEditor / 学习通主观题等）经常把可编辑区域放在同源 iframe 中，隐藏 textarea 只是提交载体
      node.querySelectorAll('iframe').forEach((frame) => {
        try {
          const doc = frame.contentDocument;
          if (!doc) return;
          const body = doc.body;
          if (!body) return;
          const editable = doc.querySelector('[contenteditable="true"], [contenteditable=""]');
          if (editable) push(editable, 'editable', frame);
          else if (body.isContentEditable || doc.designMode === 'on') push(body, 'editable', frame);
        } catch {}
      });
      return result.slice(0, 30);
    }

    parseQuestion(node, index) {
      const matching = this.extractMatching(node);
      if (matching) {
        const stem = this.extractStem(node, []);
        const pageType = this.detectPageType();
        return {
          id: `dtq-${index + 1}`,
          index,
          pageType: pageType.code,
          pageTypeLabel: pageType.label,
          platform: this.name,
          element: node,
          question: stem,
          options: matching.options,
          inputs: [],
          type: 'matching',
          typeName: answer.typeName('matching'),
          matching,
        };
      }
      const options = this.extractOptions(node);
      const inputs = this.extractInputs(node);
      const inputKinds = [];
      node.querySelectorAll('input[type="radio"]').forEach(() => inputKinds.push('radio'));
      node.querySelectorAll('input[type="checkbox"]').forEach(() => inputKinds.push('checkbox'));
      for (const it of inputs) {
        if (it.kind === 'textarea') inputKinds.push('textarea');
        else if (it.kind === 'select' || it.kind === 'custom-select') inputKinds.push('select');
        else if (it.kind === 'editable' || it.kind === 'text') inputKinds.push('text');
      }
      let stem = this.extractStem(node, options);
      const contextText = this.studyContextFor(node);
      if (contextText && !stem.includes(contextText)) stem = `${contextText} ${stem}`.slice(0, 2000);
      const classHint = `${node.className || ''} ${node.getAttribute ? node.getAttribute('data-type') || '' : ''}`;
      const hintText = `${classHint} ${stem.slice(0, 120)}`;
      let type = answer.inferType({ hint: hintText, inputKinds, options });
      // 下拉选择式完形填空 / 完成句子：虽然题干可能给出 A-E 选项，但作答控件是多个 select
      const selectCount = inputs.filter((it) => it.kind === 'select' || it.kind === 'custom-select').length;
      const hasChoiceInput = inputKinds.some((k) => k === 'radio' || k === 'checkbox');
      if (selectCount > 1 || (selectCount === 1 && !hasChoiceInput)) type = '2';
      // 国开 LMS 简答题容器 li.subject.short_answer + Simditor 富文本编辑器
      let isShortAnswerRich = false;
      try {
        isShortAnswerRich = Boolean(
          node.querySelector('textarea.short-answer-take, .simditor .simditor-body, textarea[sim-editor]') ||
            /\bshort[_-]?answer\b/i.test(String(node.className || ''))
        );
      } catch {}
      if (isShortAnswerRich) type = '4';
      const pageType = this.detectPageType();
      return {
        id: `dtq-${index + 1}`,
        index,
        pageType: pageType.code,
        pageTypeLabel: pageType.label,
        platform: this.name,
        element: node,
        question: stem,
        options,
        inputs,
        type,
        typeName: answer.typeName(type),
      };
    }

    parseAll() {
      const nodes = this.findQuestionNodes();
      const out = [];
      for (let i = 0; i < nodes.length; i++) {
        const q = this.parseQuestion(nodes[i], i);
        if (q.question || q.options.length || q.inputs.length) out.push(q);
      }
      return out;
    }

    dispatchInput(el) {
      try {
        const view = el.ownerDocument && el.ownerDocument.defaultView;
        const Ev = (view && view.Event) || Event;
        el.dispatchEvent(new Ev('input', { bubbles: true, composed: true }));
        el.dispatchEvent(new Ev('change', { bubbles: true, composed: true }));
      } catch {}
    }

    setNativeValue(el, value) {
      try {
        const view = el.ownerDocument && el.ownerDocument.defaultView;
        const proto =
          el.tagName === 'TEXTAREA'
            ? view && view.HTMLTextAreaElement && view.HTMLTextAreaElement.prototype
            : el.tagName === 'SELECT'
              ? view && view.HTMLSelectElement && view.HTMLSelectElement.prototype
              : view && view.HTMLInputElement && view.HTMLInputElement.prototype;
        const desc = proto && Object.getOwnPropertyDescriptor(proto, 'value');
        if (desc && desc.set) desc.set.call(el, value);
        else el.value = value;
      } catch {
        try {
          el.value = value;
        } catch {}
      }
      this.dispatchInput(el);
      try {
        el.focus && el.focus();
        el.blur && el.blur();
      } catch {}
    }

    isSelectPlaceholderText(t) {
      const text = String(t || '').trim();
      return !text || /^(请选择|请选择答案|请选择选项|选择|请选|--+|—+|-+|please\s*select|select)$/i.test(text);
    }

    isCustomSelect(el) {
      return Boolean(el && el.classList && el.classList.contains('custom-select'));
    }

    customSelectInput(host) {
      return host ? host.querySelector('input.select-input, input') : null;
    }

    customSelectItems(host) {
      if (!host) return [];
      const list = [];
      const seen = new Set();
      const add = (n) => {
        if (!n || seen.has(n)) return;
        const label = textOf(n).trim();
        if (!label || /^(无匹配数据|暂无数据|无数据)$/.test(label)) return;
        seen.add(n);
        list.push({ el: n, label });
      };
      host.querySelectorAll('.select-dropdown .select-item, .select-item').forEach(add);
      // 兼容把下拉面板 teleport 到 body 的自定义组件
      const input = this.customSelectInput(host);
      const panelId = input && (input.getAttribute('aria-controls') || input.getAttribute('aria-owns'));
      if (panelId) {
        try {
          const panel = host.ownerDocument && host.ownerDocument.getElementById(panelId);
          if (panel) panel.querySelectorAll('.select-item, [role="option"]').forEach(add);
        } catch {}
      }
      return list;
    }

    customSelectSelectedLabel(host) {
      if (!host) return '';
      const input = this.customSelectInput(host);
      let val = input ? String(input.value == null ? '' : input.value).trim() : '';
      if (this.isSelectPlaceholderText(val)) {
        const sel = host.querySelector('.select-item.selected, .select-item.active, .select-item.is-selected, .select-value, .selected-item');
        val = sel ? textOf(sel).trim() : '';
      }
      return this.isSelectPlaceholderText(val) ? '' : val;
    }

    uiMultiselectInfo(el) {
      if (!el || String(el.tagName || '').toUpperCase() !== 'SELECT') return null;
      const doc = el.ownerDocument || global.document;
      if (!doc) return null;
      const id = String(el.id || '').trim();
      let button = null;
      try {
        if (id) button = doc.getElementById(`${id}_ms`);
      } catch {}
      if (!button) {
        const next = el.nextElementSibling;
        if (next && next.classList && next.classList.contains('ui-multiselect')) button = next;
      }
      let inputs = [];
      if (id) {
        try {
          inputs = Array.from(doc.getElementsByName(`multiselect_${id}`));
        } catch {}
      }
      if (!button && !inputs.length) return null;
      return { button, inputs, id };
    }

    hasUiMultiselect(el) {
      return Boolean(this.uiMultiselectInfo(el));
    }

    uiMultiselectVisibleLabel(info) {
      const button = info && info.button;
      if (!button) return '';
      let span = null;
      try {
        // 只找 button 的直接子 span，避免误选 .ui-multiselect-open 里面的图标 span
        const children = Array.from(button.children || []);
        span = children.find((s) => s && s.tagName === 'SPAN' && !/ui-multiselect-open/.test(String(s.className || ''))) || null;
      } catch {}
      if (!span) {
        try {
          const spans = Array.from(button.querySelectorAll(':scope > span'));
          span = spans.reverse().find((s) => !/ui-multiselect-open/.test(String(s.className || ''))) || null;
        } catch {}
      }
      return textOf(span || button).trim();
    }

    uiMultiselectUiAnswered(el) {
      const info = this.uiMultiselectInfo(el);
      if (!info) return true;
      if (info.button) {
        const label = this.uiMultiselectVisibleLabel(info);
        if (this.isSelectPlaceholderText(label)) return false;
      }
      if (info.inputs.length) {
        const val = String(el.value == null ? '' : el.value);
        const checked = info.inputs.filter((i) => i.checked);
        if (!checked.length) return false;
        if (val && !checked.some((i) => String(i.value) === val)) return false;
      }
      return true;
    }

    richHtmlIsEmpty(raw) {
      const html = String(raw == null ? '' : raw);
      if (/<img\b/i.test(html)) return false;
      const plain = html
        .replace(/<br\s*\/?>/gi, '')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;|&#160;|&#xa0;/gi, '')
        .replace(/&lt;|&gt;|&amp;/gi, (m) => ({ '&lt;': '<', '&gt;': '>', '&amp;': '&' }[m] || ''))
        .replace(/<[^>]*>/g, '')
        .replace(/[\s\u00a0\u200b-\u200d\ufeff]+/g, '');
      return !plain;
    }

    simditorFor(el) {
      if (!el) return null;
      try {
        const inside = el.closest && el.closest('.simditor');
        if (inside) return inside;
        // Simditor 实际渲染时常把 .simditor 插到隐藏 textarea 后面（同级兄弟，而非包裹）
        const check = (sib) => Boolean(sib && sib.nodeType === 1 && ((sib.matches && sib.matches('.simditor')) || (sib.querySelector && sib.querySelector('.simditor-body'))));
        let sib = el.nextElementSibling;
        for (let i = 0; sib && i < 3; i++, sib = sib.nextElementSibling) {
          if (check(sib)) return sib.matches && sib.matches('.simditor') ? sib : sib.querySelector('.simditor');
        }
        sib = el.previousElementSibling;
        for (let i = 0; sib && i < 3; i++, sib = sib.previousElementSibling) {
          if (check(sib)) return sib.matches && sib.matches('.simditor') ? sib : sib.querySelector('.simditor');
        }
        const scope = el.closest && el.closest('li.subject, .subject, .answer-area-container, .answer-content');
        if (scope) {
          const wraps = scope.querySelectorAll('.simditor');
          if (wraps.length === 1) return wraps[0];
        }
      } catch {}
      return null;
    }

    simditorBodyFor(el) {
      if (!el) return null;
      try {
        const wrap = (el.closest && el.closest('.simditor')) || this.simditorFor(el);
        if (!wrap) return null;
        return wrap.querySelector('.simditor-body, [contenteditable="true"]');
      } catch {
        return null;
      }
    }

    textareaForSimditor(wrap) {
      if (!wrap) return null;
      try {
        let ta = wrap.querySelector('textarea');
        if (ta) return ta;
        let sib = wrap.previousElementSibling;
        for (let i = 0; sib && i < 3; i++, sib = sib.previousElementSibling) {
          if (sib.tagName === 'TEXTAREA') return sib;
        }
        sib = wrap.nextElementSibling;
        for (let i = 0; sib && i < 3; i++, sib = sib.nextElementSibling) {
          if (sib.tagName === 'TEXTAREA') return sib;
        }
        const scope = wrap.closest && wrap.closest('li.subject, .subject, .answer-area-container, .answer-content');
        if (scope) {
          const list = Array.from(scope.querySelectorAll('textarea')).filter((t) => !t.closest('.simditor'));
          if (list.length === 1) return list[0];
        }
      } catch {}
      return null;
    }

    controlIsAnswered(ctrl) {
      if (!ctrl || !ctrl.el) return false;
      const el = ctrl.el;
      if (ctrl.kind === 'editable') {
        const body = this.simditorBodyFor(el) || el;
        return !this.richHtmlIsEmpty(body.innerHTML != null ? body.innerHTML : body.textContent || '');
      }
      if (ctrl.kind === 'select' || ctrl.kind === 'custom-select') return this.selectValueIsAnswered(el);
      if (ctrl.kind === 'textarea') {
        const body = this.simditorBodyFor(el);
        if (body) return !this.richHtmlIsEmpty(body.innerHTML != null ? body.innerHTML : body.textContent || '');
        if (/short-answer-take|sim-editor/i.test(String(el.className || '') + ' ' + String(el.getAttribute && el.getAttribute('sim-editor') != null ? 'sim-editor' : ''))) {
          return !this.richHtmlIsEmpty(el.value || el.innerHTML || '');
        }
        return String(el.value || '').trim().length > 0;
      }
      if (ctrl.kind === 'text' && el.readOnly) return false;
      return String(el.value || '').trim().length > 0;
    }

    selectValueIsAnswered(el) {
      if (!el) return false;
      if (this.isCustomSelect(el)) {
        return Boolean(this.customSelectSelectedLabel(el));
      }
      if (String(el.tagName || '').toUpperCase() !== 'SELECT') return false;
      const opts = Array.from(el.options || []);
      const idx = Number(el.selectedIndex);
      if (!(idx >= 0 && idx < opts.length)) return false;
      const opt = opts[idx];
      const txt = textOf(opt).trim();
      const val = String(el.value == null ? '' : el.value).trim();
      if (this.isSelectPlaceholderText(txt)) return false;
      if (!txt && !val) return false;
      // 被 ui-multiselect 插件增强的原生 select 会被隐藏，页面可见的是紧随其后的 button；
      // 只改了原生 select 但插件按钮/单选没有同步时，不算已作答
      if (this.hasUiMultiselect(el) && !this.uiMultiselectUiAnswered(el)) return false;
      return true;
    }

    selectRealOptions(el) {
      if (this.isCustomSelect(el)) {
        return this.customSelectItems(el)
          .filter((it) => !this.isSelectPlaceholderText(it.label))
          .map((it) => ({
            value: it.label,
            textContent: it.label,
            innerText: it.label,
            el: it.el,
          }));
      }
      return Array.from((el && el.options) || []).filter((o) => !this.isSelectPlaceholderText(textOf(o).trim()));
    }

    selectControlMatchesOption(el, opt) {
      if (!el || !opt) return false;
      const norm = (s) => utils.normalizeKeyText(String(s || '')).toLowerCase();
      const target = norm(textOf(opt) || opt.value || '');
      if (!target) return false;
      const sameText = (a, b) => {
        if (!a || !b) return false;
        if (a === b) return true;
        // 选项可能带 "A." / "A、" 前缀或只有字母
        const strip = (s) => s.replace(/^[a-z]\s*[\.、．:：)）]\s*/i, '').trim();
        const sa = strip(a);
        const sb = strip(b);
        return sa === sb || (sa.length >= 3 && sb.length >= 3 && (sa.includes(sb) || sb.includes(sa)));
      };
      if (this.isCustomSelect(el)) {
        const cur = norm(this.customSelectSelectedLabel(el));
        return sameText(cur, target);
      }
      const idx = Number(el.selectedIndex);
      const curOpt = idx >= 0 && el.options ? el.options[idx] : null;
      const curTxt = norm(curOpt ? textOf(curOpt) : '');
      const curVal = norm(el.value);
      const okNative =
        Boolean(opt.el && curOpt === opt.el) ||
        sameText(curTxt, target) ||
        sameText(curVal, norm(opt.value)) ||
        Boolean(curVal && curVal === norm(opt.value));
      if (!okNative) return false;
      if (!this.hasUiMultiselect(el)) return true;
      const info = this.uiMultiselectInfo(el);
      if (info.button) {
        const label = this.uiMultiselectVisibleLabel(info);
        if (this.isSelectPlaceholderText(label)) return false;
        const labelNorm = norm(label);
        const targetLabel = norm((curOpt && textOf(curOpt)) || textOf(opt) || opt.value || '');
        if (targetLabel && !sameText(labelNorm, targetLabel)) return false;
      }
      if (info.inputs.length) {
        const checked = info.inputs.filter((i) => i.checked);
        if (!checked.length) return false;
        if (!checked.some((i) => String(i.value) === String(opt.value))) return false;
      }
      return true;
    }

    async clickCustomSelectOption(host, opt) {
      const itemEl = opt && opt.el;
      const input = this.customSelectInput(host);
      if (!itemEl || !input) return false;
      const win = host.ownerDocument && host.ownerDocument.defaultView;
      try {
        if (win && win.focus) win.focus();
        input.focus();
      } catch {}
      try {
        if (win && win.FocusEvent) input.dispatchEvent(new win.FocusEvent('focus'));
        else input.dispatchEvent(new FocusEvent('focus'));
      } catch {}
      await waitMs(50);
      try {
        if (typeof itemEl.click === 'function') itemEl.click();
        else {
          const Ev = (win && win.MouseEvent) || MouseEvent;
          itemEl.dispatchEvent(new Ev('click', { bubbles: true, cancelable: true, view: win || window }));
        }
      } catch {}
      await waitMs(60);
      const ok = this.selectControlMatchesOption(host, opt);
      if (!ok) {
        // 没选中时把展开的下拉关掉，避免遮挡后续题目
        try {
          input.blur();
          if (host.ownerDocument && host.ownerDocument.body) host.ownerDocument.body.click();
        } catch {}
      }
      return ok;
    }

    async clickUiMultiselectOption(el, opt) {
      const info = this.uiMultiselectInfo(el);
      if (!info || !info.inputs.length) return false;
      const val = String(opt && opt.value != null ? opt.value : '');
      const optNorm = utils.normalizeKeyText(textOf(opt) || '').toLowerCase();
      let cands = info.inputs.filter((i) => i && String(i.value) === val);
      if (cands.length > 1 && optNorm) {
        const exact = cands.filter((i) => {
          const host = (i.closest && i.closest('label')) || i.nextElementSibling || i;
          return utils.normalizeKeyText(textOf(host) || '').toLowerCase() === optNorm;
        });
        if (exact.length) cands = exact;
      }
      if (!cands.length && optNorm) {
        cands = info.inputs.filter((i) => {
          const host = (i.closest && i.closest('label')) || i.nextElementSibling || i;
          return utils.normalizeKeyText(textOf(host) || '').toLowerCase() === optNorm;
        });
      }
      const radio = cands[cands.length - 1];
      if (!radio) return false;
      const win = el.ownerDocument && el.ownerDocument.defaultView;
      try {
        if (typeof radio.click === 'function') radio.click();
        else {
          const Ev = (win && win.MouseEvent) || MouseEvent;
          radio.dispatchEvent(new Ev('click', { bubbles: true, cancelable: true, view: win || window }));
        }
      } catch {}
      await waitMs(90);
      return this.selectControlMatchesOption(el, opt);
    }

    matchSelectOption(el, raw) {
      const opts = this.selectRealOptions(el);
      if (!opts.length) return null;
      let item = String(raw == null ? '' : raw).trim();
      if (!item) return null;
      item = item.replace(/^[\(（\[]?\d{1,2}[\)）\]]?\s*[\.、．:：)）]\s*/, '').trim() || item;
      const norm = (s) => utils.normalizeKeyText(String(s || '')).toLowerCase();
      const itemNorm = norm(item);
      if (!itemNorm) return null;
      let found = opts.find((o) => String(o.value || '').trim().toLowerCase() === item.toLowerCase());
      if (found) return found;
      found = opts.find((o) => norm(textOf(o)) === itemNorm);
      if (found) return found;
      const lm = item.match(/^([A-Za-z])(?:\s*[\.、．)）:：]\s*|\s+|$)/);
      if (lm) {
        const L = lm[1].toUpperCase();
        found = opts.find((o) => {
          const t = textOf(o).trim();
          return new RegExp(`^${L}(?:\\s*[\\.、．)）:：]|\\s|$)`, 'i').test(t) || t.toUpperCase() === L;
        });
        if (found) return found;
        if (opts.every((o) => /^[A-Za-z]$/.test(textOf(o).trim()))) {
          const idx = L.charCodeAt(0) - 65;
          if (idx >= 0 && idx < opts.length) return opts[idx];
        }
      }
      if (itemNorm.length >= 2) {
        found = opts.find((o) => {
          const t = norm(textOf(o));
          // 单字母选项（A/B/C/D）不能做包含匹配，否则 "完全不存在A" 会误命中 A
          return t.length >= 2 && (t.includes(itemNorm) || itemNorm.includes(t));
        });
        if (found) return found;
      }
      return null;
    }

    splitBlankSelectItems(canonical, selects) {
      const total = selects.length;
      const list = (canonical || []).map((x) => String(x == null ? '' : x).trim()).filter(Boolean);
      if (list.length >= total) return list;
      const combined = list.join('\n');
      if (!combined.trim()) return list;
      const numbered = [];
      const chunks = combined.split(/(?=\d{1,2}\s*[\.、．:：)）])/);
      for (const chunk of chunks) {
        const mm = chunk.trim().match(/^(\d{1,2})\s*[\.、．:：)）]\s*([\s\S]+)$/);
        if (!mm) continue;
        const idx = parseInt(mm[1], 10) - 1;
        const val = mm[2].trim().replace(/^[\s,，;；|]+|[\s,，;；|]+$/g, '');
        if (idx >= 0 && idx < total && val && numbered[idx] == null) numbered[idx] = val;
      }
      if (numbered.filter(Boolean).length >= total) return numbered;
      const tokens = combined.split(/[\s,，;；、|/]+/).map((s) => s.trim()).filter(Boolean);
      if (tokens.length >= total) {
        const likely = tokens.filter((t) => selects.some((s) => this.matchSelectOption(s.el, t))).length;
        if (likely >= total) return tokens;
      }
      return list;
    }

    async fillSelectControls(selects, canonical, mappingOptions) {
      const items = this.splitBlankSelectItems(canonical, selects);
      let filled = 0;
      for (let i = 0; i < selects.length; i++) {
        const item = items[i] != null ? items[i] : '';
        const ctrl = selects[i];
        const el = ctrl && ctrl.el;
        if (!el) continue;
        let opt = this.matchSelectOption(el, item);
        const lm = String(item).trim().match(/^([A-Za-z])(?:$|[\s\.、．)）:：])/);
        const letterIdx = lm ? lm[1].toUpperCase().charCodeAt(0) - 65 : -1;
        if (!opt && letterIdx >= 0 && Array.isArray(mappingOptions) && mappingOptions[letterIdx]) {
          // 下拉自身只显示字母 A-E，但题干给出了完整选项文本时，用文本匹配
          opt = this.matchSelectOption(el, mappingOptions[letterIdx].text);
        }
        if (!opt && letterIdx >= 0) {
          const opts = this.selectRealOptions(el);
          if (letterIdx >= 0 && letterIdx < opts.length) opt = opts[letterIdx];
        }
        if (!opt) continue;
        if (this.selectControlMatchesOption(el, opt)) {
          filled++;
          continue;
        }
        if (this.isCustomSelect(el)) {
          await this.clickCustomSelectOption(el, opt);
        } else if (this.hasUiMultiselect(el)) {
          await this.clickUiMultiselectOption(el, opt);
        } else {
          this.setNativeValue(el, opt.value);
          await waitMs(25);
        }
        if (this.selectControlMatchesOption(el, opt)) filled++;
      }
      return filled;
    }

    toEditorHtml(text) {
      return String(text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\r\n/g, '\n')
        .replace(/\n/g, '<br>');
    }

    writeEditable(el, text) {
      if (!el) return false;
      const doc = el.ownerDocument;
      const win = doc && doc.defaultView;
      const html = this.toEditorHtml(text);
      try {
        if (win && win.focus) win.focus();
        if (el.focus) el.focus();
      } catch {}
      let ok = false;
      try {
        if (el.tagName === 'BODY' || el.isContentEditable || el.getAttribute('contenteditable') !== null) {
          el.innerHTML = html;
          ok = true;
        } else {
          el.textContent = text;
          ok = true;
        }
      } catch {
        try {
          el.textContent = text;
          ok = true;
        } catch {}
      }
      try {
        if (el.innerHTML !== html && !/^<br\s*\/?>$/i.test(el.innerHTML || '')) {
          // 某些编辑器会过滤 innerHTML 或延迟渲染，改用文本节点写入
          if (!String(el.textContent || '').trim()) {
            el.textContent = text;
            ok = true;
          }
        }
      } catch {}
      this.dispatchInput(el);
      try {
        const view = doc && doc.defaultView;
        const Ev = (view && view.Event) || Event;
        if (doc) doc.dispatchEvent(new Ev('input', { bubbles: true, composed: true }));
      } catch {}
      return ok;
    }

    syncRichEditors(node, text) {
      if (!node) return false;
      const html = this.toEditorHtml(text);
      const win = (node.ownerDocument && node.ownerDocument.defaultView) || global;
      if (!win) return false;
      const inScope = (ed) => {
        if (!ed) return false;
        const cands = [ed.container, ed.textarea, ed.iframe, ed.iframeElement, ed.contentAreaContainer, ed.element];
        for (const c of cands) {
          const dom = c && (c[0] || c);
          if (!dom || dom.nodeType !== 1) continue;
          if (dom === node || node.contains(dom) || dom.contains(node)) return true;
        }
        return false;
      };
      let hit = false;
      const run = (ed, kind) => {
        if (!ed || !inScope(ed)) return;
        try {
          if (kind === 'ue' || kind === 'um') {
            if (typeof ed.setContent === 'function') ed.setContent(html);
            if (typeof ed.sync === 'function') ed.sync();
            hit = true;
          } else if (kind === 'tinymce') {
            if (typeof ed.setContent === 'function') ed.setContent(html);
            if (typeof ed.save === 'function') ed.save();
            else if (typeof ed.fire === 'function') ed.fire('change');
            hit = true;
          } else if (kind === 'ckeditor') {
            if (typeof ed.setData === 'function') ed.setData(html);
            if (typeof ed.updateElement === 'function') ed.updateElement();
            hit = true;
          }
        } catch {}
      };
      try {
        for (const lib of [['UE', 'ue'], ['UM', 'um']]) {
          const api = win[lib[0]];
          const inst = api && api.instants;
          if (inst && typeof inst === 'object') {
            Object.keys(inst).forEach((k) => run(inst[k], lib[1]));
          }
        }
      } catch {}
      try {
        const tinymce = win.tinymce;
        const eds = tinymce && (tinymce.editors || (tinymce.get && tinymce.get() ? [tinymce.get()] : []));
        if (Array.isArray(eds)) eds.forEach((ed) => run(ed, 'tinymce'));
      } catch {}
      try {
        const ck = win.CKEDITOR && win.CKEDITOR.instances;
        if (ck && typeof ck === 'object') Object.keys(ck).forEach((k) => run(ck[k], 'ckeditor'));
      } catch {}
      // 国开 LMS 简答题使用 Simditor（.simditor > .simditor-body[contenteditable] + 隐藏 textarea）
      try {
        const wrappers = [];
        if (node.matches && node.matches('.simditor')) wrappers.push(node);
        node.querySelectorAll('.simditor').forEach((w) => {
          if (!wrappers.includes(w)) wrappers.push(w);
        });
        wrappers.forEach((wrap) => {
          const body = wrap.querySelector('.simditor-body, [contenteditable="true"]');
          const ta = wrap.querySelector('textarea') || this.textareaForSimditor(wrap);
          const inThis = !body || !ta || node.contains(wrap) || wrap.contains(node) || node.contains(body);
          if (!inThis) return;
          let usedApi = false;
          try {
            const $ = win.jQuery || win.$;
            if ($ && typeof $ === 'function') {
              let inst = null;
              try {
                inst = ta ? $(ta).data('simditor') : null;
              } catch {}
              if (!inst) {
                try {
                  inst = $(wrap).data('simditor');
                } catch {}
              }
              if (inst && typeof inst.setValue === 'function') {
                inst.setValue(html);
                usedApi = true;
              }
            }
          } catch {}
          if (!usedApi && body) {
            try {
              body.innerHTML = html;
            } catch {}
          }
          if (body) {
            try {
              const Ev = (win.Event) || Event;
              body.dispatchEvent(new Ev('input', { bubbles: true, composed: true }));
              try {
                const KE = win.KeyboardEvent || KeyboardEvent;
                body.dispatchEvent(new KE('keyup', { bubbles: true, key: ' ', code: 'Space' }));
              } catch {}
              body.dispatchEvent(new Ev('change', { bubbles: true }));
            } catch {}
          }
          if (ta) {
            try {
              this.setNativeValue(ta, html);
            } catch {}
          }
          hit = true;
        });
      } catch {}
      return hit;
    }

    matchingRowTarget(q, row) {
      if (row && row.targetEl && row.targetEl.isConnected) return row.targetEl;
      const container = q && q.matching && q.matching.container;
      if (container && container.querySelector) {
        try {
          const list = Array.from(container.querySelectorAll('.list-panel.option, [drag-type="to"]')).filter((el) => !(el.closest && el.closest('.answer-pool')));
          const idx = row && typeof row.index === 'number' ? row.index : -1;
          if (idx >= 0 && list[idx]) {
            if (row) row.targetEl = list[idx];
            return list[idx];
          }
        } catch {}
      }
      return (row && row.targetEl) || null;
    }

    matchingRowSelection(target) {
      if (!target) return null;
      let clone = null;
      try {
        clone = target.querySelector && target.querySelector('.clone-area');
        if (!clone && target.matches && target.matches('.clone-area')) clone = target;
      } catch {}
      if (!clone) return null;
      let text = '';
      try {
        const cw = clone.querySelector('.content-wrapper') || clone.querySelector('match-subject-info') || clone;
        text = textOf(cw).trim() || textOf(clone).trim();
      } catch {}
      const id = String((clone.getAttribute && clone.getAttribute('data-drag-node-id')) || '').trim();
      if (!text && !id) return null;
      if (!text && id === '0') return null;
      return { el: clone, text, id };
    }

    matchingRowAnswered(row, q) {
      const target = this.matchingRowTarget(q, row);
      const sel = this.matchingRowSelection(target);
      if (!sel) return false;
      if (sel.id && sel.id !== '0' && !sel.text) return true;
      if (!sel.text) return false;
      return !/^(?:拖入|请拖入|拖放|拖拽|drag|drop|请选择)$/i.test(sel.text.trim());
    }

    matchingPoolOptionEl(m, opt, q) {
      const optId = String(opt && opt.id != null ? opt.id : '').trim();
      const wantText = utils.normalizeKeyText((opt && opt.text) || '');
      const pools = [];
      const addPool = (el) => {
        if (el && el.querySelector && !pools.includes(el)) pools.push(el);
      };
      addPool(m && m.poolEl);
      addPool(q && q.matching && q.matching.poolEl);
      if (q && q.element && q.element.querySelector) {
        try {
          addPool(q.element.querySelector('#cloneable-source, .answer-pool .pool, .pool[drag-type="from"], [drag-cloneable][drag-type="from"]'));
        } catch {}
      }
      for (const pool of pools) {
        let nodes = [];
        try {
          nodes = Array.from(pool.querySelectorAll('.clone-area'));
        } catch {}
        let hit = null;
        if (optId) {
          hit = nodes.find((el) => String((el.getAttribute && el.getAttribute('data-drag-node-id')) || '').trim() === optId);
        }
        if (!hit && wantText) {
          hit = nodes.find((el) => {
            const cw = el.querySelector('.content-wrapper') || el;
            return utils.normalizeKeyText(textOf(cw).trim()) === wantText;
          });
        }
        if (hit) return hit;
      }
      if (opt && opt.el && opt.el.isConnected) return opt.el;
      return null;
    }

    async dragMatchingOption(sourceEl, targetEl) {
      if (!sourceEl || !targetEl) return false;
      const doc = targetEl.ownerDocument || (global.document || null);
      const view = (doc && doc.defaultView) || global;
      const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      try {
        if (targetEl.scrollIntoView) targetEl.scrollIntoView({ block: 'center', inline: 'nearest' });
      } catch {}
      await sleep(35);

      const handle = (sourceEl.querySelector && sourceEl.querySelector('.drag-area')) || sourceEl;
      const srcRect = sourceEl.getBoundingClientRect ? sourceEl.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
      const tgtRect = targetEl.getBoundingClientRect ? targetEl.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
      const handleRect = handle.getBoundingClientRect ? handle.getBoundingClientRect() : srcRect;
      const hx = handleRect.width ? handleRect.left + handleRect.width / 2 : srcRect.left + srcRect.width / 2;
      const hy = handleRect.height ? handleRect.top + handleRect.height / 2 : srcRect.top + srcRect.height / 2;
      const sx = srcRect.left + srcRect.width / 2;
      const sy = srcRect.top + srcRect.height / 2;
      let tx = tgtRect.left + tgtRect.width / 2;
      let ty = tgtRect.top + tgtRect.height / 2;
      // 目标已有旧答案时，真实用户拖到的是覆盖在上面的 .clone-area，事件也要发到它上面，Sortable 才会执行替换
      let dropEl = targetEl;
      try {
        const existing = targetEl.querySelector && targetEl.querySelector('.clone-area');
        if (existing) {
          const er = existing.getBoundingClientRect ? existing.getBoundingClientRect() : tgtRect;
          if (er.width || er.height) {
            dropEl = existing;
            // 避开正中心：Sortable 的交换判定在精确中心点会返回 0，偏一点才会触发替换
            tx = er.left + er.width * 0.3;
            ty = er.top + er.height * 0.3;
          }
        }
      } catch {}

      const PointerEv = view.PointerEvent || (typeof PointerEvent !== 'undefined' ? PointerEvent : null);
      const MouseEv = view.MouseEvent || (typeof MouseEvent !== 'undefined' ? MouseEvent : null);
      try {
        const baseOpts = { bubbles: true, cancelable: true, composed: true, button: 0, buttons: 1, clientX: hx, clientY: hy };
        let down;
        if (PointerEv) {
          down = new PointerEv('pointerdown', { ...baseOpts, pointerId: 1, pointerType: 'mouse', isPrimary: true });
        } else {
          down = new MouseEv('mousedown', baseOpts);
        }
        handle.dispatchEvent(down);
      } catch {
        return false;
      }

      let dt = null;
      try {
        const DTCtor = view.DataTransfer || (typeof DataTransfer !== 'undefined' ? DataTransfer : null);
        if (DTCtor) dt = new DTCtor();
      } catch {
        try {
          dt = new DataTransfer();
        } catch {}
      }
      const DragEv = view.DragEvent || (typeof DragEvent !== 'undefined' ? DragEvent : null);
      const fireDrag = (target, type, x, y) => {
        if (!target) return false;
        const opts = { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y };
        if (dt) opts.dataTransfer = dt;
        let ev = null;
        try {
          ev = DragEv ? new DragEv(type, opts) : new (view.Event || Event)(type, { bubbles: true, cancelable: true });
        } catch {
          try {
            ev = new (view.Event || Event)(type, { bubbles: true, cancelable: true });
          } catch {
            return false;
          }
        }
        if (!DragEv || !(ev instanceof DragEv)) {
          try {
            if (dt) ev.dataTransfer = dt;
            ev.clientX = x;
            ev.clientY = y;
          } catch {}
        }
        try {
          return target.dispatchEvent(ev);
        } catch {
          return false;
        }
      };

      fireDrag(sourceEl, 'dragstart', sx, sy);
      await sleep(35);
      fireDrag(dropEl, 'dragenter', tx, ty);
      fireDrag(dropEl, 'dragover', tx, ty);
      await sleep(35);
      fireDrag(dropEl, 'dragover', tx, ty);
      await sleep(25);
      fireDrag(dropEl, 'drop', tx, ty);
      await sleep(90);
      return Boolean(this.matchingRowSelection(targetEl));
    }

    async applyMatchingAnswer(q, canonical) {
      const m = q && q.matching;
      if (!m || !Array.isArray(m.rows) || !m.rows.length) return { applied: false, reason: '未找到匹配题结构' };
      if (!Array.isArray(canonical) || !canonical.length) return { applied: false, reason: '答案为空' };
      const desired = [];
      for (let i = 0; i < m.rows.length; i++) {
        const item = canonical[i];
        desired.push(item != null && String(item).trim() ? answer.resolveMatchingOption(q, item) : null);
      }
      let placed = 0;
      for (let i = 0; i < m.rows.length; i++) {
        const opt = desired[i];
        if (!opt) continue;
        const row = m.rows[i];
        const target = this.matchingRowTarget(q, row);
        if (!target) continue;
        const optId = String(opt.id != null ? opt.id : '').trim();
        const optText = utils.normalizeKeyText(opt.text || '');
        const current = this.matchingRowSelection(target);
        if (current && ((optId && current.id && current.id === optId) || (optText && utils.normalizeKeyText(current.text || '') === optText))) {
          placed++;
          continue;
        }
        const source = this.matchingPoolOptionEl(m, opt, q);
        if (!source) continue;
        await this.dragMatchingOption(source, target);
        const now = this.matchingRowSelection(target);
        if (now) {
          const nowText = utils.normalizeKeyText(now.text || '');
          if ((optId && now.id && now.id === optId) || (optText && (nowText === optText || (nowText.includes(optText) && optText.length >= 2)))) {
            placed++;
          }
        }
      }
      const total = m.rows.length;
      const desiredCount = desired.filter(Boolean).length;
      const answered = m.rows.filter((row) => this.matchingRowAnswered(row, q)).length;
      if (desiredCount >= total && placed >= total && answered >= total) return { applied: true, mode: 'match', count: answered };
      if (placed > 0 || answered > 0) return { applied: false, reason: `匹配题仅完成 ${Math.max(placed, answered)}/${total} 项，请手动检查` };
      return { applied: false, reason: '匹配题拖拽失败，请手动匹配' };
    }

    async applyAnswer(q, rawAnswer) {
      const canonical = answer.normalizeAnswer(q, rawAnswer);
      if (!canonical.length) return { applied: false, reason: '答案为空' };
      if (String(q.type || '') === 'matching' || (q.matching && Array.isArray(q.matching.rows))) {
        return this.applyMatchingAnswer(q, canonical);
      }
      const type = String(q.type || '0');
      const controls = (q.inputs || []).filter((it) => it && it.el);
      const selectControls = controls.filter((c) => c.kind === 'select' || c.kind === 'custom-select');
      if (selectControls.length) {
        if (selectControls.length > 1 && canonical.length < selectControls.length) {
          return {
            applied: false,
            reason: `下拉填空答案不完整：共 ${selectControls.length} 空，只有 ${canonical.length} 项，请重试`,
          };
        }
        const mappingOptions = this.choiceOptionsForMapping(q);
        const mappingQ = Object.assign({}, q, { options: mappingOptions });
        const fillCanonical = canonical.map((item) => {
          try {
            const idx = answer.matchOptionIndexByItem ? answer.matchOptionIndexByItem(mappingQ, item) : -1;
            if (idx >= 0 && mappingOptions[idx]) {
              return String(mappingOptions[idx].letter || String.fromCharCode(65 + idx));
            }
          } catch {}
          return item;
        });
        const filled = await this.fillSelectControls(selectControls, fillCanonical, mappingOptions);
        if (filled === selectControls.length && selectControls.every((c) => this.selectValueIsAnswered(c.el))) {
          return { applied: true, mode: 'fill', count: filled };
        }
        return { applied: false, reason: `下拉选项仅填入 ${filled}/${selectControls.length} 项，请手动选择` };
      }

      if (type === '0' || type === '1' || type === '3') {
        if (!q.options || !q.options.length) {
          return { applied: false, reason: '未找到选项' };
        }
        const indices = answer.selectOptionIndices(q, canonical);
        if (!indices.length) return { applied: false, reason: '答案与选项无法匹配' };
        const wanted = new Set(indices);
        let touched = 0;
        q.options.forEach((opt, idx) => {
          const input =
            opt.input ||
            (opt.el && opt.el.querySelector && opt.el.querySelector('input[type="radio"], input[type="checkbox"]'));
          const desired = wanted.has(idx);
          if (type === '1') {
            if (input && input.disabled) return;
            if (input) {
              if (Boolean(input.checked) !== desired) {
                try {
                  input.click();
                } catch {
                  try {
                    opt.el && opt.el.click && opt.el.click();
                  } catch {}
                }
                touched++;
              } else if (desired) {
                touched++;
              }
            } else if (opt.el && opt.el.click) {
              opt.el.click();
              touched++;
            }
          } else if (desired) {
            if (input && input.disabled) return;
            if (input) {
              if (!input.checked) {
                try {
                  input.click();
                } catch {
                  try {
                    opt.el && opt.el.click && opt.el.click();
                  } catch {}
                }
              }
              if (input.checked || input.getAttribute('checked') != null) touched++;
              else {
                try {
                  opt.el && opt.el.click && opt.el.click();
                  touched++;
                } catch {}
              }
            } else if (opt.el && opt.el.click) {
              opt.el.click();
              touched++;
            }
          }
        });
        return touched
          ? { applied: true, mode: 'choice', count: touched }
          : { applied: false, reason: '未能选中目标选项' };
      }

      if (type === '2' || type === '4') {
        if (!controls.length) {
          const syncedOnly = this.syncRichEditors(q.element, canonical.join('\n'));
          if (syncedOnly) return { applied: true, mode: type === '2' ? 'fill' : 'short', count: 1 };
          return { applied: false, reason: '未找到文本框或输入框' };
        }
        const hasRichFrame = Boolean(
          q.element &&
            Array.from(q.element.querySelectorAll('iframe')).some((frame) => {
              const cls = `${frame.className || ''} ${frame.id || ''} ${(frame.parentElement && frame.parentElement.className) || ''}`;
              return /edui|ueditor|editor|rich|html/i.test(cls) || Number(frame.offsetHeight || frame.clientHeight || 0) > 50;
            })
        );
        let filled = 0;
        if (type === '2') {
          const values = canonical;
          const expectedBlanks = typeof answer.fillBlankCount === 'function' ? answer.fillBlankCount(q) : 0;
          if (expectedBlanks > 1 && values.length < expectedBlanks) {
            return {
              applied: false,
              reason: `填空题答案不完整：共 ${expectedBlanks} 空，只有 ${values.length} 项，请重试`,
            };
          }
          const useCount = Math.min(controls.length, Math.max(1, values.length));
          for (let i = 0; i < useCount; i++) {
            const ctrl = controls[i];
            const val = controls.length === 1 && values.length > 1 ? values.join('；') : values[i] != null ? values[i] : '';
            if (ctrl.kind === 'editable') {
              if (this.writeEditable(ctrl.el, val)) filled++;
            } else {
              this.setNativeValue(ctrl.el, val);
              filled++;
            }
          }
          this.syncRichEditors(q.element, values.join('\n'));
          if (controls.length > 1) {
            const missing = controls.filter((c) => !this.controlIsAnswered(c)).length;
            if (missing > 0) {
              return {
                applied: false,
                reason: `填空题仅填入 ${controls.length - missing}/${controls.length} 空`,
              };
            }
          }
        } else {
          const text = canonical.join('\n');
          for (const ctrl of controls) {
            if (ctrl.kind === 'editable') {
              if (this.writeEditable(ctrl.el, text)) filled++;
            } else if (ctrl.kind === 'textarea' || ctrl.kind === 'text') {
              this.setNativeValue(ctrl.el, text);
              filled++;
            }
          }
          this.syncRichEditors(q.element, text);
          const editables = controls.filter((c) => c.kind === 'editable');
          const simditorBodies = [];
          try {
            q.element.querySelectorAll('.simditor .simditor-body, .simditor [contenteditable="true"]').forEach((b) => {
              if (!simditorBodies.includes(b)) simditorBodies.push(b);
            });
          } catch {}
          const visibleBodies = editables.length ? editables.map((c) => c.el) : simditorBodies;
          if (visibleBodies.length) {
            const needle = String(text).replace(/\s+/g, '').slice(0, 12);
            const written = visibleBodies.some((body) => {
              const actual = String(body.textContent || body.innerText || '').replace(/\s+/g, '');
              return !needle || actual.includes(needle);
            });
            if (!written) return { applied: false, reason: '富文本编辑器未写入，请手动粘贴答案' };
          } else if (hasRichFrame) {
            return { applied: false, reason: '富文本编辑器未识别到可编辑区域，请手动粘贴答案' };
          }
        }
        return filled
          ? { applied: true, mode: type === '2' ? 'fill' : 'short', count: filled }
          : { applied: false, reason: '填写失败' };
      }

      return { applied: false, reason: '暂不支持该题型自动填写' };
    }

    isAnswered(q) {
      const type = String((q && q.type) || '0');
      if (type === 'matching' || (q && q.matching && Array.isArray(q.matching.rows))) {
        const rows = (q && q.matching && q.matching.rows) || [];
        if (!rows.length) return false;
        return rows.every((row) => this.matchingRowAnswered(row, q));
      }
      const selectedRe = /(?:^|[\s_-])(?:checked|selected|active|chosen|is-checked|is-selected)(?:$|[\s_-])/i;
      const controls = (q.inputs || []).filter((it) => it && it.el);
      const selectControls = controls.filter((c) => c.kind === 'select' || c.kind === 'custom-select');
      if (selectControls.length) return selectControls.every((c) => this.selectValueIsAnswered(c.el));
      if (type === '0' || type === '1' || type === '3') {
        const options = Array.isArray(q && q.options) ? q.options : [];
        return options.some((opt) => {
          if (!opt) return false;
          const input =
            opt.input ||
            (opt.el && opt.el.querySelector && opt.el.querySelector('input[type="radio"], input[type="checkbox"]'));
          if (input && input.checked) return true;
          if (opt.el) {
            if (!isVisible(opt.el)) return false;
            if (opt.el.getAttribute && opt.el.getAttribute('aria-checked') === 'true') return true;
            if (selectedRe.test(String(opt.el.className || ''))) return true;
            const parent =
              opt.el.closest && opt.el.closest('li, label, [class*="option"], [class*="choice"], [class*="answer"]');
            if (parent && selectedRe.test(String(parent.className || ''))) return true;
          }
          return false;
        });
      }
      if (type === '2' || type === '4') {
        if (!controls.length) return false;
        return controls.every((c) => this.controlIsAnswered(c));
      }
      return false;
    }

    findNextButton() {
      const doc = global.document;
      if (!doc || typeof doc.querySelectorAll !== 'function') return null;
      const selectors = [
        'button',
        'a',
        '[role="button"]',
        '[class*="next"]',
        '[class*="Next"]',
        '[class*="next-btn"]',
        '[class*="nextButton"]',
      ];
      const seen = new Set();
      for (const sel of selectors) {
        let list = [];
        try {
          list = Array.from(doc.querySelectorAll(sel));
        } catch {}
        for (const el of list) {
          if (!el || seen.has(el)) continue;
          seen.add(el);
          if (!isVisible(el)) continue;
          if (el.disabled) continue;
          if (el.getAttribute && el.getAttribute('aria-disabled') === 'true') continue;
          if (el.className && /(?:^|[\s_-])disabled(?:$|[\s_-])/i.test(String(el.className))) continue;
          const text = textOf(el);
          if (!isNextButtonText(text)) continue;
          return el;
        }
      }
      return null;
    }

    clickNext() {
      const btn = this.findNextButton();
      if (!btn) return null;
      try {
        btn.click();
      } catch {
        try {
          const doc = global.document;
          const view = doc && doc.defaultView;
          const Ev = (view && view.MouseEvent) || Event;
          btn.dispatchEvent(new Ev('click', { bubbles: true, cancelable: true }));
        } catch {}
      }
      return btn;
    }

    scrollToQuestion(q) {
      const el = q && q.element;
      if (!el) return;
      try {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch {
        try {
          el.scrollIntoView();
        } catch {}
      }
      try {
        const prev = el.style.outline;
        el.style.outline = '2px solid #2f7df6';
        el.style.outlineOffset = '4px';
        setTimeout(() => {
          el.style.outline = prev || '';
          el.style.outlineOffset = '';
        }, 1600);
      } catch {}
    }
  }

  function hostMatches(hostname, pattern) {
    const host = String(hostname || '').toLowerCase();
    const pat = String(pattern || '').toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/:\d+$/, '');
    if (!pat) return false;
    if (pat === '*') return true;
    if (pat.startsWith('*.')) {
      const base = pat.slice(2);
      return host === base || host.endsWith(`.${base}`);
    }
    return host === pat || host.endsWith(`.${pat}`);
  }

  function isNextButtonText(raw) {
    const t = String(raw || '')
      .replace(/\s+/g, '')
      .replace(/[>»→〉〉＞]+$/g, '');
    if (!t || t.length > 12) return false;
    if (/^(上一题|上一步|上一页|返回|提交|交卷|保存|完成|结束|prev|previous|submit|finish)/i.test(t)) return false;
    return /^(下一题|下一步|下一页|下一个|next|nextquestion|nextpage)$/i.test(t);
  }

  App.adapter = {
    QuestionAdapter,
    hostMatches,
    isNextButtonText,
    DEFAULT_CONTAINER_SELECTORS,
    DEFAULT_STEM_SELECTORS,
    DEFAULT_OPTION_SELECTORS,
    textOf,
    isVisible,
    stripQuestionPrefix,
    cleanOptionText,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/adapters/platforms.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const base = App.adapter;
  const { QuestionAdapter, hostMatches } = base;

  class ChaoxingAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'chaoxing',
        name: '超星学习通',
        hosts: ['*.chaoxing.com'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.questionLi',
          '.TiMu',
          '.Zy_TItle',
          '[class*="chapter-question"]',
        ],
        stemSelectors: ['.Zy_TItle .mark_name', '.mark_name', ...base.DEFAULT_STEM_SELECTORS],
        optionSelectors: [...base.DEFAULT_OPTION_SELECTORS, '.Zy_ulTop li', '.Zy_ulTop label'],
      });
    }
  }

  class ZhihuishuAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'zhihuishu',
        name: '知到智慧树',
        hosts: ['*.zhihuishu.com'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.questionItem',
          '.examPaper_subject',
          '.subject_item',
          '.topicItem',
          '[class*="ques-item"]',
        ],
        optionSelectors: [...base.DEFAULT_OPTION_SELECTORS, '.answerList li', '.optionList li'],
      });
    }
  }

  class MoocAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'mooc',
        name: '中国大学MOOC',
        hosts: ['www.icourse163.org', '*.icourse163.org'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.m-question',
          '.j-question',
          '.u-question',
          '.quiz-item',
          '.exam-question',
        ],
        optionSelectors: [...base.DEFAULT_OPTION_SELECTORS, '.u-question .choice', '.m-question .option'],
      });
    }
  }

  class IcveAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'icve',
        name: '职教云·智慧职教',
        hosts: ['*.icve.com.cn'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.question-item',
          '.topic-item',
          '.exam-question',
          '.questionLi',
          '[class*="questionBox"]',
        ],
      });
    }
  }

  class OuchnAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'ouchn',
        name: '国家开放大学',
        hosts: ['*.ouchn.cn', '*.ouchn.edu.cn'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.question-item',
          '.exam-item',
          '.subject-item',
          '.questionLi',
          '[class*="examItem"]',
        ],
      });
    }
  }

  class UmUAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'umu',
        name: 'UMU互动平台',
        hosts: ['*.umu.cn'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.question-item',
          '.question',
          '.quiz-item',
          '[class*="questionItem"]',
        ],
      });
    }
  }

  class QingshuAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'qingshu',
        name: '青书学堂',
        hosts: ['*.qingshuxuetang.com'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.question-item',
          '.subject-item',
          '.exam-question',
          '[class*="questionBox"]',
        ],
      });
    }
  }

  class UoocAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'uooc',
        name: '优课在线UOOC',
        hosts: ['cce.org.uooconline.com', '*.uooconline.com'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.question-item',
          '.exam-question',
          '.m-question',
          '[class*="questionBox"]',
        ],
      });
    }
  }

  class HuayiAdapter extends QuestionAdapter {
    constructor() {
      super({
        id: 'huayi',
        name: '华医网',
        hosts: ['*.91huayi.com'],
        containerSelectors: [
          ...base.DEFAULT_CONTAINER_SELECTORS,
          '.question-item',
          '.exam-item',
          '.topic-item',
          '[class*="examBox"]',
        ],
      });
    }
  }

  const SPECIFIC_ADAPTERS = [
    new ChaoxingAdapter(),
    new ZhihuishuAdapter(),
    new MoocAdapter(),
    new IcveAdapter(),
    new OuchnAdapter(),
    new UmUAdapter(),
    new QingshuAdapter(),
    new UoocAdapter(),
    new HuayiAdapter(),
  ];

  const PLATFORM_NAME_RULES = [
    ['*.chaoxing.com', '超星学习通'],
    ['*.zhihuishu.com', '知到智慧树'],
    ['*.icourse163.org', '中国大学MOOC'],
    ['*.icve.com.cn', '职教云·智慧职教'],
    ['*.mosoteach.cn', '云班课'],
    ['*.umu.cn', 'UMU互动平台'],
    ['*.ouchn.cn', '国家开放大学'],
    ['*.ouchn.edu.cn', '国家开放大学'],
    ['course.ougd.cn', '广东开放大学'],
    ['*.shou.org.cn', '上海开放大学'],
    ['xuexi.jsou.cn', '江苏开放大学'],
    ['*.jsnu.edu.cn', '江苏开放大学'],
    ['teach.ynou.edu.cn', '云南开放大学'],
    ['*.sclecb.cn', '四川开放大学'],
    ['*.open.ha.cn', '河南继续教育'],
    ['*.ahjxjy.cn', '安徽继续教育'],
    ['*.qingshuxuetang.com', '青书学堂'],
    ['*.uooconline.com', '优课在线UOOC'],
    ['*.91huayi.com', '华医网'],
    ['*.168wangxiao.com', '168网校'],
    ['*.21tb.com', '21tb'],
    ['*.learnin.com.cn', 'learnin'],
    ['*.wencaischool.net', '文才学堂'],
    ['*.dufe.edu.cn', '东北财经大学成教'],
    ['*.swufe-online.com', '西财在线'],
    ['*.hbcjpt.com', '湖北继续教育平台'],
    ['*.ouc-online.com.cn', '开放大学在线'],
    ['*.jxjypt.cn', '继教平台'],
    ['*.edu-edu.com', '继续教育平台'],
    ['*.edu-edu.com.cn', '继续教育平台'],
    ['*.yxlearning.com', '专业技术人员继续教育'],
    ['*.cjnep.net', '继续教育平台'],
    ['*.crjxjy.net', '继续教育平台'],
    ['*.shou.org.cn', '上海开放大学'],
    ['*.chinaedu.net', '中国教育在线学习平台'],
    ['*.ketangx.net', '课堂在线'],
  ];

  function platformNameForUrl(url) {
    let hostname = '';
    try {
      hostname = new URL(url || (global.location && global.location.href) || 'https://localhost').hostname.toLowerCase();
    } catch {
      hostname = '';
    }
    for (const [pattern, name] of PLATFORM_NAME_RULES) {
      if (hostMatches(hostname, pattern)) return name;
    }
    return hostname || '当前页面';
  }

  App.adapters = {
    SPECIFIC_ADAPTERS,
    PLATFORM_NAME_RULES,
    platformNameForUrl,
    classes: {
      ChaoxingAdapter,
      ZhihuishuAdapter,
      MoocAdapter,
      IcveAdapter,
      OuchnAdapter,
      UmUAdapter,
      QingshuAdapter,
      UoocAdapter,
      HuayiAdapter,
    },
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/adapters/index.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const { QuestionAdapter } = App.adapter;
  const { SPECIFIC_ADAPTERS, platformNameForUrl } = App.adapters;

  function chooseAdapter(url) {
    const href = url || (global.location && global.location.href) || '';
    for (const ad of SPECIFIC_ADAPTERS) {
      if (ad.matches(href)) return ad;
    }
    const name = platformNameForUrl(href);
    return new QuestionAdapter({ id: 'generic', name, hosts: [] });
  }

  App.adapterFactory = { chooseAdapter };
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/ui/styles.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const css = `
:host {
  all: initial;
  --dt-accent: #2563eb;
  --dt-accent-2: #0ea5a4;
  --dt-bg: #f6f8fc;
  --dt-card: #ffffff;
  --dt-text: #182235;
  --dt-muted: #6b7a90;
  --dt-line: #e3e9f2;
  --dt-green: #148a5b;
  --dt-amber: #b45309;
  --dt-red: #c0392b;
  --dt-purple: #6d4bd8;
  --dt-radius: 16px;
  --dt-surface: #ffffff;
  --dt-surface-2: #f8fbff;
  --dt-surface-3: #eef3fb;
  --dt-input-bg: #fbfdff;
  --dt-input-focus: #ffffff;
  --dt-title: #13233f;
  --dt-card-title: #22324d;
  --dt-head-bg: linear-gradient(135deg, #ffffff 0%, #eff6ff 58%, #ecfbf8 100%);
  --dt-panel-border: rgba(212, 222, 238, .95);
  --dt-panel-shadow: 0 18px 50px rgba(23, 43, 82, .22);
  --dt-icon-bg: rgba(255, 255, 255, .78);
  --dt-icon-bg-hover: #ffffff;
  --dt-soft-line: #edf1f7;
  --dt-chip-soft: rgba(255, 255, 255, .76);
  --dt-chip-text: #38527a;
  --dt-note-bg: #eff6ff;
  --dt-note-border: #dbe8ff;
  --dt-note-text: #2557a7;
  --dt-ok-bg: #eaf8f2;
  --dt-ok-text: #0f7a55;
  --dt-warn-bg: #fff6e5;
  --dt-warn-text: #9a6515;
  --dt-err-bg: #fdeceb;
  --dt-launcher-inner: linear-gradient(145deg, #ffffff, #eff4ff);
  --dt-launcher-text: #1d3d7a;
  --dt-launcher-ring: #dbe5f3;
  --dt-q-stem: #24324a;
  --dt-q-answer: #2a3c5d;
  --dt-answer-border: #e7edf6;
  --dt-empty-border: #cdd9eb;
  --dt-btn-hover-border: #c9d7ee;
  --dt-btn-hover-bg: #f8fbff;
  --dt-score-bg: linear-gradient(135deg, #edf4ff, #e7faf7);
  --dt-score-border: #cfe1ff;
  --dt-score-text: #2557a7;
  --dt-score-num: #1d4ed8;
  --dt-head-pill-bg: #ffffff;
  --dt-head-pill-border: rgba(214, 222, 235, .95);
  --dt-head-pill-shadow: 0 2px 8px rgba(30, 58, 110, .08);
  --dt-ver-bg: #eef2f8;
  --dt-ver-border: #e2e9f4;
  --dt-avatar-bg: linear-gradient(145deg, #3b82f6, #14b8a6);
  --dt-avatar-text: #ffffff;
  --dt-disclaimer-bg: #fff8eb;
  --dt-disclaimer-text: #8a5a12;
  --dt-link: #2563eb;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  color: var(--dt-text);
  font-size: 13px;
  line-height: 1.5;
}

:host([data-theme="dark"]) {
  color-scheme: dark;
  --dt-accent: #60a5fa;
  --dt-accent-2: #2dd4bf;
  --dt-bg: #0d1526;
  --dt-card: #151f33;
  --dt-text: #e7eefb;
  --dt-muted: #93a4bd;
  --dt-line: #283650;
  --dt-green: #3ecf8e;
  --dt-amber: #f0a94c;
  --dt-red: #ff7b72;
  --dt-purple: #a78bfa;
  --dt-surface: #151f33;
  --dt-surface-2: #1a263e;
  --dt-surface-3: #22304d;
  --dt-input-bg: #0f1a2d;
  --dt-input-focus: #12203a;
  --dt-title: #f2f6ff;
  --dt-card-title: #e2ebfb;
  --dt-head-bg: linear-gradient(135deg, #1b2942 0%, #17294b 58%, #103337 100%);
  --dt-panel-border: rgba(60, 82, 120, .85);
  --dt-panel-shadow: 0 22px 60px rgba(0, 0, 0, .55);
  --dt-icon-bg: rgba(34, 48, 77, .85);
  --dt-icon-bg-hover: #253754;
  --dt-soft-line: #24324b;
  --dt-chip-soft: rgba(26, 38, 62, .78);
  --dt-chip-text: #c5d5ee;
  --dt-note-bg: #172848;
  --dt-note-border: #28436f;
  --dt-note-text: #9cc3ff;
  --dt-ok-bg: #12362b;
  --dt-ok-text: #63d9a6;
  --dt-warn-bg: #3b2d13;
  --dt-warn-text: #f0b866;
  --dt-err-bg: #3a1d1e;
  --dt-launcher-inner: linear-gradient(145deg, #1e2d4b, #16233c);
  --dt-launcher-text: #cfe0ff;
  --dt-launcher-ring: #2a3a57;
  --dt-q-stem: #dbe6f8;
  --dt-q-answer: #c4d3ec;
  --dt-answer-border: #2b3b58;
  --dt-empty-border: #32435f;
  --dt-btn-hover-border: #3d5276;
  --dt-btn-hover-bg: #1d2c47;
  --dt-score-bg: linear-gradient(135deg, rgba(37, 99, 235, .30), rgba(14, 165, 164, .24));
  --dt-score-border: rgba(96, 165, 250, .42);
  --dt-score-text: #b9d5ff;
  --dt-score-num: #7cc7ff;
  --dt-head-pill-bg: rgba(21, 34, 58, .9);
  --dt-head-pill-border: rgba(70, 96, 140, .72);
  --dt-head-pill-shadow: 0 2px 10px rgba(0, 0, 0, .25);
  --dt-ver-bg: rgba(147, 164, 189, .12);
  --dt-ver-border: rgba(147, 164, 189, .18);
  --dt-avatar-bg: linear-gradient(145deg, #2563eb, #0d9488);
  --dt-avatar-text: #eaf4ff;
  --dt-disclaimer-bg: #33270f;
  --dt-disclaimer-text: #f0c87a;
  --dt-link: #7db2ff;
}

*, *::before, *::after { box-sizing: border-box; }

button, input, select, textarea { font: inherit; }

.launcher {
  position: fixed;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 58px;
  height: 58px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  overflow: visible;
  cursor: grab;
  z-index: 2147483640;
  background: transparent;
  pointer-events: auto;
  filter: drop-shadow(0 6px 16px rgba(26, 51, 97, .22));
  transition: transform .18s ease;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.launcher:hover { transform: translateY(-50%) scale(1.05); }
.launcher.positioned { right: auto; transform: none; }
.launcher.positioned:hover { transform: scale(1.05); }
.launcher.dragging,
.launcher.dragging:hover { transition: none; cursor: grabbing; transform: scale(1.05); }
.launcher-ring {
  width: 58px;
  height: 58px;
  padding: 4px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: conic-gradient(var(--dt-accent) var(--deg, 0deg), var(--dt-launcher-ring) 0deg);
  transition: background .25s ease;
}
.launcher-icon {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 50%;
  object-fit: cover;
  background: var(--dt-launcher-inner);
  box-shadow: 0 1px 3px rgba(23, 43, 82, .16);
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}
.launcher-badge {
  position: absolute;
  left: 50%;
  bottom: -4px;
  transform: translateX(-50%);
  height: 16px;
  line-height: 14px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--dt-card);
  border: 1px solid var(--dt-line);
  color: var(--dt-text);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: -.1px;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(23, 43, 82, .18);
  pointer-events: none;
  user-select: none;
}
:host([data-theme="dark"]) .launcher-badge {
  background: #101b30;
  border-color: #2c4470;
  color: #cfe0ff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, .4);
}
.launcher-inner {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--dt-launcher-inner);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dt-launcher-text);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -.2px;
  border: 1px solid rgba(37, 99, 235, .12);
}
:host([data-theme="dark"]) .launcher-inner { border-color: rgba(96, 165, 250, .22); }
.launcher.busy .launcher-ring { animation: dt-pulse 1.4s ease-in-out infinite; }
@keyframes dt-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(.94); }
}

.panel {
  position: fixed;
  right: 82px;
  top: 50%;
  width: 392px;
  max-width: calc(100vw - 96px);
  height: min(82vh, 640px);
  max-height: calc(100vh - 16px);
  transform: translate(14px, -50%);
  opacity: 0;
  pointer-events: none;
  transition: transform .2s ease, opacity .2s ease;
  z-index: 2147483639;
  background: var(--dt-bg);
  border: 1px solid var(--dt-panel-border);
  border-radius: 20px;
  box-shadow: var(--dt-panel-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.panel.positioned { right: auto; transform: translateY(8px) scale(.985); }
.panel.open { transform: translate(0, -50%); opacity: 1; pointer-events: auto; }
.panel.positioned.open { transform: none; }

.panel-head {
  padding: 12px 12px 11px;
  background: var(--dt-head-bg);
  border-bottom: 1px solid var(--dt-line);
  flex: 0 0 auto;
  cursor: move;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.panel-head.dragging { cursor: grabbing; }
.head-row { display: flex; align-items: center; gap: 4px; min-height: 36px; }
.head-brand { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1 1 auto; overflow: hidden; }
.head-brand .brand-mark { width: 28px; height: 28px; }
.head-brand-title { flex: 0 1 auto; min-width: 0; font-size: 15px; font-weight: 800; color: var(--dt-title); letter-spacing: -.3px; line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.head-brand-ver { flex: 0 0 auto; padding: 2px 6px; border-radius: 999px; background: var(--dt-ver-bg); border: 1px solid var(--dt-ver-border); color: var(--dt-muted); font-size: 9.5px; font-weight: 650; line-height: 1.2; white-space: nowrap; }
.head-actions { display: flex; align-items: center; gap: 0; margin-left: auto; flex: 0 0 auto; }
.head-account-pill {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 0 1 auto;
  max-width: 60%;
  height: 34px;
  padding: 3px 6px 3px 3px;
  background: var(--dt-head-pill-bg);
  border: 1px solid var(--dt-head-pill-border);
  border-radius: 999px;
  box-shadow: var(--dt-head-pill-shadow);
}
.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(145deg, var(--dt-accent), var(--dt-accent-2));
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 16px;
  font-weight: 800;
  flex: 0 0 auto;
  overflow: hidden;
}
.brand-mark.has-icon {
  background: transparent;
  border-radius: 50%;
  box-shadow: none;
  filter: drop-shadow(0 3px 8px rgba(37, 99, 235, .24));
}
.brand-mark img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  border-radius: inherit;
  user-select: none;
  -webkit-user-drag: none;
}
.brand-text { min-width: 0; flex: 1; }
.brand-title { display: flex; align-items: center; gap: 6px; font-size: 15px; font-weight: 750; color: var(--dt-title); }
.brand-tag { font-size: 10px; font-weight: 600; color: var(--dt-note-text); background: var(--dt-note-bg); border: 1px solid var(--dt-note-border); padding: 1px 6px; border-radius: 999px; }
.head-platform { margin-top: 2px; color: var(--dt-muted); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.icon-btn {
  width: 28px;
  height: 28px;
  border: 0;
  background: transparent;
  color: var(--dt-muted);
  border-radius: 999px;
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 15px;
  line-height: 1;
  padding: 0;
  transition: background .15s ease, color .15s ease;
}
.icon-btn:hover { color: var(--dt-text); background: var(--dt-icon-bg-hover); }
.icon-btn svg { display: block; width: 17px; height: 17px; }
.theme-btn .theme-icon { display: none; }
:host(:not([data-theme="dark"])) .theme-btn .theme-icon-sun { display: block; }
:host([data-theme="dark"]) .theme-btn .theme-icon-moon { display: block; }
.hide-btn .hide-icon { width: 16px; height: 16px; stroke-width: 2.1; }

.head-user-chip,
.head-score-chip {
  appearance: none;
  border: 0;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  min-width: 0;
  padding: 0;
}
.head-user-chip { gap: 4px; flex: 0 1 auto; overflow: hidden; border-radius: 999px; }
.head-user-chip:hover .head-user-name { color: var(--dt-link); }
.head-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--dt-avatar-bg);
  color: var(--dt-avatar-text);
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 800;
  flex: 0 0 auto;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .28);
}
.head-user-chip.logged .head-avatar { background: var(--dt-avatar-bg); color: var(--dt-avatar-text); }
.head-user-name { font-size: 12.5px; font-weight: 650; color: var(--dt-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.head-score-chip {
  gap: 2px;
  padding: 2px 7px;
  flex: 0 0 auto;
  border-radius: 999px;
  background: var(--dt-score-bg);
  border: 1px solid var(--dt-score-border);
  color: var(--dt-score-text);
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
  transition: filter .15s ease;
}
.head-score-chip:hover { filter: brightness(.98); }
.head-score-chip b { font-size: 12px; font-weight: 800; color: var(--dt-score-num); letter-spacing: -.1px; }

.tabs { display: flex; gap: 4px; padding: 8px 12px 0; background: var(--dt-surface); border-bottom: 1px solid var(--dt-line); flex: 0 0 auto; }
.tab {
  appearance: none;
  border: 0;
  background: transparent;
  padding: 8px 12px 9px;
  color: var(--dt-muted);
  font-weight: 600;
  font-size: 12.5px;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  border-radius: 8px 8px 0 0;
}
.tab:hover { color: var(--dt-text); background: var(--dt-surface-2); }
.tab.active { color: var(--dt-accent); border-bottom-color: var(--dt-accent); }

.pane { display: none; padding: 12px; overflow-y: auto; flex: 1 1 auto; min-height: 0; }
.pane.active { display: block; }

.status-line {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 20px;
  margin: 0 2px 10px;
  color: var(--dt-muted);
  font-size: 11.5px;
}
.status-dot { width: 7px; height: 7px; border-radius: 50%; background: #9fb0c7; flex: 0 0 auto; }
.status-dot.ok { background: #16a36a; }
.status-dot.warn { background: #e59b27; }
.status-dot.err { background: #d54a3e; }
.status-dot.info { background: var(--dt-accent); }

.toolbar { display: flex; align-items: center; gap: 6px; margin-bottom: 10px; flex-wrap: nowrap; }
.toolbar .btn { padding: 8px 9px; font-size: 12px; flex: 0 0 auto; }
.toolbar .btn.paused-active { border-color: var(--dt-accent); color: var(--dt-accent); background: var(--dt-surface); }
.btn {
  appearance: none;
  border: 1px solid var(--dt-line);
  background: var(--dt-surface);
  color: var(--dt-text);
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12.5px;
  font-weight: 650;
  cursor: pointer;
  transition: transform .12s ease, background .12s ease, border-color .12s ease;
  white-space: nowrap;
}
.btn:hover { border-color: var(--dt-btn-hover-border); background: var(--dt-btn-hover-bg); }
.btn:active { transform: translateY(1px); }
.btn:disabled { opacity: .55; cursor: not-allowed; transform: none; }
.btn.primary {
  background: linear-gradient(135deg, var(--dt-accent), #3b82f6);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 4px 12px rgba(37, 99, 235, .25);
}
.btn.primary:hover { background: linear-gradient(135deg, #1d4ed8, #2f6fe8); }
.btn.ghost { background: transparent; }
.btn.danger { color: var(--dt-red); border-color: var(--dt-note-border); background: var(--dt-surface); }
.btn.small { padding: 6px 10px; font-size: 11.5px; border-radius: 8px; }

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  margin-bottom: 10px;
  background: var(--dt-surface);
  border: 1px solid var(--dt-line);
  border-radius: 10px;
  color: var(--dt-muted);
  font-size: 11.5px;
}
.summary-row strong { color: var(--dt-text); font-weight: 700; }
.quick-toggle { display: inline-flex; align-items: center; gap: 5px; cursor: pointer; user-select: none; color: var(--dt-muted); }
.quick-toggle input { accent-color: var(--dt-accent); margin: 0; }

.q-list { display: flex; flex-direction: column; gap: 8px; }
.empty-state {
  padding: 26px 14px;
  text-align: center;
  color: var(--dt-muted);
  background: var(--dt-surface);
  border: 1px dashed var(--dt-empty-border);
  border-radius: 12px;
  font-size: 12px;
  line-height: 1.7;
}
.q-card {
  background: var(--dt-card);
  border: 1px solid var(--dt-line);
  border-radius: 12px;
  padding: 10px 11px;
  cursor: pointer;
  transition: border-color .15s ease, box-shadow .15s ease;
}
.q-card:hover { border-color: var(--dt-btn-hover-border); box-shadow: 0 4px 14px rgba(48, 83, 145, .08); }
.q-top { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; flex-wrap: wrap; }
.q-index {
  min-width: 22px;
  height: 20px;
  padding: 0 5px;
  border-radius: 6px;
  background: var(--dt-surface-3);
  color: var(--dt-chip-text);
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.chip { display: inline-flex; align-items: center; gap: 3px; padding: 2px 6px; border-radius: 999px; font-size: 10.5px; font-weight: 650; line-height: 1.4; white-space: nowrap; }
.chip.type { background: var(--dt-surface-3); color: var(--dt-muted); }
.chip.pending { background: var(--dt-surface-3); color: var(--dt-muted); }
.chip.solving { background: var(--dt-note-bg); color: var(--dt-note-text); }
.chip.cache, .chip.bank { background: var(--dt-ok-bg); color: var(--dt-green); }
.chip.yizhi { background: var(--dt-ok-bg); color: var(--dt-green); }
.chip.ai { background: #f1ebff; color: var(--dt-purple); }
.chip.random { background: #eef2ff; color: #4f46e5; }
.chip.skipped { background: var(--dt-surface-3); color: var(--dt-muted); }
.chip.none { background: var(--dt-warn-bg); color: var(--dt-amber); }
.chip.error { background: var(--dt-err-bg); color: var(--dt-red); }
.chip.applied { background: var(--dt-ok-bg); color: var(--dt-green); border: 1px solid var(--dt-note-border); }
:host([data-theme="dark"]) .chip.ai { background: #2a2148; color: #c4b5fd; }
:host([data-theme="dark"]) .chip.random { background: #20264d; color: #a5b4fc; }
.q-stem { color: var(--dt-q-stem); font-size: 12.5px; line-height: 1.55; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; word-break: break-word; }
.q-answer { margin-top: 6px; padding-top: 6px; border-top: 1px dashed var(--dt-answer-border); color: var(--dt-q-answer); font-size: 11.5px; word-break: break-word; }
.q-answer .ans-label { color: var(--dt-muted); margin-right: 4px; }
.q-note { margin-top: 4px; color: var(--dt-amber); font-size: 11px; word-break: break-word; }

.foot-hint { padding: 9px 16px 12px; color: var(--dt-muted); font-size: 10.5px; background: var(--dt-surface); border-top: 1px solid var(--dt-line); flex: 0 0 auto; line-height: 1.55; }

.card {
  background: var(--dt-surface);
  border: 1px solid var(--dt-line);
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 10px;
}
.card-title { font-size: 12.5px; font-weight: 700; color: var(--dt-card-title); margin-bottom: 8px; }
.field { margin-bottom: 9px; }
.field label { display: block; color: var(--dt-muted); font-size: 11px; margin-bottom: 4px; }
.input {
  width: 100%;
  border: 1px solid var(--dt-line);
  border-radius: 9px;
  padding: 8px 10px;
  background: var(--dt-input-bg);
  color: var(--dt-text);
  outline: none;
  font-size: 12.5px;
}
.input:focus { border-color: var(--dt-accent); box-shadow: 0 0 0 3px rgba(37, 99, 235, .12); background: var(--dt-input-focus); }
.form-row { display: flex; gap: 8px; align-items: center; }
.form-row > * { flex: 1; }
.form-row > .btn { flex: 0 0 auto; }
.mini-note { color: var(--dt-muted); font-size: 11px; line-height: 1.6; margin-top: 7px; }
.inline-note {
  color: var(--dt-note-text);
  background: var(--dt-note-bg);
  border: 1px solid var(--dt-note-border);
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 10.5px;
  line-height: 1.5;
  margin-bottom: 9px;
}
.select-field .check-desc { margin: 2px 0 5px; }
.select-field select.input { appearance: auto; cursor: pointer; }
.readonly-value {
  color: var(--dt-text);
  background: var(--dt-surface-2);
  border: 1px solid var(--dt-line);
  border-radius: 9px;
  padding: 9px 11px;
  font-size: 12px;
}
.channel-status {
  margin: 2px 0 8px;
  padding: 6px 8px;
  border-radius: 8px;
  background: var(--dt-surface-3);
  color: var(--dt-muted);
  font-size: 10.5px;
  line-height: 1.5;
}
.channel-status.custom { background: var(--dt-ok-bg); color: var(--dt-ok-text); font-weight: 600; }
.channel-status.partial { background: var(--dt-warn-bg); color: var(--dt-warn-text); }
.label-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.label-row label { margin-bottom: 0 !important; }
.mini-note.ok-note { color: var(--dt-green); }
.mini-note.warn-note { color: var(--dt-amber); }
.link-btn:disabled { opacity: 0.55; cursor: default; }
.card-head-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 7px; }
.card-head-row .card-title { margin-bottom: 0; }
.about-head { display: flex; align-items: center; gap: 10px; }
.about-info { min-width: 0; flex: 1; }
.about-name-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.about-name { font-size: 14px; font-weight: 750; color: var(--dt-title); }
.about-version { color: var(--dt-muted); font-size: 11px; margin-top: 2px; }
.about-desc { color: var(--dt-text); font-size: 11.5px; line-height: 1.65; margin-top: 9px; }
.about-meta { display: flex; align-items: baseline; gap: 8px; margin-top: 6px; padding-top: 6px; border-top: 1px dashed var(--dt-soft-line); font-size: 11px; color: var(--dt-muted); }
.about-meta > span { flex: 0 0 48px; }
.about-meta strong { color: var(--dt-text); font-weight: 600; word-break: break-word; flex: 1; }
.about-disclaimer { margin-top: 8px; padding: 6px 8px; border-radius: 8px; background: var(--dt-disclaimer-bg); color: var(--dt-disclaimer-text); font-size: 10.5px; line-height: 1.55; }
.update-status { color: var(--dt-muted); font-size: 11.5px; margin-bottom: 8px; line-height: 1.5; }
.update-status.has-update { color: var(--dt-accent); font-weight: 600; }
.update-status.is-latest { color: var(--dt-green); }
.update-status.is-error { color: var(--dt-red); }
.notice-body { color: var(--dt-text); font-size: 11.5px; line-height: 1.7; white-space: pre-wrap; word-break: break-word; max-height: 150px; overflow-y: auto; }
.link-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.link-btn { border: 0; background: transparent; padding: 0; color: var(--dt-link); font-size: 11.5px; cursor: pointer; }
.link-btn:hover { text-decoration: underline; }

.account-hero { display: flex; align-items: center; gap: 10px; }
.avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--dt-avatar-bg);
  color: var(--dt-avatar-text);
  display: grid;
  place-items: center;
  font-size: 16px;
  font-weight: 750;
  flex: 0 0 auto;
}
.account-name { font-weight: 700; font-size: 13px; color: var(--dt-title); }
.account-id { color: var(--dt-muted); font-size: 11px; margin-top: 1px; }
.score-box { display: flex; align-items: baseline; gap: 5px; margin: 10px 0; }
.score-num { font-size: 24px; font-weight: 800; color: var(--dt-accent); letter-spacing: -.5px; }
.score-label { color: var(--dt-muted); font-size: 11px; }
.btn-row { display: flex; flex-wrap: wrap; gap: 6px; }

.log-card { padding-bottom: 6px; }
.log-bar { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; flex-wrap: wrap; }
.log-filters { display: flex; align-items: center; gap: 4px; flex-wrap: nowrap; }
.log-filter {
  appearance: none;
  border: 1px solid var(--dt-line);
  background: var(--dt-surface-2);
  color: var(--dt-muted);
  border-radius: 999px;
  padding: 4px 8px;
  font-size: 10.5px;
  font-weight: 650;
  cursor: pointer;
  white-space: nowrap;
  line-height: 1.2;
}
.log-filter:hover { border-color: var(--dt-btn-hover-border); color: var(--dt-text); }
.log-filter.active { background: var(--dt-accent); border-color: var(--dt-accent); color: #fff; }
.log-count { color: var(--dt-muted); font-size: 10.5px; white-space: nowrap; }
.log-actions { margin-left: auto; display: flex; align-items: center; gap: 4px; }
.log-action {
  appearance: none;
  border: 1px solid var(--dt-line);
  background: var(--dt-surface-2);
  color: var(--dt-text);
  border-radius: 999px;
  padding: 4px 9px;
  font-size: 10.5px;
  font-weight: 650;
  cursor: pointer;
  white-space: nowrap;
  line-height: 1.2;
}
.log-action:hover { border-color: var(--dt-btn-hover-border); background: var(--dt-btn-hover-bg); }
.log-list { max-height: 172px; overflow-y: auto; padding: 0 2px; margin: 0 -2px; }
.log-row {
  display: grid;
  grid-template-columns: 114px 48px minmax(0, 1fr);
  align-items: start;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid var(--dt-soft-line);
  font-size: 11px;
  line-height: 1.45;
}
.log-row:last-child { border-bottom: 0; }
.log-time { color: var(--dt-muted); font-size: 10px; white-space: nowrap; font-variant-numeric: tabular-nums; padding-top: 1px; }
.log-state { display: inline-flex; align-items: center; gap: 4px; font-weight: 650; color: var(--dt-muted); white-space: nowrap; }
.log-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex: 0 0 auto; }
.log-state.success { color: var(--dt-green); }
.log-state.info { color: var(--dt-muted); }
.log-state.warn { color: var(--dt-amber); }
.log-state.error { color: var(--dt-red); }
.log-msg { color: var(--dt-text); word-break: break-word; }
.log-empty { padding: 14px 0 10px; text-align: center; color: var(--dt-muted); font-size: 11px; }

.check-row { display: flex; align-items: flex-start; gap: 8px; padding: 7px 0; border-bottom: 1px dashed var(--dt-soft-line); cursor: pointer; }
.check-row:last-of-type { border-bottom: 0; }
.check-row input { margin-top: 2px; accent-color: var(--dt-accent); }
.check-main { font-size: 12.5px; color: var(--dt-text); }
.check-desc { color: var(--dt-muted); font-size: 10.5px; margin-top: 1px; }

.toast-wrap { position: fixed; right: 82px; bottom: 26px; z-index: 2147483641; display: flex; flex-direction: column; gap: 6px; align-items: flex-end; pointer-events: none; }
.toast {
  max-width: min(320px, calc(100vw - 24px));
  padding: 8px 11px;
  border-radius: 10px;
  background: rgba(24, 34, 53, .94);
  color: #fff;
  font-size: 12px;
  box-shadow: 0 8px 22px rgba(0, 0, 0, .2);
  animation: dt-in .18s ease both;
  word-break: break-word;
}
.toast.err { background: rgba(168, 45, 38, .96); }
.toast.ok { background: rgba(15, 122, 78, .96); }
@keyframes dt-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 640px) {
  .panel { right: 12px; width: 392px; max-width: calc(100vw - 24px); height: 78vh; max-height: 78vh; }
  .launcher { right: 10px; }
  .toast-wrap { right: 12px; }
}
`;
  App.ui = App.ui || {};
  App.ui.css = css;
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/ui/panel.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const doc = global.document;

  const STATUS_LABELS = {
    pending: '待答',
    solving: '解析中',
    cache: '本地缓存',
    bank: '题库',
    yizhi: '一之题库',
    ai: 'AI',
    random: '随机作答',
    skipped: '已跳过',
    none: '未找到',
    error: '失败',
  };
  const STATUS_CLASS = {
    pending: 'pending',
    solving: 'solving',
    cache: 'cache',
    bank: 'bank',
    yizhi: 'yizhi',
    ai: 'ai',
    random: 'random',
    skipped: 'skipped',
    none: 'none',
    error: 'error',
  };

  function el(tag, cls, text) {
    const n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function svgIcon(className, parts) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = doc.createElementNS(ns, 'svg');
    svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '17');
    svg.setAttribute('height', '17');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.9');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    parts.forEach((p) => {
      const node = doc.createElementNS(ns, p.tag || 'path');
      Object.keys(p).forEach((k) => {
        if (k !== 'tag') node.setAttribute(k, p[k]);
      });
      if (p.tag === 'circle') {
        node.setAttribute('cx', p.cx);
        node.setAttribute('cy', p.cy);
      }
      svg.appendChild(node);
    });
    return svg;
  }

  function themeIcon(kind) {
    if (kind === 'sun') {
      return svgIcon('theme-icon theme-icon-sun', [
        { tag: 'circle', cx: '12', cy: '12', r: '4' },
        { d: 'M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6' },
      ]);
    }
    return svgIcon('theme-icon theme-icon-moon', [
      { d: 'M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5 8.6 8.6 0 1 0 20.5 14.3Z' },
    ]);
  }

  function brandMark() {
    const mark = el('div', 'brand-mark');
    const icon = App.meta && App.meta.iconDataUrl;
    if (icon) {
      mark.classList.add('has-icon');
      const img = doc.createElement('img');
      img.src = icon;
      img.alt = '';
      img.draggable = false;
      mark.appendChild(img);
    } else {
      mark.textContent = '答';
    }
    return mark;
  }

  class PanelUI {
    constructor(handlers) {
      this.h = handlers || {};
      this.state = {
        open: false,
        tab: 'answer',
        platformName: '',
        pageTypeLabel: '',
        statusText: '准备就绪',
        statusTone: 'info',
        done: 0,
        total: 0,
        solved: 0,
        solving: false,
        paused: false,
        logs: [],
        logFilter: 'all',
        questions: [],
        settings: {
          apiBase: 'https://aitwo.icu/dt',
          apiKey: '',
          username: '',
          nickname: '',
          score: 0,
          autoApply: true,
          autoCollect: true,
          useYizhi: true,
          useAI: true,
          aiMode: 'auto',
          customApiBase: '',
          customApiKey: '',
          customApiModel: '',
          autoAnswer: true,
          autoNext: false,
          skipAnswered: false,
          randomAnswer: false,
          theme: 'light',
          launcherPos: null,
          panelPos: null,
        },
      };
      this.cards = [];
      this.mount();
    }

    mount() {
      if (!doc || !doc.body) return;
      const old = doc.getElementById('dt-independent-root');
      if (old) old.remove();
      this.host = el('div');
      this.host.id = 'dt-independent-root';
      this.host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483640;';
      this.shadow = this.host.attachShadow({ mode: 'open' });
      const style = el('style');
      style.textContent = App.ui.css;
      this.shadow.appendChild(style);

      this.buildLauncher();
      this.buildPanel();
      this.buildToasts();
      doc.body.appendChild(this.host);
      this.applyTheme(this.state.settings.theme);
      this.updateHeaderAccount();

      this._onKey = (e) => {
        if (e.key === 'Escape' && this.state.open) this.close();
      };
      this._onResize = () => this.clampSavedPositions();
      doc.addEventListener('keydown', this._onKey, true);
      global.addEventListener('resize', this._onResize);
    }

    buildLauncher() {
      this.launcher = el('button', 'launcher');
      this.launcher.type = 'button';
      this.launcher.title = '智能答题王（按住可拖动）';
      this.launcher.setAttribute('aria-label', '打开智能答题王面板，按住可拖动');
      this.launcher.style.pointerEvents = 'auto';
      const ring = el('span', 'launcher-ring');
      const icon = App.meta && App.meta.iconDataUrl;
      if (icon) {
        const img = doc.createElement('img');
        img.className = 'launcher-icon';
        img.src = icon;
        img.alt = '';
        img.draggable = false;
        ring.appendChild(img);
      } else {
        ring.appendChild(el('span', 'launcher-inner', '答'));
      }
      this.launcher.appendChild(ring);
      this.launcherText = el('span', 'launcher-badge', '0/0');
      this.launcher.appendChild(this.launcherText);
      this.bindLauncherDrag();
      this.shadow.appendChild(this.launcher);
    }

    buildPanel() {
      this.panel = el('div', 'panel');
      const head = el('div', 'panel-head');
      this.panelHead = head;
      const row = el('div', 'head-row');
      const brand = el('div', 'head-brand');
      brand.appendChild(brandMark());
      brand.appendChild(el('div', 'head-brand-title', '智能答题王'));
      brand.appendChild(el('div', 'head-brand-ver', 'v' + ((App.meta && App.meta.version) || '2.7.10')));
      row.appendChild(brand);
      const accountPill = el('div', 'head-account-pill');
      this.headUserChip = el('button', 'head-user-chip');
      this.headUserChip.type = 'button';
      this.headUserChip.title = '查看账号';
      this.headAvatar = el('span', 'head-avatar', '?');
      this.headUserName = el('span', 'head-user-name', '未登录');
      this.headUserChip.appendChild(this.headAvatar);
      this.headUserChip.appendChild(this.headUserName);
      this.headUserChip.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setTab('account');
      });
      accountPill.appendChild(this.headUserChip);
      this.headScoreChip = el('button', 'head-score-chip');
      this.headScoreChip.type = 'button';
      this.headScoreChip.title = '点击刷新积分';
      this.headScoreValue = el('b', null, '--');
      this.headScoreChip.appendChild(this.headScoreValue);
      this.headScoreChip.appendChild(el('span', null, '分'));
      this.headScoreChip.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!this.state.settings.apiKey) {
          this.setTab('account');
          return;
        }
        this.runAsync(this.headScoreChip, () => this.h.onRefresh && this.h.onRefresh());
      });
      accountPill.appendChild(this.headScoreChip);
      row.appendChild(accountPill);

      const actions = el('div', 'head-actions');
      this.themeBtn = el('button', 'icon-btn theme-btn');
      this.themeBtn.type = 'button';
      this.themeBtn.title = '切换深色模式';
      this.themeBtn.setAttribute('aria-label', '切换深色模式');
      this.themeBtn.appendChild(themeIcon('sun'));
      this.themeBtn.appendChild(themeIcon('moon'));
      this.themeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleTheme();
      });
      actions.appendChild(this.themeBtn);
      const closeBtn = el('button', 'icon-btn hide-btn');
      closeBtn.type = 'button';
      closeBtn.title = '收起面板';
      closeBtn.setAttribute('aria-label', '收起面板');
      closeBtn.appendChild(svgIcon('hide-icon', [{ d: 'M5 12h14' }]));
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.close();
      });
      actions.appendChild(closeBtn);
      row.appendChild(actions);
      head.appendChild(row);
      this.panel.appendChild(head);
      this.bindPanelDrag();

      const tabs = el('div', 'tabs');
      this.tabButtons = {};
      [
        ['answer', '答题'],
        ['account', '账号'],
        ['settings', '设置'],
        ['about', '关于'],
      ].forEach(([key, label]) => {
        const b = el('button', 'tab' + (key === 'answer' ? ' active' : ''), label);
        b.type = 'button';
        b.addEventListener('click', () => this.setTab(key));
        this.tabButtons[key] = b;
        tabs.appendChild(b);
      });
      this.panel.appendChild(tabs);

      this.paneAnswer = el('div', 'pane active');
      this.buildAnswerPane();
      this.paneAccount = el('div', 'pane');
      this.paneSettings = el('div', 'pane');
      this.buildSettingsPane();
      this.paneAbout = el('div', 'pane');
      this.buildAboutPane();
      this.panel.appendChild(this.paneAnswer);
      this.panel.appendChild(this.paneAccount);
      this.panel.appendChild(this.paneSettings);
      this.panel.appendChild(this.paneAbout);

      const hint = el('div', 'foot-hint', '只填写答案，不自动交卷；提交前请自行核对，主观题与验证码需人工处理。');
      this.panel.appendChild(hint);
      this.panel.addEventListener('click', (e) => e.stopPropagation());
      this.shadow.appendChild(this.panel);
      this.renderAccount();
    }

    clampPos(x, y, w, h, margin) {
      const m = margin == null ? 6 : margin;
      const vw = Math.max(320, Number(global.innerWidth) || (doc.documentElement && doc.documentElement.clientWidth) || 1024);
      const vh = Math.max(320, Number(global.innerHeight) || (doc.documentElement && doc.documentElement.clientHeight) || 768);
      const maxX = Math.max(m, vw - w - m);
      const maxY = Math.max(m, vh - h - m);
      return {
        x: Math.round(Math.min(Math.max(Number(x) || 0, m), maxX)),
        y: Math.round(Math.min(Math.max(Number(y) || 0, m), maxY)),
      };
    }

    placeLauncher(x, y) {
      const p = this.clampPos(x, y, 56, 56, 6);
      this.launcher.style.left = p.x + 'px';
      this.launcher.style.top = p.y + 'px';
      this.launcher.style.right = 'auto';
      this.launcher.style.transform = 'none';
      this.launcher.classList.add('positioned');
      this._launcherPos = p;
      return p;
    }

    positionPanel() {
      if (!this.panel || !this.state.open) return;
      const rect = this.panel.getBoundingClientRect();
      const w = rect.width || Math.min(392, (Number(global.innerWidth) || 1024) - 24);
      const h = rect.height || Math.min(720, ((Number(global.innerHeight) || 768) * 0.82));
      let x;
      let y;
      if (this._panelPinned && this._panelPos && Number.isFinite(Number(this._panelPos.x)) && Number.isFinite(Number(this._panelPos.y))) {
        x = Number(this._panelPos.x);
        y = Number(this._panelPos.y);
      } else {
        const lr = this.launcher.getBoundingClientRect();
        const gap = 12;
        x = lr.left - w - gap;
        if (x < 8) x = lr.right + gap;
        y = lr.top + lr.height / 2 - h / 2;
      }
      const p = this.clampPos(x, y, w, h, 8);
      this.panel.style.left = p.x + 'px';
      this.panel.style.top = p.y + 'px';
      this.panel.style.right = 'auto';
      this.panel.classList.add('positioned');
      this._panelPos = p;
      this.positionToasts();
    }

    positionToasts() {
      if (!this.toastWrap) return;
      const open = this.state.open && this.panel && this.panel.classList.contains('open');
      if (!open) {
        this.toastWrap.style.left = '';
        this.toastWrap.style.right = '';
        this.toastWrap.style.top = '';
        this.toastWrap.style.bottom = '';
        this.toastWrap.style.transform = '';
        return;
      }
      const r = this.panel.getBoundingClientRect();
      const h = this.toastWrap.offsetHeight || 0;
      let anchorTop = r.top - 8;
      if (h && anchorTop - h < 8) anchorTop = 8 + h;
      this.toastWrap.style.left = (r.left + r.width / 2) + 'px';
      this.toastWrap.style.right = 'auto';
      this.toastWrap.style.bottom = 'auto';
      this.toastWrap.style.top = anchorTop + 'px';
      this.toastWrap.style.transform = 'translate(-50%, -100%)';
    }

    clampSavedPositions() {
      if (!this.launcher) return;
      if (this.launcher.classList.contains('positioned') && this._launcherPos) {
        this.placeLauncher(this._launcherPos.x, this._launcherPos.y);
      }
      if (this.panel && this.panel.classList.contains('positioned') && this._panelPos) {
        const rect = this.panel.getBoundingClientRect();
        const p = this.clampPos(this._panelPos.x, this._panelPos.y, rect.width, rect.height, 8);
        this.panel.style.left = p.x + 'px';
        this.panel.style.top = p.y + 'px';
        this._panelPos = p;
      }
    }

    bindLauncherDrag() {
      const btn = this.launcher;
      let start = null;
      btn.addEventListener('pointerdown', (e) => {
        if (e.button != null && e.button !== 0) return;
        const r = btn.getBoundingClientRect();
        start = { px: e.clientX, py: e.clientY, left: r.left, top: r.top, id: e.pointerId, moved: false, last: null };
        try {
          btn.setPointerCapture(e.pointerId);
        } catch {}
      });
      btn.addEventListener('pointermove', (e) => {
        if (!start || e.pointerId !== start.id) return;
        const dx = e.clientX - start.px;
        const dy = e.clientY - start.py;
        if (!start.moved && Math.hypot(dx, dy) < 5) return;
        if (!start.moved) {
          start.moved = true;
          btn.classList.add('dragging');
        }
        e.preventDefault();
        start.last = this.placeLauncher(start.left + dx, start.top + dy);
      });
      const finish = (e) => {
        if (!start) return;
        const moved = start.moved;
        const last = start.last;
        const id = start.id;
        start = null;
        btn.classList.remove('dragging');
        try {
          btn.releasePointerCapture(id);
        } catch {}
        if (moved) {
          this._launcherMoved = true;
          setTimeout(() => {
            this._launcherMoved = false;
          }, 90);
          if (last && typeof this.h.onSaveUiState === 'function') this.h.onSaveUiState({ launcherPos: last });
          if (this.state.open && !this._panelPinned) this.positionPanel();
        }
      };
      btn.addEventListener('pointerup', finish);
      btn.addEventListener('pointercancel', finish);
      btn.addEventListener('click', (e) => {
        if (this._launcherMoved) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        this.toggle();
      });
    }

    bindPanelDrag() {
      const head = this.panelHead;
      let start = null;
      head.addEventListener('pointerdown', (e) => {
        if (e.button != null && e.button !== 0) return;
        const t = e.target;
        if (t && t.closest && t.closest('button,input,select,textarea,a,.tab')) return;
        if (!this.panel.classList.contains('open')) return;
        const r = this.panel.getBoundingClientRect();
        start = { px: e.clientX, py: e.clientY, left: r.left, top: r.top, w: r.width, h: r.height, id: e.pointerId, moved: false, last: null };
        try {
          head.setPointerCapture(e.pointerId);
        } catch {}
      });
      head.addEventListener('pointermove', (e) => {
        if (!start || e.pointerId !== start.id) return;
        const dx = e.clientX - start.px;
        const dy = e.clientY - start.py;
        if (!start.moved && Math.hypot(dx, dy) < 4) return;
        if (!start.moved) {
          start.moved = true;
          head.classList.add('dragging');
          this.panel.classList.add('positioned');
        }
        e.preventDefault();
        const p = this.clampPos(start.left + dx, start.top + dy, start.w, start.h, 8);
        this.panel.style.left = p.x + 'px';
        this.panel.style.top = p.y + 'px';
        this.panel.style.right = 'auto';
        this._panelPos = p;
        this._panelPinned = true;
        start.last = p;
        this.positionToasts();
      });
      const finish = (e) => {
        if (!start) return;
        const moved = start.moved;
        const last = start.last;
        const id = start.id;
        start = null;
        head.classList.remove('dragging');
        try {
          head.releasePointerCapture(id);
        } catch {}
        if (moved && last && typeof this.h.onSaveUiState === 'function') {
          this.h.onSaveUiState({ panelPos: last });
        }
      };
      head.addEventListener('pointerup', finish);
      head.addEventListener('pointercancel', finish);
    }

    applyTheme(theme) {
      const t = theme === 'dark' ? 'dark' : 'light';
      this.state.settings.theme = t;
      if (this.host) this.host.dataset.theme = t;
      if (this.themeBtn) {
        this.themeBtn.title = t === 'dark' ? '切换浅色模式' : '切换深色模式';
        this.themeBtn.setAttribute('aria-label', t === 'dark' ? '切换浅色模式' : '切换深色模式');
      }
      if (this.settingTheme && this.settingTheme.value !== t) this.settingTheme.value = t;
    }

    toggleTheme() {
      const next = this.state.settings.theme === 'dark' ? 'light' : 'dark';
      this.applyTheme(next);
      if (typeof this.h.onQuickSetting === 'function') this.h.onQuickSetting('theme', next);
    }

    updateHeaderAccount() {
      if (!this.headUserName || !this.headScoreValue) return;
      const s = this.state.settings || {};
      const logged = Boolean(s.apiKey);
      const name = logged ? s.nickname || s.username || '已登录用户' : '未登录';
      this.headUserName.textContent = name;
      this.headAvatar.textContent = String(name).slice(0, 1).toUpperCase();
      this.headUserChip.classList.toggle('logged', logged);
      this.headUserChip.title = logged ? `账号：${name}${s.username ? '（@' + s.username + '）' : ''}` : '点击前往账号页登录';
      this.headScoreValue.textContent = logged ? String(Number(s.score) || 0) : '--';
      this.headScoreChip.title = logged ? '点击刷新积分' : '登录后查看积分';
    }

    buildAnswerPane() {
      const status = el('div', 'status-line');
      this.statusDot = el('span', 'status-dot info');
      this.statusText = el('span', null, '准备就绪');
      status.appendChild(this.statusDot);
      status.appendChild(this.statusText);
      this.paneAnswer.appendChild(status);

      const toolbar = el('div', 'toolbar');
      this.solveBtn = el('button', 'btn primary', '一键答题');
      this.solveBtn.type = 'button';
      this.solveBtn.addEventListener('click', () => {
        if (typeof this.h.onSolve === 'function') this.h.onSolve();
      });
      const scanBtn = el('button', 'btn ghost', '扫描题目');
      scanBtn.type = 'button';
      scanBtn.addEventListener('click', () => {
        if (typeof this.h.onScan === 'function') this.h.onScan();
      });
      this.scanBtn = scanBtn;
      toolbar.appendChild(this.solveBtn);
      toolbar.appendChild(scanBtn);
      this.pauseBtn = el('button', 'btn ghost pause-btn', '暂停答题');
      this.pauseBtn.type = 'button';
      this.pauseBtn.title = '暂停或继续答题';
      this.pauseBtn.addEventListener('click', () => {
        if (typeof this.h.onTogglePause === 'function') this.h.onTogglePause();
      });
      const restartBtn = el('button', 'btn ghost restart-btn', '重新答题');
      restartBtn.type = 'button';
      restartBtn.title = '重置当前页面进度并重新答题';
      restartBtn.addEventListener('click', () => {
        if (typeof this.h.onRestart === 'function') this.h.onRestart();
      });
      toolbar.appendChild(this.pauseBtn);
      toolbar.appendChild(restartBtn);
      this.paneAnswer.appendChild(toolbar);

      const summary = el('div', 'summary-row');
      const left = el('span');
      left.appendChild(doc.createTextNode('已处理 '));
      this.sumDone = el('strong', null, '0');
      left.appendChild(this.sumDone);
      left.appendChild(doc.createTextNode(' / '));
      this.sumTotal = el('strong', null, '0');
      left.appendChild(this.sumTotal);
      left.appendChild(doc.createTextNode(' · 找到 '));
      this.sumSolved = el('strong', null, '0');
      left.appendChild(this.sumSolved);
      summary.appendChild(left);

      const toggle = el('label', 'quick-toggle');
      this.quickAutoApply = doc.createElement('input');
      this.quickAutoApply.type = 'checkbox';
      this.quickAutoApply.checked = true;
      this.quickAutoApply.addEventListener('change', () => {
        const checked = Boolean(this.quickAutoApply.checked);
        this.state.settings.autoApply = checked;
        if (this.settingAutoApply) this.settingAutoApply.checked = checked;
        if (typeof this.h.onQuickSetting === 'function') this.h.onQuickSetting('autoApply', checked);
      });
      toggle.appendChild(this.quickAutoApply);
      toggle.appendChild(doc.createTextNode('自动填入'));
      summary.appendChild(toggle);
      this.paneAnswer.appendChild(summary);

      this.qList = el('div', 'q-list');
      this.renderQuestionList();
      this.paneAnswer.appendChild(this.qList);
    }

    buildSettingsPane() {
      // 三方 API（可选，OpenAI 兼容接口）
      const customCard = el('div', 'card');
      customCard.appendChild(el('div', 'card-title', '三方 API（可选）'));
      customCard.appendChild(
        el(
          'div',
          'inline-note',
          '修改后立即生效，对当前页面的答题也起作用。填写后优先使用你的 OpenAI 兼容三方 API，不扣除系统积分；三项全部填写才生效，留空或未填完整时由系统云端 AI 自动兜底。密钥仅保存在本机脚本存储，并会随答题请求发送到当前后端地址（默认 https://aitwo.icu/dt）中转；如不希望提供三方 Key，可留空使用系统云端 AI。'
        )
      );
      const fcb = el('div', 'field');
      fcb.appendChild(el('label', null, '三方 API 地址'));
      this.settingCustomBase = el('input', 'input');
      this.settingCustomBase.type = 'url';
      this.settingCustomBase.placeholder = 'https://api.deepseek.com/v1';
      this.settingCustomBase.autocomplete = 'off';
      fcb.appendChild(this.settingCustomBase);
      customCard.appendChild(fcb);

      const fck = el('div', 'field');
      fck.appendChild(el('label', null, '三方 API Key'));
      this.settingCustomKey = el('input', 'input');
      this.settingCustomKey.type = 'password';
      this.settingCustomKey.placeholder = 'sk-...';
      this.settingCustomKey.autocomplete = 'new-password';
      fck.appendChild(this.settingCustomKey);
      customCard.appendChild(fck);

      const fcm = el('div', 'field');
      const modelLabelRow = el('div', 'label-row');
      modelLabelRow.appendChild(el('label', null, '三方模型名称'));
      this.customDetectBtn = el('button', 'link-btn', '自动识别');
      this.customDetectBtn.type = 'button';
      modelLabelRow.appendChild(this.customDetectBtn);
      fcm.appendChild(modelLabelRow);
      this.settingCustomModel = el('input', 'input');
      this.settingCustomModel.type = 'text';
      this.settingCustomModel.placeholder = '输入地址与 Key 后自动识别';
      this.settingCustomModel.autocomplete = 'off';
      this.customModelList = doc.createElement('datalist');
      this.customModelList.id = 'dt-custom-model-list';
      this.settingCustomModel.setAttribute('list', 'dt-custom-model-list');
      fcm.appendChild(this.customModelList);
      fcm.appendChild(this.settingCustomModel);
      this.customDetectNote = el('div', 'mini-note', '输入三方 API 地址和 Key 后自动识别可用模型，也可手动填写。');
      fcm.appendChild(this.customDetectNote);
      customCard.appendChild(fcm);

      this.customStatus = el('div', 'channel-status', '当前通道：系统云端 AI（由后台配置模型）');
      customCard.appendChild(this.customStatus);

      const updateCustomStatus = () => {
        if (!this.customStatus) return;
        const base = String((this.settingCustomBase && this.settingCustomBase.value) || '').trim();
        const key = String((this.settingCustomKey && this.settingCustomKey.value) || '').trim();
        const model = String((this.settingCustomModel && this.settingCustomModel.value) || '').trim();
        if (base && key && model) {
          this.customStatus.textContent = `当前通道：三方 API · ${model}`;
          this.customStatus.className = 'channel-status custom';
        } else if (base || key || model) {
          this.customStatus.textContent = '当前通道：三项未填完整，仍使用系统云端 AI';
          this.customStatus.className = 'channel-status partial';
        } else {
          this.customStatus.textContent = '当前通道：系统云端 AI（由后台配置模型）';
          this.customStatus.className = 'channel-status';
        }
      };
      this.updateCustomStatus = updateCustomStatus;

      const applyCustom = (silent, cleared, quiet) => {
        const patch = {
          customApiBase: String(this.settingCustomBase.value || '').trim().replace(/\/+$/, ''),
          customApiKey: String(this.settingCustomKey.value || '').trim(),
          customApiModel: String(this.settingCustomModel.value || '').trim(),
        };
        if (patch.customApiBase && !/^https:\/\//i.test(patch.customApiBase)) {
          this.showToast('三方 API 地址必须是 https:// 开头', 'err');
          return;
        }
        updateCustomStatus();
        if (typeof this.h.onSaveSettings === 'function') {
          this.h.onSaveSettings(patch, { silent: Boolean(silent), quiet: Boolean(quiet) });
        }
        if (cleared) this.showToast('已清空三方 API，使用系统云端 AI', 'ok');
      };

      const resetDetectNote = () => {
        if (!this.customDetectNote) return;
        this.customDetectNote.textContent = '输入三方 API 地址和 Key 后自动识别可用模型，也可手动填写。';
        this.customDetectNote.className = 'mini-note';
      };

      const detectCustomModels = (manual) => {
        const base = String(this.settingCustomBase.value || '').trim().replace(/\/+$/, '');
        const key = String(this.settingCustomKey.value || '').trim();
        if (!base || !/^https:\/\//i.test(base)) {
          if (manual) this.showToast('请先填写 https:// 开头的三方 API 地址', 'err');
          return Promise.resolve(null);
        }
        if (!key) {
          if (manual) this.showToast('请先填写三方 API Key', 'err');
          return Promise.resolve(null);
        }
        if (this._detecting) return Promise.resolve(null);
        if (typeof this.h.onDetectModels !== 'function') return Promise.resolve(null);
        this._detecting = true;
        const btn = this.customDetectBtn;
        if (btn) {
          btn.disabled = true;
          btn.textContent = '识别中…';
        }
        if (this.customDetectNote) {
          this.customDetectNote.textContent = '正在向三方 API 获取模型列表…';
          this.customDetectNote.className = 'mini-note';
        }
        return Promise.resolve()
          .then(() => this.h.onDetectModels(base, key))
          .then((list) => {
            const models = Array.isArray(list) ? list.map((x) => String(x || '').trim()).filter(Boolean) : [];
            if (!models.length) throw new Error('未返回可用模型');
            this.customModels = models;
            if (this.customModelList) {
              while (this.customModelList.firstChild) this.customModelList.removeChild(this.customModelList.firstChild);
              models.slice(0, 200).forEach((id) => {
                const opt = doc.createElement('option');
                opt.value = id;
                this.customModelList.appendChild(opt);
              });
            }
            const picked = App.utils.pickPreferredModel(models) || models[0];
            this.settingCustomModel.value = picked;
            updateCustomStatus();
            if (this.customDetectNote) {
              this.customDetectNote.textContent = `已识别 ${models.length} 个模型，已自动填入「${picked}」；可下拉选择或手动修改。`;
              this.customDetectNote.className = 'mini-note ok-note';
            }
            applyCustom(true, false, true);
            if (manual) this.showToast(`已识别并填入模型：${picked}`, 'ok');
            return picked;
          })
          .catch((e) => {
            if (this.customDetectNote) {
              this.customDetectNote.textContent = `自动识别失败：${(e && e.message) || '网络异常'}，请手动填写模型名称。`;
              this.customDetectNote.className = 'mini-note warn-note';
            }
            updateCustomStatus();
            if (manual) this.showToast((e && e.message) || '自动识别模型失败', 'err');
            return null;
          })
          .finally(() => {
            this._detecting = false;
            if (btn) {
              btn.disabled = false;
              btn.textContent = '自动识别';
            }
          });
      };
      this.detectCustomModels = detectCustomModels;

      const scheduleDetect = () => {
        if (this._customDetectTimer) clearTimeout(this._customDetectTimer);
        const base = String(this.settingCustomBase.value || '').trim();
        const key = String(this.settingCustomKey.value || '').trim();
        if (!base || !/^https:\/\//i.test(base) || !key) return;
        this._customDetectTimer = setTimeout(() => {
          this._customDetectTimer = null;
          detectCustomModels(false);
        }, 450);
      };

      this.settingCustomBase.addEventListener('change', () => {
        resetDetectNote();
        updateCustomStatus();
        applyCustom(true, false, true);
        scheduleDetect();
      });
      this.settingCustomKey.addEventListener('change', () => {
        resetDetectNote();
        updateCustomStatus();
        applyCustom(true, false, true);
        scheduleDetect();
      });
      this.settingCustomModel.addEventListener('change', () => {
        updateCustomStatus();
        applyCustom(true, false, true);
      });
      this.customDetectBtn.addEventListener('click', () => detectCustomModels(true));

      const customRow = el('div', 'btn-row');
      const saveCustom = el('button', 'btn primary small', '保存三方 API');
      saveCustom.type = 'button';
      saveCustom.addEventListener('click', () => applyCustom(false));
      const clearCustom = el('button', 'btn small', '清空三方 API');
      clearCustom.type = 'button';
      clearCustom.addEventListener('click', () => {
        if (this._customDetectTimer) {
          clearTimeout(this._customDetectTimer);
          this._customDetectTimer = null;
        }
        this.settingCustomBase.value = '';
        this.settingCustomKey.value = '';
        this.settingCustomModel.value = '';
        if (this.customModelList) {
          while (this.customModelList.firstChild) this.customModelList.removeChild(this.customModelList.firstChild);
        }
        resetDetectNote();
        applyCustom(false, true);
      });
      customRow.appendChild(saveCustom);
      customRow.appendChild(clearCustom);
      customCard.appendChild(customRow);
      this.paneSettings.appendChild(customCard);

      const answerCard = el('div', 'card');
      answerCard.appendChild(el('div', 'card-title', '答题设置'));
      answerCard.appendChild(el('div', 'inline-note', '修改后立即生效，对当前页面的答题也起作用。'));

      const themeField = el('div', 'field select-field');
      themeField.appendChild(el('label', null, '界面主题'));
      this.settingTheme = el('select', 'input');
      [
        ['light', '浅色模式'],
        ['dark', '深色模式'],
      ].forEach(([value, text]) => {
        const opt = doc.createElement('option');
        opt.value = value;
        opt.textContent = text;
        this.settingTheme.appendChild(opt);
      });
      this.settingTheme.addEventListener('change', () => {
        const value = this.settingTheme.value === 'dark' ? 'dark' : 'light';
        this.applyTheme(value);
        if (typeof this.h.onQuickSetting === 'function') this.h.onQuickSetting('theme', value);
      });
      themeField.appendChild(this.settingTheme);
      answerCard.appendChild(themeField);

      const mkCheck = (key, title, desc, defaultVal) => {
        const label = el('label', 'check-row');
        const input = doc.createElement('input');
        input.type = 'checkbox';
        input.checked = defaultVal !== false;
        input.addEventListener('change', () => {
          const value = Boolean(input.checked);
          this.state.settings[key] = value;
          if (key === 'autoApply' && this.quickAutoApply) this.quickAutoApply.checked = value;
          if (typeof this.h.onQuickSetting === 'function') this.h.onQuickSetting(key, value);
        });
        const box = el('span');
        box.appendChild(el('div', 'check-main', title));
        box.appendChild(el('div', 'check-desc', desc));
        label.appendChild(input);
        label.appendChild(box);
        return { label, input };
      };

      const cAutoAnswer = mkCheck('autoAnswer', '自动答题', '识别到题目后自动开始查找并填写', true);
      this.settingAutoAnswer = cAutoAnswer.input;
      answerCard.appendChild(cAutoAnswer.label);

      const cAutoNext = mkCheck('autoNext', '自动跳转', '答完当前题后自动切到下一题', false);
      this.settingAutoNext = cAutoNext.input;
      answerCard.appendChild(cAutoNext.label);

      const cSkip = mkCheck('skipAnswered', '跳过已作答', '页面上已经有答案的题不再填写', false);
      this.settingSkipAnswered = cSkip.input;
      answerCard.appendChild(cSkip.label);

      const cRandom = mkCheck('randomAnswer', '无答案时随机作答', '所有来源都没查到时随机选择一个选项', false);
      this.settingRandomAnswer = cRandom.input;
      answerCard.appendChild(cRandom.label);

      const c1 = mkCheck('autoApply', '自动填入答案', '识别成功后自动点击选项或填写输入框', true);
      this.settingAutoApply = c1.input;
      answerCard.appendChild(c1.label);

      const c2 = mkCheck('autoCollect', '自动收录题目', '答题结果会自动上传到 aitwo.icu 题库（可在此关闭）', true);
      this.settingAutoCollect = c2.input;
      answerCard.appendChild(c2.label);

      const cY = mkCheck('useYizhi', '题库未命中时使用一之题库', '通过自建后端代理查询，不额外扣除积分', true);
      this.settingUseYizhi = cY.input;
      answerCard.appendChild(cY.label);

      const aiField = el('div', 'field select-field');
      aiField.appendChild(el('label', null, '答题 AI 使用方式'));
      aiField.appendChild(
        el('div', 'check-desc', '关闭、仅手动或题库未命中后自动补答；未配置三方 API 时由系统云端 AI 自动兜底。')
      );
      this.settingAiMode = el('select', 'input');
      [
        ['off', '关闭补答'],
        ['manual', '仅手动'],
        ['auto', '自动补答'],
      ].forEach(([value, text]) => {
        const opt = doc.createElement('option');
        opt.value = value;
        opt.textContent = text;
        this.settingAiMode.appendChild(opt);
      });
      this.settingAiMode.addEventListener('change', () => {
        const value = this.settingAiMode.value || 'auto';
        this.state.settings.aiMode = value;
        this.state.settings.useAI = value !== 'off';
        if (typeof this.h.onQuickSetting === 'function') this.h.onQuickSetting('aiMode', value);
      });
      aiField.appendChild(this.settingAiMode);
      answerCard.appendChild(aiField);

      const row2 = el('div', 'btn-row');
      const clear = el('button', 'btn small', '清空本地缓存');
      clear.type = 'button';
      clear.addEventListener('click', () => {
        if (typeof this.h.onClearCache === 'function') this.h.onClearCache();
      });
      row2.appendChild(clear);
      answerCard.appendChild(row2);
      this.paneSettings.appendChild(answerCard);
    }

    applyUpdateInfo(info) {
      const current = (info && info.current) || (App.meta && App.meta.version) || '';
      const latest = (info && info.latest) || '';
      this.latestUpdateInfo = info || null;
      if (!this.updateStatus || !this.updateBtn) return;
      if (info && info.hasUpdate) {
        this.updateStatus.textContent = `发现新版本 v${latest}（当前 v${current}）`;
        this.updateStatus.className = 'update-status has-update';
        this.updateBtn.textContent = `更新到 v${latest}`;
      } else {
        this.updateStatus.textContent = `已是最新版本 v${current || latest}`;
        this.updateStatus.className = 'update-status is-latest';
        this.updateBtn.textContent = '更新';
      }
    }

    loadNotice() {
      if (!this.noticeBody || this._noticeLoading) return;
      this._noticeLoading = true;
      this.noticeBody.textContent = '正在加载公告…';
      Promise.resolve()
        .then(() => (typeof this.h.onLoadNotice === 'function' ? this.h.onLoadNotice() : ''))
        .then((text) => {
          this.noticeBody.textContent = String(text || '').trim() || '暂无公告';
        })
        .catch((e) => {
          this.noticeBody.textContent = `公告加载失败：${(e && e.message) || '网络异常'}`;
        })
        .finally(() => {
          this._noticeLoading = false;
        });
    }

    loadAbout() {
      this.loadNotice();
    }

    buildAboutPane() {
      const meta = App.meta || {};
      const infoCard = el('div', 'card');
      const head = el('div', 'about-head');
      head.appendChild(brandMark());
      const info = el('div', 'about-info');
      const nameRow = el('div', 'about-name-row');
      nameRow.appendChild(el('span', 'about-name', meta.name || '智能答题王'));
      nameRow.appendChild(el('span', 'brand-tag', meta.edition || '独立版'));
      info.appendChild(nameRow);
      info.appendChild(el('div', 'about-version', `当前版本 v${meta.version || '2.7.10'}`));
      head.appendChild(info);
      infoCard.appendChild(head);
      infoCard.appendChild(el('div', 'about-desc', meta.description || '原创独立实现的智能答题王。'));
      const metaRow = el('div', 'about-meta');
      metaRow.appendChild(el('span', null, '作者'));
      metaRow.appendChild(el('strong', null, meta.author || 'aitwo.icu'));
      infoCard.appendChild(metaRow);
      const metaRow2 = el('div', 'about-meta');
      metaRow2.appendChild(el('span', null, '支持平台'));
      metaRow2.appendChild(el('strong', null, '超星学习通、智慧树、中国大学MOOC、职教云、国家开放大学等 40+ 平台'));
      infoCard.appendChild(metaRow2);
      infoCard.appendChild(el('div', 'about-disclaimer', meta.disclaimer || '本脚本仅供学习研究，请勿用于非法用途。'));
      this.paneAbout.appendChild(infoCard);

      const updateCard = el('div', 'card');
      updateCard.appendChild(el('div', 'card-title', '版本更新'));
      this.updateStatus = el('div', 'update-status', '点击「检查更新」获取最新版本');
      updateCard.appendChild(this.updateStatus);
      const uRow = el('div', 'btn-row');
      this.checkUpdateBtn = el('button', 'btn small', '检查更新');
      this.checkUpdateBtn.type = 'button';
      this.checkUpdateBtn.addEventListener('click', () => {
        const btn = this.checkUpdateBtn;
        if (btn.disabled) return;
        btn.disabled = true;
        btn.textContent = '检查中…';
        Promise.resolve()
          .then(() => this.h.onCheckUpdate && this.h.onCheckUpdate())
          .then((info) => {
            this.applyUpdateInfo(info);
            if (info && info.hasUpdate) this.showToast(`发现新版本 v${info.latest}`, 'ok');
            else this.showToast('已是最新版本', 'ok');
          })
          .catch((e) => {
            this.updateStatus.textContent = `检查更新失败：${(e && e.message) || '网络异常'}`;
            this.updateStatus.className = 'update-status is-error';
            this.showToast((e && e.message) || '检查更新失败', 'err');
          })
          .finally(() => {
            btn.disabled = false;
            btn.textContent = '检查更新';
          });
      });
      this.updateBtn = el('button', 'btn small primary', '更新');
      this.updateBtn.type = 'button';
      this.updateBtn.addEventListener('click', () => {
        const btn = this.updateBtn;
        if (btn.disabled) return;
        btn.disabled = true;
        Promise.resolve()
          .then(async () => {
            let info = this.latestUpdateInfo;
            if (!info) info = await this.h.onCheckUpdate();
            this.applyUpdateInfo(info);
            if (info && info.hasUpdate) {
              if (typeof this.h.onUpdate === 'function') this.h.onUpdate(info);
              this.showToast(`正在打开更新 v${info.latest}，按脚本管理器提示安装`, 'ok');
            } else {
              this.showToast('已是最新版本，无需更新', 'ok');
            }
          })
          .catch((e) => this.showToast((e && e.message) || '更新失败', 'err'))
          .finally(() => {
            btn.disabled = false;
          });
      });
      uRow.appendChild(this.checkUpdateBtn);
      uRow.appendChild(this.updateBtn);
      updateCard.appendChild(uRow);
      updateCard.appendChild(el('div', 'mini-note', '点击「更新」会打开最新脚本地址，由 Tampermonkey / ScriptCat 接管安装或更新。'));
      this.paneAbout.appendChild(updateCard);

      const noticeCard = el('div', 'card');
      const noticeHead = el('div', 'card-head-row');
      noticeHead.appendChild(el('div', 'card-title', '当前公告'));
      const refreshNotice = el('button', 'link-btn', '刷新');
      refreshNotice.type = 'button';
      refreshNotice.addEventListener('click', () => this.loadNotice());
      noticeHead.appendChild(refreshNotice);
      noticeCard.appendChild(noticeHead);
      this.noticeBody = el('div', 'notice-body', '点击「关于」后自动加载公告');
      noticeCard.appendChild(this.noticeBody);
      this.paneAbout.appendChild(noticeCard);

      const linksCard = el('div', 'card');
      linksCard.appendChild(el('div', 'card-title', '帮助与链接'));
      const lr = el('div', 'link-row');
      const mkLink = (label, page) => {
        const b = el('button', 'link-btn', label);
        b.type = 'button';
        b.addEventListener('click', () => {
          if (typeof this.h.onOpenPage === 'function') this.h.onOpenPage(page);
        });
        return b;
      };
      lr.appendChild(mkLink('图文使用说明', 'index.html'));
      lr.appendChild(mkLink('问题反馈', 'feedback.html'));
      lr.appendChild(mkLink('个人中心', 'account.html'));
      lr.appendChild(mkLink('充值积分', 'recharge.html'));
      lr.appendChild(mkLink('官网首页', ''));
      linksCard.appendChild(lr);
      linksCard.appendChild(el('div', 'mini-note', '脚本只填写答案，不自动交卷；主观题、图片题与验证码请人工核对。答题结果会自动上传到 aitwo.icu 题库，可在「设置 → 自动收录题目」关闭；登录时的用户名密码、API Key 及三方 API Key 会明确发送到你配置的后端地址。'));
      this.paneAbout.appendChild(linksCard);
    }

    renderAccount() {
      if (!this.paneAccount) return;
      this.paneAccount.textContent = '';
      const s = this.state.settings || {};
      if (s.apiKey) {
        const card = el('div', 'card');
        const hero = el('div', 'account-hero');
        const name = s.nickname || s.username || '已登录用户';
        hero.appendChild(el('div', 'avatar', String(name).slice(0, 1).toUpperCase()));
        const info = el('div');
        info.appendChild(el('div', 'account-name', name));
        info.appendChild(el('div', 'account-id', s.username ? '@' + s.username : 'API Key 已绑定'));
        hero.appendChild(info);
        card.appendChild(hero);

        const scoreBox = el('div', 'score-box');
        scoreBox.appendChild(el('span', 'score-num', String(Number(s.score) || 0)));
        scoreBox.appendChild(el('span', 'score-label', '当前积分'));
        card.appendChild(scoreBox);

        const row = el('div', 'btn-row');
        const refresh = el('button', 'btn small', '刷新余额');
        refresh.type = 'button';
        refresh.addEventListener('click', () => this.runAsync(refresh, () => this.h.onRefresh && this.h.onRefresh()));
        const recharge = el('button', 'btn small primary', '充值积分');
        recharge.type = 'button';
        recharge.addEventListener('click', () => this.h.onOpenPage && this.h.onOpenPage('recharge.html'));
        const account = el('button', 'btn small', '个人中心');
        account.type = 'button';
        account.addEventListener('click', () => this.h.onOpenPage && this.h.onOpenPage('account.html'));
        const logout = el('button', 'btn small danger', '退出登录');
        logout.type = 'button';
        logout.addEventListener('click', () => this.runAsync(logout, () => this.h.onLogout && this.h.onLogout()));
        row.appendChild(refresh);
        row.appendChild(recharge);
        row.appendChild(account);
        row.appendChild(logout);
        card.appendChild(row);
        this.paneAccount.appendChild(card);

        const tip = el('div', 'card');
        tip.appendChild(el('div', 'mini-note', '积分由自建后端统一扣除：题库命中按次扣除，一之题库不扣积分，AI 答题按后台配置扣除；请求失败会自动退回。'));
        this.paneAccount.appendChild(tip);
        this.paneAccount.appendChild(this.buildLogsCard());
        return;
      }

      const card = el('div', 'card');
      card.appendChild(el('div', 'card-title', '登录账号'));
      card.appendChild(el('div', 'inline-note', '登录时会将你输入的用户名和密码发送到当前后端地址（默认 https://aitwo.icu/dt）进行验证，密码不会保存到本地脚本存储；请只使用你信任的后端地址。'));
      const fu = el('div', 'field');
      fu.appendChild(el('label', null, '用户名'));
      this.loginUser = el('input', 'input');
      this.loginUser.type = 'text';
      this.loginUser.autocomplete = 'username';
      this.loginUser.placeholder = '请输入用户名';
      fu.appendChild(this.loginUser);
      card.appendChild(fu);

      const fp = el('div', 'field');
      fp.appendChild(el('label', null, '密码'));
      this.loginPass = el('input', 'input');
      this.loginPass.type = 'password';
      this.loginPass.autocomplete = 'current-password';
      this.loginPass.placeholder = '请输入密码';
      fp.appendChild(this.loginPass);
      card.appendChild(fp);

      const loginBtn = el('button', 'btn primary small', '登录');
      loginBtn.type = 'button';
      loginBtn.addEventListener('click', () => {
        this.runAsync(loginBtn, () =>
          this.h.onLoginPassword && this.h.onLoginPassword(this.loginUser.value, this.loginPass.value)
        );
      });
      card.appendChild(loginBtn);
      this.paneAccount.appendChild(card);

      const keyCard = el('div', 'card');
      keyCard.appendChild(el('div', 'card-title', '使用 API Key 登录'));
      this.loginKey = el('input', 'input');
      this.loginKey.type = 'text';
      this.loginKey.placeholder = '粘贴个人 API Key';
      keyCard.appendChild(this.loginKey);
      const keyBtn = el('button', 'btn small');
      keyBtn.type = 'button';
      keyBtn.textContent = '用 Key 登录';
      keyBtn.style.marginTop = '8px';
      keyBtn.addEventListener('click', () => {
        this.runAsync(keyBtn, () => this.h.onLoginKey && this.h.onLoginKey(this.loginKey.value));
      });
      keyCard.appendChild(keyBtn);
      const links = el('div', 'link-row');
      const mkLink = (label, page) => {
        const b = el('button', 'link-btn', label);
        b.type = 'button';
        b.addEventListener('click', () => this.h.onOpenPage && this.h.onOpenPage(page));
        return b;
      };
      links.appendChild(mkLink('注册账号', 'index.html'));
      links.appendChild(mkLink('充值积分', 'recharge.html'));
      links.appendChild(mkLink('个人中心', 'account.html'));
      keyCard.appendChild(links);
      keyCard.appendChild(el('div', 'mini-note', '使用账号或 API Key 登录时，凭据会发送到当前后端地址验证；账号与积分保存在你的自建后端，密码不会保存到本地脚本存储。'));
      this.paneAccount.appendChild(keyCard);
      this.paneAccount.appendChild(this.buildLogsCard());
    }

    formatLogTime(ts) {
      const d = new Date(Number(ts) || Date.now());
      const p = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    }

    buildLogsCard() {
      const card = el('div', 'card log-card');
      card.appendChild(el('div', 'card-title', '运行日志'));
      const bar = el('div', 'log-bar');
      const filters = el('div', 'log-filters');
      this.logFilterBtns = {};
      [
        ['all', '全部'],
        ['info', '信息'],
        ['warn', '警告'],
        ['error', '错误'],
      ].forEach(([key, label]) => {
        const b = el('button', 'log-filter' + (this.state.logFilter === key ? ' active' : ''), label);
        b.type = 'button';
        b.addEventListener('click', () => {
          this.state.logFilter = key;
          this.renderLogRows();
        });
        this.logFilterBtns[key] = b;
        filters.appendChild(b);
      });
      bar.appendChild(filters);
      this.logCountEl = el('span', 'log-count', '共 0 条');
      bar.appendChild(this.logCountEl);
      const actions = el('div', 'log-actions');
      const exp = el('button', 'log-action', '导出');
      exp.type = 'button';
      exp.title = '导出运行日志为文本文件';
      exp.addEventListener('click', () => this.exportLogs());
      const clr = el('button', 'log-action', '清空');
      clr.type = 'button';
      clr.title = '清空全部运行日志';
      clr.addEventListener('click', () => {
        if (typeof this.h.onClearLogs === 'function') this.h.onClearLogs();
      });
      actions.appendChild(exp);
      actions.appendChild(clr);
      bar.appendChild(actions);
      card.appendChild(bar);
      this.logListEl = el('div', 'log-list');
      card.appendChild(this.logListEl);
      this.renderLogRows();
      return card;
    }

    renderLogRows() {
      if (!this.logListEl) return;
      const all = Array.isArray(this.state.logs) ? this.state.logs : [];
      const filter = this.state.logFilter || 'all';
      const filtered = all.filter((item) => {
        if (!item) return false;
        if (filter === 'all') return true;
        if (filter === 'info') return item.level === 'info' || item.level === 'success';
        return item.level === filter;
      });
      if (this.logFilterBtns) {
        Object.keys(this.logFilterBtns).forEach((k) => {
          this.logFilterBtns[k].classList.toggle('active', k === filter);
        });
      }
      if (this.logCountEl) this.logCountEl.textContent = `共 ${filtered.length} 条`;
      const listEl = this.logListEl;
      listEl.textContent = '';
      if (!filtered.length) {
        listEl.appendChild(el('div', 'log-empty', '暂无运行日志'));
        return;
      }
      const labelMap = { success: '成功', info: '信息', warn: '警告', error: '错误' };
      filtered.forEach((item) => {
        const row = el('div', 'log-row');
        row.appendChild(el('span', 'log-time', this.formatLogTime(item.ts)));
        const state = el('span', `log-state ${item.level || 'info'}`);
        state.appendChild(el('span', 'log-dot'));
        state.appendChild(el('span', null, labelMap[item.level] || '信息'));
        row.appendChild(state);
        row.appendChild(el('span', 'log-msg', item.message || ''));
        listEl.appendChild(row);
      });
      listEl.scrollTop = listEl.scrollHeight;
    }

    exportLogs() {
      const all = Array.isArray(this.state.logs) ? this.state.logs : [];
      if (!all.length) {
        this.showToast('暂无可导出的日志', 'info');
        return;
      }
      const labelMap = { success: '成功', info: '信息', warn: '警告', error: '错误' };
      const text = all
        .map((item) => `[${this.formatLogTime(item.ts)}] [${labelMap[item.level] || '信息'}] ${item.message || ''}`)
        .join('\n');
      try {
        const BlobCtor = global.Blob || Blob;
        const URLCtor = global.URL || URL;
        const blob = new BlobCtor(['\ufeff' + text], { type: 'text/plain;charset=utf-8' });
        const url = URLCtor.createObjectURL(blob);
        const d = new Date();
        const p = (n) => String(n).padStart(2, '0');
        const stamp = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
        const a = doc.createElement('a');
        a.href = url;
        a.download = `智能答题王-运行日志-${stamp}.txt`;
        a.style.display = 'none';
        (doc.body || doc.documentElement).appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => {
          try { URLCtor.revokeObjectURL(url); } catch {}
        }, 1200);
        this.showToast('日志已导出', 'ok');
      } catch (e) {
        this.showToast('日志导出失败', 'err');
      }
    }

    buildToasts() {
      this.toastWrap = el('div', 'toast-wrap');
      this.shadow.appendChild(this.toastWrap);
    }

    runAsync(btn, fn) {
      if (!fn || (btn && btn.disabled)) return Promise.resolve();
      if (btn) btn.disabled = true;
      return Promise.resolve()
        .then(fn)
        .catch((e) => {
          this.showToast((e && e.message) || '操作失败', 'err');
        })
        .finally(() => {
          if (btn) btn.disabled = false;
        });
    }

    open(tab) {
      this.state.open = true;
      this.positionPanel();
      this.panel.classList.add('open');
      this.positionToasts();
      if (tab) this.setTab(tab);
    }

    close() {
      this.state.open = false;
      this.panel.classList.remove('open');
      if (this.panelHead) this.panelHead.classList.remove('dragging');
      this.positionToasts();
    }

    toggle() {
      if (this.state.open) this.close();
      else this.open();
    }

    setTab(tab) {
      this.state.tab = tab;
      ['answer', 'account', 'settings', 'about'].forEach((k) => {
        this.tabButtons[k].classList.toggle('active', k === tab);
        const pane =
          k === 'answer'
            ? this.paneAnswer
            : k === 'account'
              ? this.paneAccount
              : k === 'settings'
                ? this.paneSettings
                : this.paneAbout;
        pane.classList.toggle('active', k === tab);
      });
      if (tab === 'account') this.renderAccount();
      if (tab === 'about') this.loadAbout();
    }

    setPlatform(name, pageTypeLabel) {
      this.state.platformName = name || '当前页面';
      this.state.pageTypeLabel = pageTypeLabel || '';
      if (this.platformLabel) this.platformLabel.textContent = this.state.platformName + (this.state.pageTypeLabel ? ` · ${this.state.pageTypeLabel}` : '');
      if (this.panelHead) {
        const pname = this.state.platformName + (this.state.pageTypeLabel ? ` · ${this.state.pageTypeLabel}` : '');
        this.panelHead.title = pname && pname.trim() ? `智能答题王 · ${pname}` : '智能答题王（按住可拖动）';
      }
    }

    setStatus(text, tone) {
      this.state.statusText = text || '准备就绪';
      this.state.statusTone = tone || 'info';
      this.statusText.textContent = this.state.statusText;
      this.statusDot.className = 'status-dot ' + this.state.statusTone;
    }

    setProgress(done, total, solved) {
      this.state.done = Number(done) || 0;
      this.state.total = Number(total) || 0;
      if (solved != null) this.state.solved = Number(solved) || 0;
      const pct = this.state.total > 0 ? Math.min(100, Math.round((this.state.done / this.state.total) * 100)) : 0;
      this.launcher.style.setProperty('--deg', `${pct * 3.6}deg`);
      this.launcherText.textContent = `${this.state.done}/${this.state.total}`;
      this.sumDone.textContent = String(this.state.done);
      this.sumTotal.textContent = String(this.state.total);
      this.sumSolved.textContent = String(this.state.solved);
    }

    setLogs(logs) {
      this.state.logs = Array.isArray(logs) ? logs.slice(-500) : [];
      this.renderLogRows();
    }

    setPaused(paused) {
      this.state.paused = Boolean(paused);
      if (this.pauseBtn) {
        this.pauseBtn.textContent = this.state.paused ? '继续答题' : '暂停答题';
        this.pauseBtn.classList.toggle('paused-active', this.state.paused);
        this.pauseBtn.title = this.state.paused ? '继续已暂停的答题' : '暂停自动答题';
        this.pauseBtn.setAttribute('aria-pressed', this.state.paused ? 'true' : 'false');
      }
    }

    setSolving(solving) {
      this.state.solving = Boolean(solving);
      this.launcher.classList.toggle('busy', this.state.solving);
      this.solveBtn.disabled = this.state.solving;
      this.scanBtn.disabled = this.state.solving;
      this.solveBtn.textContent = this.state.solving ? '答题中…' : '一键答题';
    }

    setQuestions(questions) {
      const list = Array.isArray(questions) ? questions : [];
      this.state.questions = list.map((q, i) => ({
        index: i,
        typeName: q.typeName || '题目',
        stem: q.question || (q.inputs && q.inputs.length ? '（请在原页面作答区域填写）' : '未能识别题干'),
        status: 'pending',
        statusLabel: STATUS_LABELS.pending,
        answerText: '',
        applied: false,
        error: '',
      }));
      this.state.solved = 0;
      this.renderQuestionList();
      this.setProgress(0, this.state.questions.length, 0);
    }

    markQuestion(index, patch) {
      const item = this.state.questions[index];
      if (!item) return;
      Object.assign(item, patch || {});
      if (patch && patch.status) {
        item.statusLabel = patch.statusLabel || STATUS_LABELS[patch.status] || item.statusLabel || '';
      }
      this.updateCard(index);
      this.recountSolved();
    }

    recountSolved() {
      const solved = this.state.questions.filter((q) => q.answerText && q.status !== 'error').length;
      this.setProgress(this.state.done, this.state.total, solved);
    }

    setAccount(settings) {
      this.state.settings = { ...this.state.settings, ...(settings || {}) };
      this.applyTheme(this.state.settings.theme);
      const lp = this.state.settings.launcherPos;
      if (lp && Number.isFinite(Number(lp.x)) && Number.isFinite(Number(lp.y))) {
        this.placeLauncher(Number(lp.x), Number(lp.y));
      }
      const pp = this.state.settings.panelPos;
      if (pp && Number.isFinite(Number(pp.x)) && Number.isFinite(Number(pp.y))) {
        this._panelPos = { x: Number(pp.x), y: Number(pp.y) };
        this._panelPinned = true;
        if (this.state.open) this.positionPanel();
      }
      if (this.settingCustomBase) this.settingCustomBase.value = this.state.settings.customApiBase || '';
      if (this.settingCustomKey) this.settingCustomKey.value = this.state.settings.customApiKey || '';
      if (this.settingCustomModel) this.settingCustomModel.value = this.state.settings.customApiModel || '';
      if (typeof this.updateCustomStatus === 'function') this.updateCustomStatus();
      if (this.settingAutoApply) this.settingAutoApply.checked = Boolean(this.state.settings.autoApply);
      if (this.settingAutoCollect) this.settingAutoCollect.checked = Boolean(this.state.settings.autoCollect !== false);
      if (this.settingUseYizhi) this.settingUseYizhi.checked = Boolean(this.state.settings.useYizhi !== false);
      if (this.settingAutoAnswer) this.settingAutoAnswer.checked = Boolean(this.state.settings.autoAnswer !== false);
      if (this.settingAutoNext) this.settingAutoNext.checked = Boolean(this.state.settings.autoNext);
      if (this.settingSkipAnswered) this.settingSkipAnswered.checked = Boolean(this.state.settings.skipAnswered);
      if (this.settingRandomAnswer) this.settingRandomAnswer.checked = Boolean(this.state.settings.randomAnswer);
      if (this.settingAiMode) {
        const mode = this.state.settings.aiMode || (this.state.settings.useAI === false ? 'off' : 'auto');
        this.settingAiMode.value = ['off', 'manual', 'auto'].includes(mode) ? mode : 'auto';
      }
      if (this.quickAutoApply) this.quickAutoApply.checked = Boolean(this.state.settings.autoApply);
      this.updateHeaderAccount();
      const sig = `${this.state.settings.apiKey}|${this.state.settings.username}|${this.state.settings.nickname}|${this.state.settings.score}|${this.state.tab === 'account' ? '1' : '0'}`;
      const accountPaneEmpty = !this.paneAccount || this.paneAccount.children.length === 0;
      if (sig !== this._accountSig || accountPaneEmpty) {
        this._accountSig = sig;
        this.renderAccount();
      }
    }

    renderQuestionList() {
      if (!this.qList) return;
      this.qList.textContent = '';
      this.cards = [];
      if (!this.state.questions.length) {
        const empty = el('div', 'empty-state');
        empty.textContent = '点击「一键答题」自动扫描当前页面题目；也可以先点「扫描题目」查看识别结果。';
        this.qList.appendChild(empty);
        return;
      }
      this.state.questions.forEach((item, i) => {
        const card = this.buildCard(item);
        this.cards[i] = card;
        this.qList.appendChild(card);
      });
    }

    buildCard(item) {
      const card = el('div', 'q-card');
      card.addEventListener('click', () => {
        if (typeof this.h.onJump === 'function') this.h.onJump(item.index);
      });
      const top = el('div', 'q-top');
      top.appendChild(el('span', 'q-index', `#${item.index + 1}`));
      top.appendChild(el('span', 'chip type', item.typeName || '题目'));
      const stCls = STATUS_CLASS[item.status] || 'pending';
      top.appendChild(el('span', `chip ${stCls}`, item.statusLabel || STATUS_LABELS[item.status] || '待答'));
      if (item.applied) top.appendChild(el('span', 'chip applied', '已填入'));
      card.appendChild(top);
      card.appendChild(el('div', 'q-stem', item.stem || ''));
      if (item.answerText) {
        const ans = el('div', 'q-answer');
        ans.appendChild(el('span', 'ans-label', '答案：'));
        ans.appendChild(doc.createTextNode(item.answerText));
        card.appendChild(ans);
      }
      if (item.error) {
        card.appendChild(el('div', 'q-note', item.error));
      }
      return card;
    }

    updateCard(index) {
      const item = this.state.questions[index];
      const old = this.cards[index];
      if (!item || !old || !old.parentNode) return;
      const next = this.buildCard(item);
      old.replaceWith(next);
      this.cards[index] = next;
    }

    showToast(text, kind) {
      if (!this.toastWrap) return;
      while (this.toastWrap.children.length >= 4) this.toastWrap.removeChild(this.toastWrap.firstChild);
      const t = el('div', 'toast' + (kind ? ' ' + kind : ''), String(text || ''));
      this.toastWrap.appendChild(t);
      this.positionToasts();
      setTimeout(() => {
        try {
          t.remove();
        } catch {}
      }, 3600);
    }

    destroy() {
      if (this._onKey) doc.removeEventListener('keydown', this._onKey, true);
      if (this._onResize) global.removeEventListener('resize', this._onResize);
      if (this.host && this.host.parentNode) this.host.parentNode.removeChild(this.host);
    }
  }

  App.ui = App.ui || {};
  App.ui.PanelUI = PanelUI;
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* ===== src/main.js ===== */
(function (global) {
  const App = (global.DTApp = global.DTApp || {});
  const doc = global.document;

  function sourceStatus(result, q) {
    if (result && result.skipped) return { status: 'skipped', statusLabel: '已跳过' };
    if (result && Array.isArray(result.answer) && result.answer.length) {
      if (result.source === '本地缓存') return { status: 'cache', statusLabel: '本地缓存' };
      if (result.source === '题库') return { status: 'bank', statusLabel: '题库' };
      if (result.source === '一之题库') return { status: 'yizhi', statusLabel: '一之题库' };
      if (result.source === 'AI') return { status: 'ai', statusLabel: 'AI' };
      if (result.source === '随机') return { status: 'random', statusLabel: '随机作答' };
      return { status: 'bank', statusLabel: result.source || '已找到' };
    }
    const msg = `${(result && result.error) || ''}`;
    if (result && result.code === 'NO_ANSWER') return { status: 'none', statusLabel: '未找到' };
    if (/未命中|未找到|AI 已跳过|暂不支持/.test(msg)) return { status: 'none', statusLabel: '未找到' };
    if (/登录|积分|API Key|401|402/.test(msg) || (result && (result.code === 401 || result.code === 402))) {
      return { status: 'error', statusLabel: '失败' };
    }
    return { status: 'error', statusLabel: '失败' };
  }

  function boot() {
    if (!doc || !doc.body) return;
    if (global.__DT_INDEPENDENT_LOADED__) return;
    global.__DT_INDEPENDENT_LOADED__ = true;

    const store = App.storage.createStorage();
    const api = App.api.createApi(store);
    const solver = App.engine.createEngine({ storage: store, api });
    const getHref = () => String((global.location && global.location.href) || '');

    let adapter = App.adapterFactory.chooseAdapter(getHref());
    let questions = [];
    let running = false;
    let lastAutoSignature = '';
    let currentPageSignature = '';
    let lastRunInfo = null;
    let lastHref = getHref();
    let lastAutoStartAt = 0;
    let lastNextClickSignature = '';
    let autoTimer = null;
    let domDirty = true;
    let pollTicks = 0;
    let observer = null;
    let pollTimer = null;
    let paused = false;
    let pausedSession = null;
    let activeController = null;
    let restartPending = false;
    let lastLoggedPlatformKey = '';
    let noLoginAutoWarned = false;

    const LOG_KEY = 'dt_ind_logs_v1';
    const LOG_LIMIT = 200;
    let logSeq = 0;
    let logs = (() => {
      try {
        const raw = JSON.parse((global.localStorage && global.localStorage.getItem(LOG_KEY)) || '[]');
        if (Array.isArray(raw)) {
          raw.forEach((x) => {
            if (x && x.id && Number(x.id) >= logSeq) logSeq = Number(x.id) + 1;
          });
          return raw.filter((x) => x && x.ts && x.message).slice(-LOG_LIMIT);
        }
      } catch {}
      return [];
    })();

    function persistLogs() {
      try {
        if (global.localStorage) global.localStorage.setItem(LOG_KEY, JSON.stringify(logs.slice(-LOG_LIMIT)));
      } catch {}
    }

    function addLog(level, message) {
      const lv = ['success', 'info', 'warn', 'error'].includes(level) ? level : 'info';
      const msg = String(message == null ? '' : message).trim();
      if (!msg) return;
      logs.push({ id: Date.now() * 1000 + (logSeq++ % 1000), ts: Date.now(), level: lv, message: msg });
      if (logs.length > LOG_LIMIT) logs = logs.slice(-LOG_LIMIT);
      persistLogs();
      if (ui && typeof ui.setLogs === 'function') ui.setLogs(logs);
    }

    const ui = new App.ui.PanelUI({
      onSolve() {
        if (paused) {
          ui.showToast('答题已暂停，请点击「继续答题」恢复', 'info');
          return;
        }
        startSolve({ manual: true });
      },
      onScan() {
        scanPage(true);
      },
      onTogglePause() {
        togglePause();
      },
      onRestart() {
        restartSolve();
      },
      onClearLogs() {
        logs = [];
        persistLogs();
        ui.setLogs(logs);
        ui.showToast('运行日志已清空', 'ok');
      },
      onJump(index) {
        const q = questions[index];
        if (q && adapter && typeof adapter.scrollToQuestion === 'function') adapter.scrollToQuestion(q);
      },
      async onRefresh() {
        await refreshUser(true);
      },
      async onLoginPassword(username, password) {
        const u = String(username || '').trim();
        const p = String(password || '');
        if (!u || !p) {
          ui.showToast('请输入用户名和密码', 'err');
          return;
        }
        ui.setStatus('正在登录…', 'info');
        try {
          await api.loginWithPassword(u, p);
          ui.setAccount(store.getSettings());
          ui.setStatus('登录成功，可以开始答题了', 'ok');
          ui.showToast('登录成功', 'ok');
          addLog('success', `账号登录成功：${u}`);
        } catch (e) {
          ui.setStatus(e && e.message ? e.message : '登录失败', 'err');
          ui.showToast((e && e.message) || '登录失败', 'err');
          addLog('error', `登录失败：${(e && e.message) || '未知错误'}`);
        }
      },
      async onLoginKey(apiKey) {
        const k = String(apiKey || '').trim();
        if (!k) {
          ui.showToast('请输入 API Key', 'err');
          return;
        }
        ui.setStatus('正在验证 API Key…', 'info');
        try {
          await api.loginWithKey(k);
          ui.setAccount(store.getSettings());
          ui.setStatus('登录成功，可以开始答题了', 'ok');
          ui.showToast('登录成功', 'ok');
          addLog('success', '使用 API Key 登录成功');
        } catch (e) {
          ui.setStatus(e && e.message ? e.message : '登录失败', 'err');
          ui.showToast((e && e.message) || '登录失败', 'err');
          addLog('error', `API Key 登录失败：${(e && e.message) || '未知错误'}`);
        }
      },
      async onLogout() {
        await api.logout();
        ui.setAccount(store.getSettings());
        ui.setStatus('已退出登录', 'info');
        ui.showToast('已退出登录', 'ok');
        addLog('info', '已退出登录');
      },
      onSaveSettings(patch, opts) {
        const clean = { ...patch };
        if (patch && patch.apiBase != null) {
          const base = String(patch.apiBase || '').trim();
          if (!/^https?:\/\//i.test(base)) {
            ui.showToast('后端地址需要以 http:// 或 https:// 开头', 'err');
            return;
          }
          clean.apiBase = base.replace(/\/+$/, '');
        }
        const saved = store.updateSettings(clean);
        ui.setAccount(saved);
        addLog('info', '设置已更新');
        if (!(opts && opts.quiet)) {
          ui.showToast(opts && opts.silent ? '设置已生效' : '设置已保存', 'ok');
        }
      },
      async onDetectModels(base, key) {
        return api.fetchCustomModels(base, key);
      },
      onQuickSetting(key, value) {
        const saved = store.updateSettings({ [key]: value });
        ui.state.settings = { ...ui.state.settings, ...saved };
        if (key === 'theme') return;
        if (key === 'autoAnswer') {
          if (value) {
            lastAutoSignature = '';
            lastNextClickSignature = '';
            domDirty = true;
            ui.setStatus('已开启自动答题，正在识别当前页面…', 'info');
            scheduleAutoTick(180);
          } else {
            if (autoTimer) {
              clearTimeout(autoTimer);
              autoTimer = null;
            }
            ui.setStatus('已关闭自动答题，可点击「一键答题」手动开始', 'info');
          }
          return;
        }
        if (key === 'autoNext' && value) {
          if (lastRunInfo && lastRunInfo.signature === currentPageSignature) {
            maybeAutoNext(lastRunInfo);
          }
          return;
        }
        if (key === 'aiMode') {
          const label = value === 'off' ? 'AI 补答已关闭' : value === 'manual' ? 'AI 已切换为仅手动' : 'AI 已切换为自动补答';
          ui.showToast(label, 'ok');
        }
      },
      onSaveUiState(patch) {
        const saved = store.updateSettings(patch || {});
        ui.state.settings = { ...ui.state.settings, ...saved };
      },
      onClearCache() {
        store.clearCache();
        ui.showToast('本地缓存已清空', 'ok');
        addLog('info', '本地缓存已清空');
      },
      onOpenPage(page) {
        api.openSitePage(page);
      },
      async onCheckUpdate() {
        addLog('info', '开始检测更新');
        try {
          const info = await api.checkUpdate();
          if (info && info.hasUpdate) addLog('info', `发现新版本：v${info.latest}`);
          else addLog('info', `已是最新版本：v${(info && (info.current || info.latest)) || App.meta.version}`);
          return info;
        } catch (e) {
          addLog('error', `检测更新失败：${(e && e.message) || '网络异常'}`);
          throw e;
        }
      },
      onUpdate(info) {
        if (!info) return;
        api.openUpdate(info.download, info.latest);
      },
      async onLoadNotice() {
        return api.getNotice();
      },
    });

    function signatureOf(list, href) {
      const parts = (list || []).map((q) => {
        const opts = (q.options || [])
          .map((o) => (typeof o === 'string' ? o : (o && o.text) || ''))
          .join('|');
        return `${q.type || '0'}:${String(q.question || '').trim()}:${opts}`;
      });
      return App.md5(`${href || ''}#${parts.join('##')}`);
    }

    function updatePlatformLabel() {
      if (!adapter) return;
      const pt = typeof adapter.detectPageType === 'function' ? adapter.detectPageType() : { code: 'page', label: '页面' };
      const extra = questions.length ? `${pt.label} · 共 ${questions.length} 题` : pt.label;
      ui.setPlatform(adapter.name, extra);
      const key = `${adapter.name || '当前页面'}|${pt.label || ''}`;
      if (key !== lastLoggedPlatformKey) {
        lastLoggedPlatformKey = key;
        addLog('success', `匹配到规则：${adapter.name || '当前页面'}（${pt.label || '页面'}）`);
      }
    }

    function inspectPage() {
      adapter = App.adapterFactory.chooseAdapter(getHref());
      let found = [];
      try {
        found = adapter.parseAll();
      } catch {
        found = [];
      }
      return Array.isArray(found) ? found : [];
    }

    function isPageAnswered(q) {
      try {
        return typeof adapter.isAnswered === 'function' ? Boolean(adapter.isAnswered(q)) : false;
      } catch {
        return false;
      }
    }

    function scanPage(showFeedback) {
      const found = inspectPage();
      const href = getHref();
      questions = found;
      currentPageSignature = signatureOf(found, href);
      ui.setQuestions(questions);
      updatePlatformLabel();
      if (!questions.length) {
        ui.setStatus('当前页面未识别到题目，请进入作业 / 考试 / 章节测验页面后重试', 'warn');
        if (showFeedback) ui.showToast('当前页面未识别到题目', 'err');
        return [];
      }
      ui.setStatus(`已识别 ${questions.length} 道题，点击「一键答题」开始`, 'info');
      if (showFeedback) ui.showToast(`已识别 ${questions.length} 道题`, 'ok');
      return questions;
    }

    async function refreshUser(showFeedback) {
      const settings = store.getSettings();
      if (!settings.apiKey) {
        if (showFeedback) ui.showToast('请先在「账号」页登录', 'err');
        return;
      }
      try {
        const updated = await api.fetchMe();
        ui.setAccount(updated || store.getSettings());
        if (showFeedback) ui.showToast('余额已更新', 'ok');
      } catch (e) {
        if (showFeedback) ui.showToast((e && e.message) || '刷新失败', 'err');
        if (e && Number(e.code) === 401) {
          ui.setAccount(store.getSettings());
          if (showFeedback) ui.setStatus('登录已失效，请重新登录', 'err');
        }
      }
    }

    function maybeAutoNext(runInfo) {
      const s = store.getSettings();
      if (!s.autoNext || !runInfo || !Array.isArray(runInfo.results) || !runInfo.results.length) return false;
      if (!adapter || typeof adapter.clickNext !== 'function') return false;
      if (runInfo.signature !== currentPageSignature) return false;
      if (lastNextClickSignature === runInfo.signature) return false;
      const blocked = runInfo.results.some(
        (r) => r && (r.code === 401 || r.code === 402 || /登录|API Key|积分不足/i.test(r.error || ''))
      );
      if (blocked) return false;
      const allDone = runInfo.results.every(
        (r) => r && (r.skipped || (Array.isArray(r.answer) && r.answer.length > 0 && r.applied))
      );
      if (!allDone) return false;
      let btn = null;
      try {
        btn = typeof adapter.findNextButton === 'function' ? adapter.findNextButton() : null;
      } catch {
        btn = null;
      }
      if (!btn) return false;
      lastNextClickSignature = runInfo.signature;
      lastAutoSignature = runInfo.signature;
      try {
        adapter.clickNext();
      } catch {
        return false;
      }
      domDirty = true;
      ui.setStatus('已完成当前页，已自动跳转下一题', 'info');
      scheduleAutoTick(1000);
      return true;
    }

    function logQuestionResult(index, q, result) {
      const st = sourceStatus(result, q);
      const prefix = `第 ${index + 1} 题`;
      if (result && result.skipped) {
        addLog('info', `${prefix}：页面已有答案，已跳过`);
        return;
      }
      const hasAnswer = Boolean(result && Array.isArray(result.answer) && result.answer.length);
      if (hasAnswer) {
        addLog('success', `${prefix}：${st.statusLabel}${result.applied ? '，已填入' : '，已找到答案'}`);
        return;
      }
      const err = String((result && result.error) || '');
      if ((result && (result.code === 401 || result.code === 402)) || /登录|积分不足|API Key/i.test(err)) {
        addLog('error', `${prefix}：${err || '答题失败'}`);
      } else {
        addLog('warn', `${prefix}：未找到答案${err ? `（${err}）` : ''}`);
      }
    }

    function summarizeRun(session) {
      const total = session.list.length;
      const done = session.nextIndex;
      const foundCount = Math.max(0, session.stats.answered - session.stats.randomCount);
      const bits = [`已处理 ${done}/${total} 题`];
      if (foundCount) bits.push(`找到答案 ${foundCount} 题`);
      if (session.stats.randomCount) bits.push(`随机作答 ${session.stats.randomCount} 题`);
      if (session.stats.skippedCount) bits.push(`跳过已作答 ${session.stats.skippedCount} 题`);
      if (session.stats.syncAdded) bits.push(`收录 ${session.stats.syncAdded} 题`);
      if (session.stats.aiDisabledReason) bits.push(session.stats.aiDisabledReason);
      return { summary: bits.join('，'), foundCount };
    }

    function applyRunResult(session, index, result) {
      const q = session.list[index];
      const hasAnswer = Array.isArray(result.answer) && result.answer.length > 0;
      const st = sourceStatus(result, q);
      const answerText = hasAnswer ? App.answer.displayAnswer(q, result.answer) : '';
      const note = result.skipped
        ? '页面已有答案，已跳过'
        : result.applyError || (hasAnswer ? '' : result.error || '');
      ui.markQuestion(index, {
        status: st.status,
        statusLabel: st.statusLabel,
        answerText,
        applied: Boolean(result.applied),
        error: note,
      });
      logQuestionResult(index, q, result);
    }

    async function executeRun(session, startIndex) {
      if (!session || running) return;
      const list = session.list || [];
      const total = list.length;
      const start = Math.max(0, Number(startIndex) || 0);
      if (start >= total) return;
      running = true;
      const controller = new AbortController();
      activeController = controller;
      session.nextIndex = start;
      ui.setSolving(true);
      ui.setStatus(
        session.manual ? '正在解析并作答，请保持页面在前台…' : '自动答题中：正在查找并填写当前页面答案…',
        'info'
      );
      if (list[start]) ui.markQuestion(start, { status: 'solving', statusLabel: '解析中' });

      try {
        const remaining = list.slice(start);
        const res = await solver.solveBatch(remaining, {
          manual: session.manual,
          signal: controller.signal,
          autoApply: () => store.getSettings().autoApply !== false,
          autoCollect: () => store.getSettings().autoCollect !== false,
          pageType: session.pageType,
          shouldSkip: (q) => {
            if (session.force) return false;
            const s = store.getSettings();
            return Boolean(s.skipAnswered) && isPageAnswered(q);
          },
          apply(q, ans) {
            return adapter.applyAnswer(q, ans);
          },
          onQuestion(localIndex, result) {
            const i = start + localIndex;
            session.results[i] = result;
            applyRunResult(session, i, result);
          },
          onProgress(done) {
            const overall = start + done;
            session.nextIndex = overall;
            ui.setProgress(overall, total, ui.state.solved);
            if (overall < total) {
              const nextQ = list[overall];
              const live = store.getSettings();
              if (!session.force && nextQ && live.skipAnswered && isPageAnswered(nextQ)) {
                ui.markQuestion(overall, { status: 'skipped', statusLabel: '已跳过', error: '页面已有答案，已跳过' });
              } else {
                ui.markQuestion(overall, { status: 'solving', statusLabel: '解析中' });
              }
            }
          },
        });

        const aborted = controller.signal.aborted;
        session.nextIndex = Math.min(total, start + (Number(res.processed) || 0));
        session.stats.answered += Number(res.answered) || 0;
        session.stats.randomCount += Number(res.randomCount) || 0;
        session.stats.skippedCount += Number(res.skippedCount) || 0;
        session.stats.syncAdded += Number(res.syncAdded) || 0;
        if (res.syncError) session.stats.syncError = res.syncError;
        if (res.aiDisabledReason) session.stats.aiDisabledReason = res.aiDisabledReason;

        if (session.nextIndex >= total) {
          lastRunInfo = {
            signature: session.signature,
            results: session.results,
            finishedAt: Date.now(),
            auto: !session.manual,
          };
          pausedSession = paused ? session : null;
          if (!restartPending) {
            const { summary, foundCount } = summarizeRun(session);
            const hasLoginError = (session.results || []).some((r) => r && /登录|API Key 无效|未登录/i.test(r.error || ''));
            if (hasLoginError) {
              ui.setStatus('部分题目未完成：登录已失效或未登录，请到「账号」页处理', 'err');
              ui.showToast('登录已失效或未登录，请重新登录', 'err');
              addLog('error', '答题中断：登录已失效或未登录');
            } else if (foundCount > 0) {
              ui.setStatus(session.stats.syncError ? `${summary}；题库收录失败：${session.stats.syncError}` : summary, 'ok');
              ui.showToast(`完成：找到 ${foundCount} 题答案`, 'ok');
              addLog('success', `答题完成：${summary}`);
            } else if (session.stats.randomCount > 0) {
              ui.setStatus(summary, 'ok');
              ui.showToast(`完成：随机作答 ${session.stats.randomCount} 题`, 'ok');
              addLog('success', `答题完成：${summary}`);
            } else if (session.stats.skippedCount > 0) {
              ui.setStatus(summary, 'info');
              ui.showToast(`已跳过页面上的 ${session.stats.skippedCount} 道已作答题目`, 'ok');
              addLog('info', `答题完成：${summary}`);
            } else {
              const onlyLogin = (session.results || []).some((r) => /请先登录/.test(r.error || ''));
              ui.setStatus(summary || '没有找到可用答案', 'warn');
              if (!onlyLogin) ui.showToast('没有找到可用答案', 'err');
              addLog('warn', `答题结束：${summary || '没有找到可用答案'}`);
            }
            if (session.stats.syncError) {
              ui.showToast(`题库收录失败：${session.stats.syncError}`, 'err');
              addLog('error', `题库收录失败：${session.stats.syncError}`);
            }
            if (!paused) maybeAutoNext(lastRunInfo);
          }
        } else if (aborted && paused && !restartPending) {
          pausedSession = session;
          ui.setProgress(session.nextIndex, total, ui.state.solved);
          ui.setStatus(`已暂停：已处理 ${session.nextIndex}/${total} 题，点击「继续答题」恢复`, 'warn');
          addLog('warn', `答题已暂停：已处理 ${session.nextIndex}/${total} 题`);
        }
      } catch (e) {
        if (!restartPending) {
          ui.setStatus(`答题过程出错：${(e && e.message) || '未知错误'}`, 'err');
          ui.showToast((e && e.message) || '答题失败', 'err');
          addLog('error', `答题出错：${(e && e.message) || '未知错误'}`);
        }
      } finally {
        if (activeController === controller) activeController = null;
        running = false;
        ui.setSolving(false);
        const s = store.getSettings();
        if (s.apiKey) refreshUser(false);
        if (restartPending) {
          restartPending = false;
          paused = false;
          pausedSession = null;
          ui.setPaused(false);
          setTimeout(() => startSolve({ manual: true, force: true }), 0);
        } else if (!paused && pausedSession === session && controller.signal.aborted && session.nextIndex < total) {
          // 在“正在暂停”的当前题尚未结束时又点了继续，这里自动接着跑
          setTimeout(() => executeRun(session, session.nextIndex), 0);
        }
      }
    }

    async function startSolve(options) {
      const opts = options || {};
      if (running) return;
      if (!store.getSettings().apiKey) {
        if (opts.manual !== false) {
          ui.open('account');
          ui.showToast('请先登录账号后再答题', 'err');
          ui.setStatus('未登录，无法答题，请先在「账号」页登录', 'err');
          addLog('warn', '未登录，已阻止答题');
        }
        return;
      }
      noLoginAutoWarned = false;
      if (paused && !opts.force) {
        if (opts.manual !== false) ui.showToast('答题已暂停，请点击「继续答题」恢复', 'info');
        return;
      }
      const manual = opts.manual !== false;
      const force = Boolean(opts.force);
      let list = opts.list || null;
      if (!list) {
        list = scanPage(false);
        if (!list.length) {
          ui.open('answer');
          ui.showToast('当前页面未识别到题目', 'err');
          return;
        }
      }
      const href = getHref();
      const signature = opts.signature || signatureOf(list, href);
      currentPageSignature = signature;
      if (manual) lastAutoSignature = signature;
      const session = {
        list,
        manual,
        force,
        signature,
        pageType: (list[0] && list[0].pageType) || 'page',
        results: new Array(list.length),
        nextIndex: 0,
        stats: { answered: 0, randomCount: 0, skippedCount: 0, syncAdded: 0, syncError: '', aiDisabledReason: '' },
      };
      pausedSession = session;
      addLog('info', manual ? `开始${force ? '重新' : ''}答题，共 ${list.length} 道题` : `自动答题：识别到 ${list.length} 道题，开始查找答案`);
      await executeRun(session, 0);
    }

    function togglePause() {
      if (running && pausedSession) {
        // 运行中已有会话，暂停/继续都作用在当前会话
      }
      if (!paused) {
        paused = true;
        if (autoTimer) {
          clearTimeout(autoTimer);
          autoTimer = null;
        }
        ui.setPaused(true);
        if (activeController) {
          addLog('warn', '已请求暂停答题，当前题目完成后停止');
          ui.setStatus('正在暂停答题…当前题目完成后停止', 'warn');
          activeController.abort();
        } else {
          addLog('warn', '已暂停答题');
          ui.setStatus('已暂停答题，点击「继续答题」恢复', 'warn');
        }
        return;
      }
      paused = false;
      ui.setPaused(false);
      addLog('info', '继续答题');
      if (pausedSession && pausedSession.nextIndex < pausedSession.list.length) {
        ui.setStatus('已继续答题，正在恢复未完成的题目…', 'info');
        if (!running) setTimeout(() => executeRun(pausedSession, pausedSession.nextIndex), 0);
        return;
      }
      pausedSession = null;
      const s = store.getSettings();
      if (s.autoAnswer) {
        domDirty = true;
        ui.setStatus('已继续自动答题，正在识别当前页面…', 'info');
        scheduleAutoTick(200);
      } else {
        ui.setStatus('已继续，点击「一键答题」开始', 'info');
      }
    }

    function restartSolve() {
      paused = false;
      ui.setPaused(false);
      pausedSession = null;
      lastRunInfo = null;
      lastNextClickSignature = '';
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
      if (activeController) {
        restartPending = true;
        addLog('info', '重新答题：正在停止当前任务并重置进度');
        ui.setStatus('正在重新开始答题…', 'info');
        activeController.abort();
        return;
      }
      restartPending = false;
      addLog('info', '重新答题：重置当前页面并重新扫描');
      startSolve({ manual: true, force: true });
    }

    function scheduleAutoTick(delay) {
      if (autoTimer) clearTimeout(autoTimer);
      autoTimer = setTimeout(() => {
        autoTimer = null;
        autoTick(false);
      }, Math.max(0, delay == null ? 500 : delay));
    }

    function autoTick(force) {
      const s = store.getSettings();
      const href = getHref();
      if (href !== lastHref) {
        lastHref = href;
        adapter = App.adapterFactory.chooseAdapter(href);
        questions = [];
        currentPageSignature = '';
        lastAutoSignature = '';
        lastNextClickSignature = '';
        lastRunInfo = null;
        pausedSession = null;
        ui.setQuestions([]);
        updatePlatformLabel();
        domDirty = true;
        if (paused) ui.setStatus('页面已切换，答题已暂停，点击「继续答题」继续', 'warn');
        else if (s.autoAnswer) ui.setStatus('页面已切换，正在自动识别题目…', 'info');
      }
      if (paused) return;
      if (!s.autoAnswer || running) return;
      if (!s.apiKey) {
        if (!noLoginAutoWarned) {
          noLoginAutoWarned = true;
          addLog('warn', '未登录，自动答题未启动，请先在「账号」页登录');
          ui.setStatus('未登录，登录后才能答题', 'warn');
        }
        domDirty = false;
        return;
      }
      noLoginAutoWarned = false;
      if (!force && !domDirty) return;
      domDirty = false;
      const list = inspectPage();
      const sig = signatureOf(list, href);
      if (!list.length) return;
      if (sig === lastAutoSignature) return;
      if (Date.now() - lastAutoStartAt < 400) {
        domDirty = true;
        scheduleAutoTick(500);
        return;
      }
      lastAutoStartAt = Date.now();
      lastAutoSignature = sig;
      questions = list;
      currentPageSignature = sig;
      ui.setQuestions(list);
      updatePlatformLabel();
      startSolve({ manual: false, list, signature: sig });
    }

    function startWatchers() {
      if (doc && doc.body && typeof MutationObserver === 'function') {
        try {
          observer = new MutationObserver((muts) => {
            let relevant = false;
            for (const m of muts || []) {
              if (m && m.target && m.target.id === 'dt-independent-root') continue;
              relevant = true;
              break;
            }
            if (!relevant) return;
            domDirty = true;
            scheduleAutoTick(650);
          });
          observer.observe(doc.body, { childList: true, subtree: true });
        } catch {}
      }
      pollTimer = setInterval(() => {
        const s = store.getSettings();
        const href = getHref();
        if (paused) {
          if (href !== lastHref) autoTick(true);
          return;
        }
        if (!s.autoAnswer || running) {
          if (href !== lastHref) domDirty = true;
          return;
        }
        if (href !== lastHref) {
          domDirty = true;
          autoTick(true);
          return;
        }
        pollTicks++;
        if (domDirty || questions.length || pollTicks >= 4) {
          pollTicks = 0;
          domDirty = true;
          autoTick(true);
        }
      }, 1500);
    }

    // 初始化界面
    addLog('success', '初始化日志成功');
    ui.setAccount(store.getSettings());
    updatePlatformLabel();
    const initSettings = store.getSettings();
    if (initSettings.autoAnswer) {
      ui.setStatus('自动答题已开启，正在识别当前页题目…', 'info');
      scheduleAutoTick(900);
    } else {
      ui.setStatus('准备就绪：点击「一键答题」解析当前页', 'info');
    }
    startWatchers();

    function onLocationChange() {
      if (running) return;
      adapter = App.adapterFactory.chooseAdapter(getHref());
      questions = [];
      currentPageSignature = '';
      lastAutoSignature = '';
      lastNextClickSignature = '';
      lastRunInfo = null;
      if (paused) pausedSession = null;
      ui.setQuestions([]);
      updatePlatformLabel();
      const s = store.getSettings();
      domDirty = true;
      if (paused) {
        ui.setStatus('页面已切换，答题已暂停，点击「继续答题」继续', 'warn');
      } else if (s.autoAnswer) {
        ui.setStatus('页面已切换，正在自动识别题目…', 'info');
        scheduleAutoTick(500);
      } else {
        ui.setStatus('页面已切换，点击「一键答题」解析当前页', 'info');
      }
    }
    global.addEventListener('popstate', onLocationChange);
    global.addEventListener('hashchange', onLocationChange);

    if (typeof GM_registerMenuCommand === 'function') {
      try {
        GM_registerMenuCommand('打开 / 收起答题面板', () => ui.toggle());
        GM_registerMenuCommand('扫描当前页题目', () => scanPage(true));
        GM_registerMenuCommand('一键答题', () => startSolve({ manual: true }));
        GM_registerMenuCommand('暂停 / 继续答题', () => togglePause());
        GM_registerMenuCommand('重新答题', () => restartSolve());
      } catch {}
    }

    App.runtime = {
      store,
      api,
      solver,
      ui,
      getAdapter: () => adapter,
      getQuestions: () => questions,
      scanPage,
      startSolve,
      togglePause,
      restartSolve,
      getLogs: () => logs.slice(),
      refreshUser,
      autoTick,
      maybeAutoNext,
      stopWatchers() {
        if (observer) {
          try {
            observer.disconnect();
          } catch {}
          observer = null;
        }
        if (pollTimer) {
          clearInterval(pollTimer);
          pollTimer = null;
        }
        if (autoTimer) {
          clearTimeout(autoTimer);
          autoTimer = null;
        }
      },
    };

    if (store.getSettings().apiKey) refreshUser(false);
  }

  if (doc && doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);

})();
