chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "open_gemini") {
    chrome.tabs.create({ url: "https://gemini.google.com/app?bridge=true" });
  }
});