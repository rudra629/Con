console.log("LLM Context Switcher: Script loaded into ChatGPT.");

function createBridgeButton() {
  // If the button is already on the screen, do nothing
  if (document.getElementById('llm-bridge-btn')) return;

  console.log("LLM Context Switcher: Injecting button into DOM.");

  const btn = document.createElement('button');
  btn.id = 'llm-bridge-btn';
  btn.innerText = '🌉 Switch to Gemini';
  
  // Using maximum possible z-index to ensure it sits above all ChatGPT modals
  btn.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 2147483647; 
    background: #10a37f;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 8px;
    font-family: sans-serif;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    transition: transform 0.2s;
  `;

  btn.onmouseover = () => btn.style.transform = 'scale(1.05)';
  btn.onmouseout = () => btn.style.transform = 'scale(1)';

  btn.onclick = () => {
    btn.innerText = '⏳ Extracting...';
    const messages = [];
    const turns = document.querySelectorAll('[data-message-author-role]');
    
    if (turns.length > 0) {
      turns.forEach(turn => {
        const role = turn.getAttribute('data-message-author-role') === 'user' ? 'User' : 'AI';
        messages.push({ role, text: turn.innerText.trim() });
      });
    }

    if (messages.length === 0) {
      alert("Error: No messages found on this page.");
      btn.innerText = '🌉 Switch to Gemini';
      return;
    }

    let formattedContext = "Here is the context of my conversation so far. Please acknowledge and wait for my next message:\n\n";
    messages.forEach(msg => {
      formattedContext += `[${msg.role}]: ${msg.text}\n\n`;
    });

    chrome.storage.local.set({ pendingContext: formattedContext }, () => {
      chrome.runtime.sendMessage({ action: "open_gemini" });
      btn.innerText = '✅ Sent!';
      setTimeout(() => btn.innerText = '🌉 Switch to Gemini', 2000);
    });
  };

  document.body.appendChild(btn);
}

// React Defense: Check every 1.5 seconds. If React wiped the button, put it back.
setInterval(createBridgeButton, 1500);