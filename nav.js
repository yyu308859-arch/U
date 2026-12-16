(function() {
  var nav = document.querySelector(".bottom-nav");
  if (!nav) return;
  var page = window.location.pathname.split("/").pop() || "main.html";
  var tabs = [
    { href: "main.html", icon: "🏠", label: "主頁" },
    { href: "calendar.html", icon: "📅", label: "行事曆" },
    { href: "tasks.html", icon: "🎯", label: "任務" },
    { href: "budget.html", icon: "💰", label: "記帳" },
    { href: "profile.html", icon: "🪪", label: "資料" }
  ];
  var html = "";
  for (var i = 0; i < tabs.length; i++) {
    var t = tabs[i];
    var isActive = (page === t.href);
    var style = "font-size:11px;" + (isActive ? " color:#e06c8b; font-weight:bold;" : "");
    var click = isActive ? "" : ' onclick="goPage(\'' + t.href + '\')"';
    html += '<div class="nav-item' + (isActive ? ' active' : '') + '" style="' + style + '"' + click + '><span class="nav-icon">' + t.icon + '</span>' + t.label + '</div>';
  }
  nav.innerHTML = html;
})();