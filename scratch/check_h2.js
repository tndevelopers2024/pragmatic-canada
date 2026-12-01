const http = require('http');

// Let's use CDP or inspect the HTML generated
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function main() {
  const res = await fetch('http://127.0.0.1:5174/results');
  const html = await res.text();
  console.log('HTML contains resultsPage.css?', html.includes('resultsPage.css'));
  console.log('HTML contains testimonialsTitle?', html.includes('Client Experiences'));
  console.log('HTML contains REAL CLIENTS?', html.includes('REAL CLIENTS REAL OUTCOMES'));
}

main().catch(console.error);
