document.addEventListener('DOMContentLoaded', () => {
  // Elements (get form first so we can gracefully bail if it's missing)
  const chatForm = document.getElementById('chat-form');
  if (!chatForm) return; // nothing to do if form isn't present

  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');
  const sendButton = chatForm.querySelector('button[type="submit"]');

  // Defensive: ensure required elements exist before wiring handlers
  if (!userInput || !chatBox || !sendButton) return;

  // Helper: append a message node to the chat
  const addMessage = (sender, message) => {
    const container = document.createElement('div');
    container.classList.add('message', `${sender}-message`);

    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    // preserve newlines from the AI response
    bubble.innerText = message;

    container.appendChild(bubble);
    chatBox.appendChild(container);
    chatBox.scrollTop = chatBox.scrollHeight;
  };

  // Helper: enable/disable form controls
  const setFormDisabled = (disabled) => {
    userInput.disabled = !!disabled;
    sendButton.disabled = !!disabled;
  };

  // Helper: create a thinking indicator DOM node (not appended)
  const createThinkingIndicator = () => {
    const node = document.createElement('div');
    node.classList.add('message', 'bot-message');
    node.innerHTML = '<div class="bubble">Thinking...</div>';
    return node;
  };

  // Form submit handler
  chatForm.addEventListener('submit', async (ev) => {
    ev.preventDefault();

    const text = userInput.value.trim();
    if (!text) return; // nothing to send

    addMessage('user', text);
    userInput.value = '';

    setFormDisabled(true);

    const thinking = createThinkingIndicator();
    chatBox.appendChild(thinking);
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Match the backend API spec
        body: JSON.stringify({ messages: [{ role: 'user', content: text }] }),
      });

      // remove indicator
      if (chatBox.contains(thinking)) chatBox.removeChild(thinking);

      if (!resp.ok) throw new Error('Failed to get response from server.');

      const payload = await resp.json();

      if (payload?.result) {
        addMessage('bot', payload.result);
      } else {
        addMessage('bot', 'Sorry, no response received.');
      }
    } catch (err) {
      if (chatBox.contains(thinking)) chatBox.removeChild(thinking);
      addMessage('bot', err.message || 'Failed to get response from server.');
      console.error('Error sending message:', err);
    } finally {
      setFormDisabled(false);
      userInput.focus();
    }
  });
});
