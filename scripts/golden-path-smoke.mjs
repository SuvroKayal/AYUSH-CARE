import { spawn } from "node:child_process";

const chrome = spawn("/usr/bin/chromium", [
  "--headless=new", "--no-sandbox", "--disable-gpu", "--no-first-run",
  "--user-data-dir=/tmp/ayucare-golden-path-route", "--remote-debugging-port=9223",
  "about:blank",
], { stdio: "ignore" });

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const waitFor = async (fn, timeout = 8000) => {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    try { if (await fn()) return; } catch {}
    await sleep(150);
  }
  throw new Error("Timed out waiting for browser condition");
};

let socket;
let sequence = 0;
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++sequence;
  pending.set(id, { resolve, reject });
  socket.send(JSON.stringify({ id, method, params }));
});
const evaluate = async expression => {
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || "Browser evaluation failed");
  return result.result?.result?.value;
};
const click = async text => {
  const found = await evaluate(`(() => { const nodes = [...document.querySelectorAll('button')]; const node = nodes.find(n => n.textContent.trim().includes(${JSON.stringify(text)}) && !n.disabled); if (!node) return false; node.click(); return true; })()`);
  if (!found) { const state = await evaluate("({ path: location.pathname, heading: document.querySelector('h1,h2')?.textContent, question: document.querySelector('.question-bubble h2')?.textContent, buttons: [...document.querySelectorAll('button')].map(n => ({ text: n.textContent.trim(), disabled: n.disabled })).slice(-8) })"); throw new Error(`Button not found or disabled: ${text} :: ${JSON.stringify(state)}`); }
  await sleep(350);
};
const clickFirstChoice = async () => {
  const found = await evaluate(`(() => { const node = [...document.querySelectorAll('.choice-grid button')].find(n => !n.disabled); if (!node) return false; node.click(); return true; })()`);
  if (!found) throw new Error("No intake choice available");
  await sleep(250);
};
const clickIntakeNext = async () => {
  const found = await evaluate(`(() => { const node = document.querySelector('.intake-main .primary-button:not([disabled])'); if (!node) return false; node.click(); return true; })()`);
  if (!found) throw new Error("Intake next action was not available");
  await sleep(350);
};
const assertNav = async (expected, forbidden = []) => {
  const labels = await evaluate("[...document.querySelectorAll('.role-nav button')].map(node => node.textContent.trim())");
  if (JSON.stringify(labels) !== JSON.stringify(expected) || forbidden.some(label => labels.includes(label))) {
    throw new Error(`Role navigation mismatch: ${JSON.stringify({ labels, expected, forbidden })}`);
  }
};

