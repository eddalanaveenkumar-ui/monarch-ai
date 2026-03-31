export async function streamAIResponse(userPrompt, messagesHistory, provider, keys, onUpdate) {
  let fullContent = '';
  
  if (provider === 'gemini') {
    if (!keys.gemini) {
      onUpdate("Please click the ⚙️ Settings icon in the top right to enter your Gemini API Key.");
      return;
    }
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:streamGenerateContent?alt=sse&key=${keys.gemini}`;
      const contents = messagesHistory.map(m => ({
        role: m.role === 'ai' ? 'model' : 'user',
        parts: [{text: m.content}]
      }));
      contents.push({ role: 'user', parts: [{text: userPrompt}] });
      
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents })
      });
      
      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = '';
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop(); // keep partial line in buffer
        
        for (const line of lines) {
          if (line.trim() === '') continue;
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            if (dataStr === '[DONE]') continue;
            try {
              const data = JSON.parse(dataStr);
              if (data.candidates && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
                fullContent += data.candidates[0].content.parts[0].text;
                onUpdate(fullContent);
              }
            } catch (e) {
              // Ignore partial JSON chunks
            }
          }
        }
      }
    } catch (e) {
      onUpdate(fullContent + "\n\nError connecting to Gemini: " + e.message);
    }
  } else if (provider === 'openrouter') {
    if (!keys.openRouter) {
      onUpdate("Please click the ⚙️ Settings icon in the top right to enter your OpenRouter API Key.");
      return;
    }
    try {
      const msgs = [...messagesHistory].map(m => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.content
      }));
      msgs.push({ role: 'user', content: userPrompt });

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${keys.openRouter}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'arcee-ai/trinity-large-preview:free',
          messages: msgs,
          stream: true
        })
      });
      
      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = '';
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop(); 
        
        for (const line of lines) {
          if (line.trim() === '') continue;
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            if (dataStr === '[DONE]') continue;
            try {
              const data = JSON.parse(dataStr);
              if (data.choices && data.choices[0].delta && data.choices[0].delta.content) {
                fullContent += data.choices[0].delta.content;
                onUpdate(fullContent);
              }
            } catch (e) {
              // ignore
            }
          }
        }
      }
    } catch (e) {
      onUpdate(fullContent + "\n\nError connecting to OpenRouter: " + e.message);
    }
  } else {
    onUpdate("Please select an AI Provider in Settings.");
  }
}
