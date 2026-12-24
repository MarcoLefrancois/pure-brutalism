// Runs before the game. A browser sends a "download" to its downloads; this window has none, so the app writes the file.
{
  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (!this.download || !this.href.startsWith('blob:')) return click.call(this);
    const name = this.download;
    fetch(this.href).then((r) => r.text()).then((text) => PhoneFiles.postMessage(JSON.stringify({ name, text })));
  };
}
