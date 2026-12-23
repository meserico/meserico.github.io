const apps = [
  { name: "GoGoSql", icon: "img/gogosql.svg", tagline: "One SQL IDE for every database.",
    text: "A fast desktop SQL IDE for SQLite, PostgreSQL, SQL Server, MySQL and MariaDB, Oracle, DuckDB and anything reachable through ODBC.",
    site: "https://meserico.github.io/gogosql/", repo: "https://github.com/meserico/gogosql" },
  { name: "PulseOffice", icon: "img/pulseoffice.png", tagline: "The free office suite, rebuilt from scratch.",
    text: "Documents, spreadsheets and presentations in one free, open-source app for macOS, Windows and Linux. OpenDocument by default, Microsoft Office files kept in step.",
    site: "https://pulseoffice.github.io/", repo: "https://github.com/pulseoffice/pulseoffice" },
  { name: "Wazzup", icon: "img/wazzup.svg", tagline: "WhatsApp on your GNOME desktop.",
    text: "An unofficial WhatsApp Web client in a native GTK 4 and libadwaita window, with calls, native notifications and a passcode lock. Not affiliated with WhatsApp or Meta.",
    site: "https://meserico.github.io/wazzup/", repo: "https://github.com/meserico/wazzup" },
];
const list = document.getElementById("apps");
for (const a of apps) {
  const li = document.createElement("li");
  li.className = "card";
  li.innerHTML = `<img src="${a.icon}" alt="${a.name} icon" width="72" height="72">
    <div><h2><a class="stretch" href="${a.site}">${a.name}</a></h2>
    <p class="tag">${a.tagline}</p><p>${a.text}</p>
    <p class="meta"><span class="badge">In active development</span>
    <a class="repo" href="${a.repo}">Source on GitHub</a></p></div>`;
  list.append(li);
}
