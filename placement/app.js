{
  const SECTIONS = (window.PLACEMENT || []).map(s => ({ ...s, videos: s.videos || [] }));
  const KEY = "placement-videos-v1";

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const playIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>';

  // ── Saved state (this browser only) ──
  let state = { done: {}, notes: {}, last: {} };
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) state = { done: s.done || {}, notes: s.notes || {}, last: s.last || {} };
    // carry over marks from the earlier CSC Videos page
    const old = JSON.parse(localStorage.getItem("csc-videos-v1"));
    if (old && !s) {
      for (const k in old.done || {}) state.done["csc/" + k] = true;
      for (const k in old.notes || {}) state.notes["csc/" + k] = old.notes[k];
    }
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  // ── Video sources ──
  const sourceOf = v => {
    if (v.driveId) return { kind: "drive", label: "Google Drive", src: "https://drive.google.com/file/d/" + encodeURIComponent(v.driveId) + "/preview" };
    if (v.youtube) return { kind: "youtube", label: "YouTube", src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube) + "?rel=0" };
    if (v.mp4) return { kind: "mp4", label: "Video file", src: v.mp4 };
    return null;
  };

  // ── Elements ──
  const $ = id => document.getElementById(id);
  const tabs = $("tabs"), list = $("list"), empty = $("empty"), q = $("q"), screen = $("screen"), toast = $("toast");
  let filter = "all";
  const openNotes = new Set();
  let sec = SECTIONS[0];
  let current = null;

  const key = v => sec.id + "/" + v.id;

  const showToast = msg => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.remove("show"), 1800);
  };

  // ── Player ──
  const loadPlayer = (vid, scroll) => {
    const v = sec.videos.find(x => x.id === vid);
    current = v ? v.id : null;
    if (!v) {
      $("nowSrc").textContent = sec.name;
      $("nowTitle").textContent = "No videos yet";
      screen.innerHTML = `<div class="ph"><strong>No ${esc(sec.name)} videos yet</strong><p>Add them to the ${esc(sec.name)} list in videos.js and they'll play here.</p></div>`;
      return;
    }
    state.last[sec.id] = v.id; save();
    const s = sourceOf(v);
    $("nowTitle").textContent = v.title;
    $("nowSrc").textContent = sec.name + (s ? " · Now playing" : v.zoom ? " · Zoom recording" : " · No source yet");
    if (s && s.kind === "mp4") {
      const el = document.createElement("video");
      el.src = s.src; el.controls = true; el.playsInline = true; el.preload = "metadata";
      screen.replaceChildren(el);
    } else if (s) {
      const f = document.createElement("iframe");
      f.src = s.src;
      f.allow = "autoplay; fullscreen; picture-in-picture";
      f.allowFullscreen = true;
      f.title = v.title;
      screen.replaceChildren(f);
    } else if (v.zoom) {
      screen.innerHTML = `<div class="ph"><strong>Zoom recording</strong><p>Zoom doesn't let its recordings play inside other sites, so this one opens in a new tab. You may need to sign in with your IIM Lucknow account or enter the passcode.</p><a class="btn play" href="${esc(v.zoom)}" target="_blank" rel="noopener">${playIcon}Open in Zoom</a></div>`;
    } else {
      screen.innerHTML = `<div class="ph"><strong>No playable source yet</strong><p>Add a Drive file ID for this video in videos.js.</p></div>`;
    }
    document.querySelectorAll(".card").forEach(c => c.classList.toggle("playing", c.dataset.id === v.id));
    if (scroll) screen.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };

  // ── Tabs ──
  const renderTabs = () => {
    tabs.innerHTML = SECTIONS.map(s =>
      `<a class="tab" href="#${esc(s.id)}"${s === sec ? ' aria-current="page"' : ""}>${esc(s.name)}<span class="cnt">${s.videos.length}</span></a>`
    ).join("");
  };

  const updateProgress = () => {
    const total = sec.videos.length;
    const n = sec.videos.filter(v => state.done[key(v)]).length;
    $("doneCount").textContent = n;
    $("totalCount").textContent = total;
    $("secName").textContent = sec.name;
    $("meterFill").style.width = (total ? n / total * 100 : 0) + "%";
    $("meter").setAttribute("aria-valuemax", total);
    $("meter").setAttribute("aria-valuenow", n);
  };

  // ── List ──
  const render = () => {
    const term = q.value.trim().toLowerCase();
    $("tools").hidden = sec.videos.length === 0;
    const rows = sec.videos.filter(v => {
      if (term && !v.title.toLowerCase().includes(term)) return false;
      if (filter === "done") return !!state.done[key(v)];
      if (filter === "todo") return !state.done[key(v)];
      return true;
    });
    list.innerHTML = rows.map(v => {
      const k = key(v), s = sourceOf(v);
      const done = !!state.done[k];
      const hasNote = !!(state.notes[k] || "").trim();
      const open = openNotes.has(k);
      return `<li class="card${done ? " done" : ""}${v.id === current ? " playing" : ""}" data-id="${esc(v.id)}">
        <div>
          <div class="meta">${s ? `<span class="src">${esc(s.label)}</span>` : v.zoom ? '<span class="src">Zoom · opens in new tab</span>' : '<span class="need">No source yet</span>'}${done ? '<span class="tick">✓ Watched</span>' : ""}${hasNote && !open ? "<span>Has notes</span>" : ""}</div>
          <h2>${esc(v.title)}</h2>
        </div>
        <div class="actions">
          ${s ? `<button type="button" class="btn play" data-act="play">${playIcon}Play</button>`
            : v.zoom ? `<a class="btn play" href="${esc(v.zoom)}" target="_blank" rel="noopener" data-act="zoom">${playIcon}Open in Zoom</a>`
            : `<button type="button" class="btn ghost" data-act="play">Details</button>`}
        </div>
        <div class="extra">
          <label class="check"><input type="checkbox" data-act="done" ${done ? "checked" : ""}> Mark as watched</label>
          <button type="button" class="link" data-act="notes" aria-expanded="${open}">${open ? "Hide notes" : (hasNote ? "Edit notes" : "Add notes")}</button>
        </div>
        ${open ? `<div class="notes"><label class="sr" for="n-${esc(v.id)}">Notes for ${esc(v.title)}</label><textarea id="n-${esc(v.id)}" data-act="note" placeholder="Frameworks, formulas, key takeaways…">${esc(state.notes[k] || "")}</textarea></div>` : ""}
      </li>`;
    }).join("");
    empty.hidden = rows.length > 0;
    empty.textContent = !sec.videos.length ? "" :
      term ? "No videos match that search." :
      filter === "done" ? "Nothing marked as watched yet." : "All videos watched. Nice work.";
    updateProgress();
  };

  // ── Section switching (#csc, #sigfi, #biztek, #disha) ──
  const go = () => {
    const id = location.hash.slice(1).toLowerCase();
    sec = SECTIONS.find(s => s.id === id) || SECTIONS[0];
    q.value = "";
    renderTabs();
    render();
    const last = state.last[sec.id];
    const start = sec.videos.find(v => v.id === last) || sec.videos.find(sourceOf) || sec.videos[0];
    loadPlayer(start ? start.id : null, false);
  };

  // ── Events ──
  list.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const id = el.closest(".card").dataset.id;
    const k = sec.id + "/" + id;
    if (el.dataset.act === "play") loadPlayer(id, true);
    else if (el.dataset.act === "notes") {
      openNotes.has(k) ? openNotes.delete(k) : openNotes.add(k);
      render();
      if (openNotes.has(k)) { const t = $("n-" + id); if (t) t.focus(); }
    }
  });

  list.addEventListener("change", e => {
    const el = e.target;
    if (el.dataset.act !== "done") return;
    const k = sec.id + "/" + el.closest(".card").dataset.id;
    if (el.checked) state.done[k] = true; else delete state.done[k];
    save();
    render();
    if (el.checked) showToast("Marked as watched");
  });

  list.addEventListener("input", e => {
    const el = e.target;
    if (el.dataset.act !== "note") return;
    state.notes[sec.id + "/" + el.closest(".card").dataset.id] = el.value;
    save();
  });

  document.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
    filter = b.dataset.f;
    document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
    render();
  }));

  q.addEventListener("input", render);
  window.addEventListener("hashchange", go);
  go();
}