try {
  await waitFor(async () => { try { return (await fetch("http://127.0.0.1:9223/json/version")).ok; } catch { return false; } });
  const tab = await (await fetch("http://127.0.0.1:9223/json/new?about:blank", { method: "PUT" })).json();
  socket = new WebSocket(tab.webSocketDebuggerUrl);
  socket.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const entry = pending.get(message.id); pending.delete(message.id);
      if (message.error) entry.reject(new Error(message.error.message)); else entry.resolve(message);
    }
  };
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  await send("Page.enable"); await send("Runtime.enable");
  await send("Page.navigate", { url: "http://127.0.0.1:3000/" });
  await waitFor(async () => (await evaluate("document.readyState === 'complete'")) === true);
  await evaluate("localStorage.clear(); sessionStorage.clear(); location.reload();");
  await waitFor(async () => (await evaluate("document.body.innerText.includes('Book an appointment')")) === true);
  await evaluate("localStorage.setItem('ayucare-role', 'doctor'); localStorage.setItem('ayucare-draft', JSON.stringify({ complaint: 'private synthetic value' })); location.href = '/kiosk';");
  await waitFor(async () => (await evaluate("location.pathname")) === "/kiosk");
  await waitFor(async () => (await evaluate("!localStorage.getItem('ayucare-role') && !localStorage.getItem('ayucare-draft')")) === true);
  const kioskClean = await evaluate("!document.body.innerText.includes('private synthetic value') && !localStorage.getItem('ayucare-role') && document.body.innerText.includes('PATIENT KIOSK')");
  if (!kioskClean) throw new Error("Kiosk entry did not clear the previous synthetic session");
  await send("Page.navigate", { url: "http://127.0.0.1:3000/" });
  await waitFor(async () => (await evaluate("document.body.innerText.includes('Book an appointment')")) === true);
  await click("Book an appointment");
  await waitFor(async () => (await evaluate("location.pathname")) === "/login");
  await click("Continue as Patient");
  await waitFor(async () => (await evaluate("location.pathname")) === "/patient");
  await assertNav(["My journey", "Health Locker", "Consent"], ["Token lookup", "Facility dashboard", "Admin dashboard"]);
  await evaluate("document.querySelector('.consent-check input').click();");
  await click("বাংলা");
  const bookLabel = await evaluate("[...document.querySelectorAll('button')].find(n => n.textContent.trim().includes('অ্যাপয়েন্টমেন্ট'))?.textContent.trim()");
  await click(bookLabel || "Book an appointment");
  await waitFor(async () => (await evaluate("location.pathname")) === "/appointment");
  const confirmLabel = await evaluate("[...document.querySelectorAll('button')].find(n => n.textContent.trim().includes('নিশ্চিত'))?.textContent.trim()");
  await click(confirmLabel || "Confirm appointment");
  const appointmentNotification = await evaluate("document.body.innerText.includes('অ্যাপয়েন্টমেন্ট') && !document.body.innerText.includes('Appointment confirmed')");
  if (!appointmentNotification) throw new Error("Bengali appointment confirmation notification was not rendered");
  await waitFor(async () => (await evaluate("location.pathname")) === "/intake");
  await clickFirstChoice();
  await clickIntakeNext();
  await clickFirstChoice();
  await clickIntakeNext();
  await click("বাংলা");
  const sameLanguage = await evaluate("document.querySelector('.choice-grid')?.innerText.includes('কয়েক দিন')");
  const voiceTriggered = await evaluate("(() => { const button = document.querySelector('.mic-button'); if (!button) return false; button.click(); return true; })()");
  if (!voiceTriggered) throw new Error("Bengali voice control was not rendered");
  await sleep(150);
  const voiceNotification = await evaluate("document.body.innerText.includes('ভয়েস ইনপুট সমর্থিত নয়') || document.body.innerText.includes('ভয়েস ইনপুট থেমে গেছে')");
  if (!voiceNotification) throw new Error("Bengali voice fallback notification was not rendered");
  if (!sameLanguage) throw new Error("Bengali language selection did not localize duration choices");
  const renderedSafety = await evaluate("(() => { const buttons = [...document.querySelectorAll('button')]; const names = buttons.every(node => (node.getAttribute('aria-label') || node.textContent || '').trim().length > 0); const kioskControls = [...document.querySelectorAll('.language-grid button, .choice-grid button, .kiosk-quick-actions button, .intake-main .primary-button, .intake-main .mic-button')]; const touchTargets = kioskControls.length > 0 && kioskControls.every(node => node.getBoundingClientRect().height >= 36); return { names, touchTargets, noHorizontalOverflow: document.documentElement.scrollWidth <= window.innerWidth }; })()");
  if (!renderedSafety.names || !renderedSafety.touchTargets || !renderedSafety.noHorizontalOverflow) throw new Error(`Bengali kiosk rendered safety failed: ${JSON.stringify(renderedSafety)}`);
  for (let i = 0; i < 10; i += 1) {
    await waitFor(async () => (await evaluate("document.querySelectorAll('.choice-grid button').length > 0")) === true);
    await clickFirstChoice();
    await clickIntakeNext();
  }
  await clickFirstChoice();
  await clickIntakeNext();
  const handoffVisible = await evaluate("document.body.innerText.includes('কেস শিটের ড্রাফট') || document.body.innerText.includes('ব্যক্তিগত টোকেন')");
  if (!handoffVisible) throw new Error("Bengali intake-to-token handoff notification was not localized");
  await waitFor(async () => (await evaluate("location.pathname")) === "/patient-token");
  const token = await evaluate("JSON.parse(localStorage.getItem('ayucare-session') || '{}').token");
  const patientTokenVisible = await evaluate(`document.body.innerText.includes(${JSON.stringify(token)})`);
  if (!patientTokenVisible) throw new Error("Issued encounter token was not visible to the patient");
  const tokenLocalized = await evaluate("document.body.innerText.includes('চিকিৎসক') && !document.body.innerText.includes('Continue to clinician lookup') && !document.body.innerText.includes('Generating')");
  if (!tokenLocalized) throw new Error("Bengali Token surface still contains English fallback copy");
  const clinicianLookupLabel = await evaluate("[...document.querySelectorAll('button')].find(n => n.textContent.trim().length > 0 && (n.textContent.includes('clinician') || n.textContent.includes('চিকিৎসক') || n.textContent.includes('மருத்துவர்') || n.textContent.includes('వైద్యుడి') || n.textContent.includes('चिकित्सक'))) ?.textContent.trim()");
  await click(clinicianLookupLabel || "Continue to clinician lookup");
  await waitFor(async () => (await evaluate("location.pathname")) === "/doctor");
  await assertNav(["Token lookup", "OPD review", "Consultation"], ["My journey", "Facility dashboard", "Authority dashboard"]);
  if (!token || !/^AC-[A-Z2-9]{5}$/.test(token)) throw new Error(`Invalid synthetic encounter token: ${token}`);
  const tokenEntered = await evaluate(`(() => { const input = document.querySelector('input[placeholder="AC-7F29Q"]'); if (!input) return false; const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(input, ${JSON.stringify(token)}); input.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  if (!tokenEntered) throw new Error("Doctor token input was not rendered");
  await click("Open authorized patient");
  await waitFor(async () => (await evaluate("location.pathname")) === "/doctor-review");
  const tokenVisible = await evaluate(`document.body.innerText.includes(${JSON.stringify(token)})`);
  if (!tokenVisible) throw new Error("Generated encounter token was not shown in doctor review");
  await click("Verify case sheet");
  await click("Start consultation");
  await waitFor(async () => (await evaluate("location.pathname")) === "/consultation");
  await click("Continue to prescription");
  await waitFor(async () => (await evaluate("location.pathname")) === "/prescription");
  await click("Sign & complete");
  const prescriptionNotification = await evaluate("document.body.innerText.includes('প্রেসক্রিপশন') && !document.body.innerText.includes('Prescription signed and added')");
  if (!prescriptionNotification) throw new Error("Bengali prescription success notification was not rendered");
  await click("Open Health Locker");
  await waitFor(async () => (await evaluate("location.pathname")) === "/reports");
  const reportReviewState = await evaluate("location.pathname === '/reports' && (document.body.innerText.includes('Review') || document.body.innerText.includes('রিপোর্ট'))");
  if (!reportReviewState) throw new Error("Bengali report review/error state was not rendered");
  await click("Confirm values");
  await click("Open Health Locker");
  await waitFor(async () => (await evaluate("location.pathname")) === "/health-locker");
  const lockerState = await evaluate("({ appointment: document.body.innerText.includes('Appointment confirmed') || document.body.innerText.includes('অ্যাপয়েন্টমেন্ট নিশ্চিত হয়েছে'), prescription: document.body.innerText.includes('Prescription signed') || document.body.innerText.includes('প্রেসক্রিপশন'), integrity: document.body.innerText.includes('Integrity') || document.body.innerText.includes('প্রেসক্রিপশনের অখণ্ডতা') || document.body.innerText.includes('மருந்துச் சீட்டு ஒருமைப்பாடு') || document.body.innerText.includes('प्रिस्क्रिप्शन की अखंडता') || document.body.innerText.includes('ప్రిస్క్రిప్షన్ సమగ్రత'), report: document.body.innerText.includes('CBC report added') || document.body.innerText.includes('সম্পূর্ণ রক্ত গণনা'), case: document.body.innerText.includes('Pre-consultation verified') || document.body.innerText.includes('প্রি-কনসালটেশন ড্রাফট') || document.body.innerText.includes('প্রি-কনসালটেশন যাচাই হয়েছে') || document.body.innerText.includes('முன் ஆலோசனை வரைவு') || document.body.innerText.includes('முன் ஆலோசனை சரிபார்க்கப்பட்டது') || document.body.innerText.includes('पूर्व-परामर्श ड्राफ्ट') || document.body.innerText.includes('ప్రీ-కన్సల్టేషన్ డ్రాఫ్ట్') })");
  if (!lockerState.appointment || !lockerState.prescription || !lockerState.integrity || !lockerState.report || !lockerState.case) throw new Error(`Locker did not reflect the completed session: ${JSON.stringify(lockerState)}`);
  const lockerLocalized = await evaluate("document.body.innerText.includes('প্রেসক্রিপশনের অখণ্ডতা') && !document.body.innerText.includes('A tamper-evident marker') && !document.body.innerText.includes('Integrity marker')");
  if (!lockerLocalized) throw new Error("Bengali Health Locker still contains English integrity fallback copy");
  const uploadErrorTriggered = await evaluate("(() => { const input = document.querySelector('.locker-layout input[type=file], .page-heading input[type=file]'); if (!input) return false; const data = new DataTransfer(); data.items.add(new File(['invalid'], 'not-supported.txt', { type: 'text/plain' })); Object.defineProperty(input, 'files', { value: data.files, configurable: true }); input.dispatchEvent(new Event('change', { bubbles: true })); return true; })()");
  if (!uploadErrorTriggered) throw new Error("Patient Health Locker upload input was not rendered");
  await sleep(150);
  const uploadErrorNotification = await evaluate("document.body.innerText.includes('এই সিন্থেটিক পর্যালোচনার') && !document.body.innerText.includes('Use a PDF')");
  if (!uploadErrorNotification) throw new Error("Bengali patient upload error notification was not rendered");
  const reviewConsentLabel = await evaluate("[...document.querySelectorAll('button')].find(n => n.textContent.trim().includes('Review consent') || n.textContent.trim().includes('সম্মতি ও শেয়ারিং'))?.textContent.trim()");
  await click(reviewConsentLabel || "Review consent & sharing");
  await waitFor(async () => (await evaluate("location.pathname")) === "/consent");
  const consentLocalized = await evaluate("document.body.innerText.includes('সম্মতি') && !document.body.innerText.includes('Last action') && !document.body.innerText.includes('Consent pending')");
  if (!consentLocalized) throw new Error("Bengali Consent surface still contains English status fallback copy");
  const confirmConsentLabel = await evaluate("[...document.querySelectorAll('button')].find(n => n.textContent.trim().includes('Confirm consent') || n.textContent.trim().includes('সম্মতি নিশ্চিত'))?.textContent.trim()");
  await click(confirmConsentLabel || "Confirm consent & open facility view");
  await waitFor(async () => (await evaluate("location.pathname")) === "/facility");
  await assertNav(["Facility dashboard"], ["My journey", "Token lookup", "Admin dashboard"]);
  await click("Hospital / Nursing Home");
  await waitFor(async () => (await evaluate("location.pathname")) === "/login");
  await click("Admin");
  await click("Continue as Admin");
  await waitFor(async () => (await evaluate("location.pathname")) === "/authority");
  await assertNav(["Admin dashboard"], ["My journey", "Token lookup", "Facility dashboard"]);
  const result = await evaluate("({ path: location.pathname, hasMetrics: document.body.innerText.includes('Intakes completed'), hasSyntheticLabel: document.body.innerText.includes('Synthetic aggregate'), currentCase: document.body.innerText.includes('1,285') && document.body.innerText.includes('94.3%') && document.body.innerText.includes('387') })");
  console.log(JSON.stringify({ passed: result.path === "/authority" && result.hasMetrics && result.hasSyntheticLabel && result.currentCase, ...result }));
} finally {
  socket?.close(); chrome.kill("SIGTERM");
}
