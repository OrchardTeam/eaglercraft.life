createPicker(document.getElementById("picker"), (version, update, file) => {
  document.getElementById("launch").href = file;
});
