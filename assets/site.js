// Progressive enhancement only: the page is complete without this file.
// 1. Fills the status board from the latest check committed to EyalSec/status.
// 2. Lists public EyalSec repositories this page does not describe yet.
(function () {
  "use strict";

  function getJSON(url, ms) {
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ms || 6000) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : {}).then(function (r) {
      if (timer) clearTimeout(timer);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  // ---- status ----
  getJSON("https://raw.githubusercontent.com/EyalSec/status/HEAD/history/summary.json")
    .then(function (rows) {
      if (!Array.isArray(rows)) return;
      var seen = 0;
      rows.forEach(function (svc) {
        var row = document.querySelector('.status-row[data-slug="' + String(svc.slug).replace(/[^a-z0-9-]/g, "") + '"]');
        if (!row) return;
        var up = svc.status === "up";
        var state = svc.status === "up" ? "Up" : svc.status === "degraded" ? "Slow" : "Down";
        row.classList.remove("up", "down");
        row.classList.add(up ? "up" : "down");
        row.querySelector(".state").textContent = state;
        seen++;
      });
      if (seen) {
        var note = document.getElementById("status-note");
        if (note) note.firstChild.textContent = "Live, from the latest check in ";
      }
    })
    .catch(function () { /* keep the static "See status page" text */ });

  // ---- newer repositories ----
  var known = {};
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="https://github.com/EyalSec/"]'), function (a) {
    var m = a.getAttribute("href").match(/^https:\/\/github\.com\/EyalSec\/([^\/?#]+)/);
    if (m) known[m[1].toLowerCase()] = true;
  });
  known["eyalsec.github.io"] = true;
  known[".github"] = true;

  getJSON("https://api.github.com/orgs/EyalSec/repos?type=public&per_page=100&sort=created")
    .then(function (repos) {
      if (!Array.isArray(repos)) return;
      var list = document.getElementById("more-list");
      var added = 0;
      repos.forEach(function (r) {
        if (!r || r.private || r.fork || r.archived) return;
        if (known[String(r.name).toLowerCase()]) return;
        var li = el("li", "item");
        var h = el("h3");
        var a = el("a", null, r.name);
        a.href = "https://github.com/EyalSec/" + encodeURIComponent(r.name);
        h.appendChild(a);
        li.appendChild(h);
        if (r.description) li.appendChild(el("p", null, r.description));
        var meta = el("ul", "meta");
        if (r.language) meta.appendChild(el("li", null, r.language));
        if (r.license && r.license.spdx_id && r.license.spdx_id !== "NOASSERTION") meta.appendChild(el("li", null, r.license.spdx_id));
        if (meta.childNodes.length) li.appendChild(meta);
        list.appendChild(li);
        added++;
      });
      if (added) document.getElementById("more").hidden = false;
    })
    .catch(function () { /* the static list stands on its own */ });
})();
