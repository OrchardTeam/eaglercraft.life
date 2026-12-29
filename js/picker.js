function lastPicked() {
  try {
    const [versionName, updateName] = localStorage.getItem("picked").split("/");
    const version = config.versions.find(version => version.name === versionName);
    const update = version.updates.find(update => update.name === updateName);
    return update && [version, update];
  } catch {
    return null;
  }
}

function createPicker(picker, onPick) {
  picker.innerHTML = `
    <button type="button" class="picked"></button>
    <div class="menu" hidden>
      <ul class="versions"></ul>
      <ul class="updates"></ul>
    </div>`;

  const toggle = picker.querySelector(".picked");
  const menu = picker.querySelector(".menu");
  const versionList = picker.querySelector(".versions");
  const updateList = picker.querySelector(".updates");
  let [pickedVersion, pickedUpdate] = lastPicked() || [config.versions[0], config.versions[0].updates[0]];

  function addRow(list, name, date, selected, onClick) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.setAttribute("aria-pressed", selected);
    button.addEventListener("click", onClick);
    if (date) {
      const small = document.createElement("small");
      small.textContent = date;
      button.append(small);
    }
    item.append(button);
    list.append(item);
  }

  function showVersion(current) {
    versionList.replaceChildren();
    updateList.replaceChildren();
    for (const version of config.versions) {
      addRow(versionList, version.name, "", version === current, () => showVersion(version));
    }
    for (const update of current.updates) {
      addRow(updateList, `${current.name} ${update.name}`, update.date, update === pickedUpdate, () => pick(current, update));
    }
    const selected = updateList.querySelector("[aria-pressed=true]");
    updateList.scrollTop = selected ? selected.offsetTop - 80 : 0;
  }

  function showMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", open);
    if (open) showVersion(pickedVersion);
  }

  function showPicked() {
    toggle.textContent = `${pickedVersion.name} ${pickedUpdate.name}`;
    onPick(pickedVersion, pickedUpdate, `${pickedVersion.folder}/${pickedUpdate.name}.html`);
  }

  function pick(version, update) {
    pickedVersion = version;
    pickedUpdate = update;
    showPicked();
    showMenu(false);
    toggle.focus();
    try {
      localStorage.setItem("picked", `${version.name}/${update.name}`);
    } catch {}
  }

  toggle.addEventListener("click", () => showMenu(menu.hidden));
  document.addEventListener("click", event => {
    if (!event.composedPath().includes(picker)) showMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.hidden) {
      showMenu(false);
      toggle.focus();
    }
  });

  showMenu(false);
  showPicked();
}
