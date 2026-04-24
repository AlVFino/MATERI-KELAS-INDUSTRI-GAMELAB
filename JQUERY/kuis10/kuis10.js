// File: kuis10.js
    $(document).ready(function() {
      const API_KEY = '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'; // Ganti dengan key Groq Anda
      
      // Toggle sidebar on mobile
        $('.sidebar-toggle').click(function () {
        $('.sidebar').toggleClass('sidebar-hidden show');
        });
      
      // Auto-resize textarea
      $('#messageInput').on('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
      });
      
      // Get current time
      function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      
      // Add message to chat
      function addMessage(text, sender) {
        const messagesContainer = $('#messagesContainer');
        const timestamp = getCurrentTime();
        const isUser = sender === 'user';
        
        const messageElement = `
          <div class="message ${isUser ? 'message-user' : 'message-bot'} ">
            <div class="message-content flex-grow-1">
              <div class="d-flex gap-3 justify-content-${isUser ? 'end' : 'start'} mb-3">
                <div class="bg-white p-3 rounded-3 shadow-sm" style="max-width: 75%;"> <div class="flex-shrink-0 fw-bold">${isUser ? 'Anda' : 'Cario'}</div>
                <div>
                  <p class="mb-1">${text}</p>
                  <div class="text-muted small">${timestamp}</div>
                </div>
              </div>
            </div>
          </div>
        `;
        
        messagesContainer.append(messageElement);
        messagesContainer.scrollTop(messagesContainer[0].scrollHeight);
      }
      
      // Show typing indicator
      function showTyping() {
        const messagesContainer = $('#messagesContainer');
        const typingIndicator = `
          <div class="message message-bot" id="typingIndicator">
            <div class="message-content">
              <div class="d-flex gap-3">
                <div class="flex-shrink-0 fw-bold">Cario</div>
                <div class="typing-indicator">
                  <span class="typing-dot"></span>
                  <span class="typing-dot"></span>
                  <span class="typing-dot"></span>
                </div>
              </div>
            </div>
          </div>
        `;
        messagesContainer.append(typingIndicator);
        messagesContainer.scrollTop(messagesContainer[0].scrollHeight);
      }
      
      // Hide typing indicator
      function hideTyping() {
        $('#typingIndicator').remove();
      }
      
      // Get bot response from Groq API
      function getBotResponse(userMessage) {
        showTyping();
        
        return $.ajax({
          url: 'https://api.groq.com/openai/v1/chat/completions',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${API_KEY}`
          },
          data: JSON.stringify({
            model: 'llama3-8b-8192',
            messages: [
              {
                role: 'system',
                content: 'Kamu adalah asisten AI bernama Cario. Jawablah dalam Bahasa Indonesia dengan ramah dan informatif. Gunakan gaya percakapan yang alami.'
              },
              {
                role: 'user',
                content: userMessage
              }
            ],
            temperature: 0.7
          })
        });
      }
      
      // Handle message submission
      async function handleSubmit() {
        const message = $('#messageInput').val().trim();
        if (!message) return;
        
        addMessage(message, 'user');
        $('#messageInput').val('');
        $('#messageInput').css('height', 'auto');
        $('#sendButton').prop('disabled', true);
        
        try {
          const response = await getBotResponse(message);
          hideTyping();
          const botResponse = response.choices?.[0]?.message?.content || 'Maaf, saya tidak bisa menjawab saat ini.';
          addMessage(botResponse, 'bot');
        } catch (error) {
          hideTyping();
          console.error( 'Error:', error.responseJSON?.error?.message || error.statusText);
          addMessage('Gagal terhubung ke server. Silakan coba lagi nanti.', 'bot');
        } finally {
          $('#sendButton').prop('disabled', false);
        }
      }
      
      // Event listeners
      $('#sendButton').click(handleSubmit);
      $('#messageInput').keypress(function(e) {
        if (e.which === 13 && !e.shiftKey) {
          e.preventDefault();
          handleSubmit();
        }
      });
      
      // Focus input on load
      $('#messageInput').focus();
    });
 