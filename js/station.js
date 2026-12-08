/* ============================================================
   电台二级子页 共享渲染脚本
   用于 aod/<电台>/index.html：渲染该电台的节目列表
   （三级：节目分组；四级：单节目播放 / 下载）
   ============================================================ */
(function (global) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 渲染单个电台页（hero + 节目分组列表） */
  function renderStation(st) {
    set("heroEyebrow", esc(st.eyebrow));
    set("heroTitle", esc(st.title));
    set("heroLead", esc(st.lead));
    document.getElementById("heroWave").innerHTML = global.Site.wave();

    // 电台信息条
    var info = "";
    if (st.name) info += "<span class='chip'>" + esc(st.name) + "</span>";
    if (st.en) info += "<span class='chip'>" + esc(st.en) + "</span>";
    if (st.freq) info += "<span class='chip'>" + esc(st.freq) + "</span>";
    document.getElementById("stationInfo").innerHTML = info;

    // 节目分组
    var groups = st.groups || [];
    var total = groups.reduce(function (n, g) { return n + (g.programs || []).length; }, 0);
    set("groupsTitle", "节目（" + total + "）");
    document.getElementById("groups").innerHTML = groups.map(function (g) {
      var rows = (g.programs || []).map(function (p) {
        return programRow(p);
      }).join("");
      var head = g.label
        ? '<div class="group-head"><h3>' + esc(g.label) + '</h3><span class="count">' + (g.programs || []).length + " 期</span></div>"
        : "";
      return '<div class="group">' + head + rows + "</div>";
    }).join("");

    set("note", esc(st.note || ""));
  }

  function programRow(p) {
    var audio = (p.audio && String(p.audio).trim()) || "";
    var hasAudio = /\.(mp3|m4a|aac|wav|flac|ogg|mp4|webm)$/i.test(audio);
    var play, dl;
    if (hasAudio) {
      play = '<audio controls preload="none" style="height:32px;max-width:230px"><source src="' + esc(audio) + '"></audio>';
      dl = '<a class="btn ghost" href="' + esc(audio) + '" download>下载</a>';
    } else {
      play = '<span class="pending">待补充音频</span>';
      dl = "";
    }
    var time = p.time ? '<span class="t">' + esc(p.time) + "</span>" : "";
    var meta = [];
    if (p.cycle) meta.push(esc(p.cycle));
    if (p.dur) meta.push(esc(p.dur));
    return '<div class="prog">' +
      '<div class="prog-main"><div class="prog-name">' + esc(p.title) + time + "</div>" +
      '<div class="prog-meta">' + meta.join(" · ") + "</div>" +
      (p.desc ? '<div class="prog-desc">' + esc(p.desc) + "</div>" : "") + "</div>" +
      '<div class="prog-ops">' + play + dl + "</div>" +
      "</div>";
  }

  function set(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  global.renderStation = renderStation;
})(window);
