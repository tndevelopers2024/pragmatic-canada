const { spawn } = require('child_process');
const fs = require('fs');

async function testClickFaq7() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9333',
    '--disable-gpu',
    'http://127.0.0.1:5174/more-care/adhd-nutrition'
  ]);

  try {
    await new Promise(r => setTimeout(r, 2500));
    const resp = await fetch('http://127.0.0.1:9333/json');
    const tabs = await resp.json();
    const wsUrl = tabs[0].webSocketDebuggerUrl;

    const ws = new WebSocket(wsUrl);
    await new Promise(r => ws.onopen = r);

    let id = 1;
    function send(method, params = {}) {
      return new Promise((resolve) => {
        const msgId = id++;
        const handler = (event) => {
          const res = JSON.parse(typeof event.data === 'string' ? event.data : event.data.toString());
          if (res.id === msgId) {
            ws.removeEventListener('message', handler);
            resolve(res.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    }

    await send('Runtime.enable');
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 12000, deviceScaleFactor: 1, mobile: false });

    // Click FAQ 7 button
    const clickRes = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const btn = document.getElementById('adhd-faq-question-6');
          if (btn) {
            btn.click();
            const link = document.querySelector('#adhd-faq-answer-6 a');
            return {
              clicked: true,
              linkHref: link ? link.getAttribute('href') : null,
              linkText: link ? link.textContent : null,
              answerVisible: !document.getElementById('adhd-faq-answer-6').hidden
            };
          }
          return { clicked: false };
        })()
      `,
      returnByValue: true
    });

    console.log('Click evaluation result:', JSON.stringify(clickRes.result.value));

    await new Promise(r => setTimeout(r, 600));

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\bvidy\\.gemini\\antigravity\\brain\\907ad312-1899-4b4b-9f76-e9e2373de5ca\\scratch\\faq7_open_full.png', Buffer.from(shot.data, 'base64'));
    console.log('Screenshot saved.');

    ws.close();
  } finally {
    chrome.kill();
  }
}

testClickFaq7().catch(console.error);
