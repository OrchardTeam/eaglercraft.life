for (const time of document.querySelectorAll("time[data-ago]")) {
  const days = Math.floor((Date.now() - new Date(time.dateTime)) / 86400000);
  time.textContent = `${days} days ago (${time.textContent})`;
}
