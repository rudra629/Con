function injectContext() {
  if (window.location.search.includes("bridge=true")) {
    chrome.storage.local.get(["pendingContext"], (result) => {
      if (!result.pendingContext) return;

      const searchInterval = setInterval(() => {
        const inputField = document.querySelector('div[contenteditable="true"]') || document.querySelector('textarea');
        
        if (inputField) {
          clearInterval(searchInterval);
          
          inputField.focus();
          
          if (inputField.tagName === 'TEXTAREA') {
            inputField.value = result.pendingContext;
          } else {
            inputField.innerText = result.pendingContext;
          }
          
          inputField.dispatchEvent(new Event('input', { bubbles: true }));
          chrome.storage.local.remove(["pendingContext"]);
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }, 200); 
    }); // <--- This closing parenthesis was missing!
  }
}

if (document.readyState === "complete" || document.readyState === "interactive") {
  injectContext();
} else {
  window.addEventListener("DOMContentLoaded", injectContext);
}