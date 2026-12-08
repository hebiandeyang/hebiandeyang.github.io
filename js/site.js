/* ============================================================
   河边的羊 · 个人网站 共享脚本
   - 配置加载：优先 fetch data/*.json（GitHub Pages / HTTP 生效），
     失败时回退到页面内联的默认数据（本地 file:// 也能打开）。
   - 渲染：顶部导航 + 页脚 + 声波装饰。
   ============================================================ */
(function (global) {
  "use strict";

  /* 统一的配置加载：GitHub Pages(https/http) 请求 data/*.json；
     本地 file:// 无法 fetch（CORS 拦截），直接使用内联兜底数据 */
  async function fetchJSON(url, fallback) {
    if (location.protocol === "file:") return fallback;
    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status);
      const text = await res.text();
      return JSON.parse(text);
    } catch (e) {
      return fallback;
    }
  }

  /* 声波装饰 HTML */
  function wave() {
    let bars = "";
    for (let i = 0; i < 26; i++) {
      const d = (0.55 + Math.abs(Math.sin(i * 1.7)) * 0.45).toFixed(2);
      bars += '<i style="animation-delay:' + (i * 0.04).toFixed(2) + 's;height:' + d * 100 + '%"></i>';
    }
    return '<div class="wave" aria-hidden="true">' + bars + "</div>";
  }

  /* 站点标识 mark（内联 SVG，兼容 file://） */
  function markSVG() {
    return (
      '<svg class="mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
      '<circle cx="16" cy="16" r="14" fill="#e09a2d"/>' +
      '<path d="M10 12h12M10 16h9M10 20h6" stroke="#182330" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M21 18c1.4-.6 2.3-1.8 2.3-3.2 0-1.7-1.2-3-3-3" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".9"/>' +
      "</svg>"
    );
  }

  /* 渲染顶部导航 + 页脚 */
  function renderShell(site, currentPage) {
    const navHost = document.getElementById("nav");
    const footHost = document.getElementById("footer");
    if (navHost) {
      const links = (site.nav || []).map(function (n) {
        const cls = n.key === currentPage ? " active" : "";
        return '<a href="' + n.href + '" class="' + cls.trim() + '">' + n.label + "</a>";
      }).join("");
      navHost.innerHTML =
        '<div class="nav">' +
        '<a class="brand" href="index.html">' + markSVG() + "<span>" + esc(site.brand || "河边的羊") + "</span></a>" +
        '<nav class="nav-links" aria-label="主导航">' + links + "</nav>" +
        '<button class="nav-toggle" aria-label="打开菜单" aria-expanded="false">' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
        "</div>" +
        '<nav class="nav-mobile" id="navMobile">' + links + "</nav>";
      const tog = navHost.querySelector(".nav-toggle");
      const mob = navHost.querySelector("#navMobile");
      tog.addEventListener("click", function () {
        const open = mob.classList.toggle("open");
        tog.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    if (footHost) {
      const cols = (site.footerCols || []).map(function (c) {
        const items = (c.links || []).map(function (l) {
          return "<li><a href=\"" + l.href + "\">" + esc(l.label) + "</a></li>";
        }).join("");
        return '<div><h4>' + esc(c.title) + "</h4><ul>" + items + "</ul></div>";
      }).join("");
      footHost.innerHTML =
        '<div class="cols">' + cols + "</div>" +
        '<div class="copy">' + esc(site.copyright || "") + "</div>";
    }
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  global.Site = { fetchJSON: fetchJSON, renderShell: renderShell, wave: wave, esc: esc };
})(window);
