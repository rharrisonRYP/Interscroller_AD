(function () {
  function pauseHiddenVideos(activeId) {
    var videos = document.querySelectorAll("#DMU .tabcontent video");
    videos.forEach(function (vid) {
      var panel = vid.closest(".tabcontent");
      if (!panel || panel.id === activeId) return;
      try {
        if (window.videojs && vid.playerId && videojs.getPlayer) {
          var p = videojs.getPlayer(vid);
          if (p && !p.paused()) p.pause();
        } else if (!vid.paused) {
          vid.pause();
        }
      } catch (e) {
        try { if (!vid.paused) vid.pause(); } catch (e2) {}
      }
    });
  }
  function syncTabReferences(id) {
    var blocks = document.querySelectorAll(
      "#isiSection .isiReferences[data-tab-refs], #pfClonedIsiSection .isiReferences[data-tab-refs], #pfIsiContainer .isiReferences[data-tab-refs]"
    );
    if (!blocks.length) return;
    blocks.forEach(function (el) {
      var on = el.getAttribute("data-tab-refs") === id;
      if (on) el.removeAttribute("hidden");
      else el.setAttribute("hidden", "");
    });
  }
  function activate(id) {
    var buttons = document.querySelectorAll("#DMU .contentNavLink.tablink");
    var panels = document.querySelectorAll("#DMU .tabcontent");
    buttons.forEach(function (btn) {
      var on = btn.getAttribute("data-tab-target") === id;
      btn.classList.toggle("activeLink", on);
    });
    panels.forEach(function (panel) {
      var on = panel.id === id;
      panel.style.display = on ? "" : "none";
      panel.classList.toggle("is-active", on);
    });
    pauseHiddenVideos(id);
    syncTabReferences(id);
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("#DMU .tablink[data-tab-target]");
    if (!btn) return;
    e.preventDefault();
    activate(btn.getAttribute("data-tab-target"));
  });
  var def = document.querySelector("#DMU #defaultOpen");
  if (def) activate(def.getAttribute("data-tab-target"));
})();
