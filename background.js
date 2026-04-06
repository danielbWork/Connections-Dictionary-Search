browser.runtime.onMessage.addListener((message) => {
  if (message.action === "createTab") {
    browser.tabs.create({
      url: message.url,
      active: true,
    });
  }
});
