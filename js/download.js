function setDownload(link, version, update) {
  link.href = `${version.folder}/${update.name}.html`;
  link.download = `Eaglercraft ${version.name} ${update.name}.html`;
}

for (const version of config.versions) {
  const section = document.createElement("section");
  section.className = "download";
  section.innerHTML = `
    <h2>${version.title}</h2>
    <p>${version.about}</p>
    <p>Make sure to keep your Offline download in a safe location, such as a USB drive or a folder to keep it safe.</p>
    <a class="button">Download Newest (html)</a>
    <details>
      <summary aria-label="All ${version.name} updates">
        <svg viewBox="0 0 16 10" width="16" height="10"><path d="M2 8l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>
      </summary>
      <ul></ul>
    </details>`;
  setDownload(section.querySelector(".button"), version, version.updates[0]);

  for (const update of version.updates) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const date = document.createElement("small");
    link.textContent = `${version.name} ${update.name}`;
    date.textContent = update.date || "";
    setDownload(link, version, update);
    item.append(link, date);
    section.querySelector("ul").append(item);
  }
  document.getElementById("downloads").append(section);
}
