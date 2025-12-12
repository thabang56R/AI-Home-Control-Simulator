import axios from 'axios';

export async function callLLM(prompt) {
  const provider = process.env.LLM_PROVIDER || 'mock';
  if(provider === 'mock') {
    // very simple heuristic parser for tutorial/demo
    // returns JSON string like {"deviceName":"living room light","action":"on","value":true}
    if(/turn (on|off)/i.test(prompt)) {
      const on = /turn on/i.test(prompt);
      const m = prompt.match(/(turn (on|off) )([a-zA-Z0-9 ]+)/i);
      const deviceName = m ? m[3] : 'unknown';
      return JSON.stringify({ deviceName: deviceName.trim(), action: 'on', value: on });
    }
    // fallback
    return JSON.stringify({ deviceName: 'unknown', action: 'noop', value: null });
  }

  if(provider === 'huggingface') {
    const key = process.env.HUGGINGFACE_API_KEY;
    const url = 'https://api-inference.huggingface.co/models/gpt2';
    const resp = await axios.post(url, { inputs: prompt }, { headers: { Authorization: `Bearer ${key}` }});
    return resp.data;
  }

  if(provider === 'openai') {
    const key = process.env.OPENAI_API_KEY;
    const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }]
    }, { headers: { Authorization: `Bearer ${key}` }});
    return resp.data;
  }

  throw new Error('No LLM provider configured');
}
