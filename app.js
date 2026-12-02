// Green Valley School - SAMPLE DEMO by Brandzivio. Pure static (no backend). State lives in this browser (localStorage).
const CONTACT = {phone: "8708186610", site: "https://brandzivio.com", insta: "@brandzivio"};
const KEY = "gvs_demo_v1";
const NAV = [["index.html", "Home"], ["admission.html", "Admissions"], ["fees.html", "Fees"], ["teacher.html", "Attendance"], ["results.html", "Results"], ["admin.html", "Admin"]];

const seed = () => ({
  seq: 417,
  students: [
    {id: 1042, name: "Aarav Sharma", cls: "6-A", em: "👦", paid: false, absent: false, marks: [92, 98, 95, 91, 95], rank: 3},
    {id: 1043, name: "Rohan Verma", cls: "6-A", em: "🧒", paid: false, absent: false, marks: [85, 90, 88, 82, 87], rank: 9},
    {id: 1044, name: "Isha Gupta", cls: "6-A", em: "👧", paid: true, absent: false, marks: [96, 94, 97, 95, 93], rank: 1},
    {id: 1045, name: "Kabir Khan", cls: "6-A", em: "🧑", paid: true, absent: false, marks: [78, 84, 80, 76, 82], rank: 14},
  ],
  msgs: [], unread: 0,
});
let S;
function load() { try { S = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { S = seed(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
load();
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = (n) => "₹" + n.toLocaleString("en-IN");
const nowT = () => new Date().toLocaleTimeString("en-IN", {hour: "2-digit", minute: "2-digit", hour12: true});
const SUBJ = ["English", "Mathematics", "Science", "Hindi", "Social Science"];
const avg = (m) => Math.round((m.reduce((a, b) => a + b, 0) / m.length) * 10) / 10;

// ------------------------------------------------------------------ illustration
function campusSVG() {
  return `<svg viewBox="0 0 440 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0FF"/><stop offset="1" stop-color="#FFF0D2"/></linearGradient></defs>
<g stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><rect width="440" height="300" fill="url(#sk)" stroke="none"/><circle cx="372" cy="52" r="26" fill="#FFD23F"/>
<g fill="#fff" stroke-width="2"><path d="M30,60 Q26,44 42,44 Q46,28 64,34 Q82,28 84,46 Q100,48 94,60Z"/><path d="M250,40 Q248,28 260,28 Q266,16 280,22 Q296,20 296,34 Q310,36 304,44Z"/></g>
<rect y="212" width="440" height="88" fill="#79C77F" stroke="none"/><path d="M185,300 L205,214 L235,214 L255,300Z" fill="#F4E6C8"/>
<rect x="72" y="112" width="296" height="104" rx="4" fill="#F4B27C"/><rect x="72" y="104" width="296" height="12" rx="3" fill="#E58E54"/>
${[0, 1].map((s) => [0, 1, 2].map((i) => [0, 1].map((r) => `<rect x="${(s ? 252 : 86) + i * 34}" y="${126 + r * 42}" width="22" height="26" rx="3" fill="#A9DBF7"/>`).join("")).join("")).join("")}
<rect x="186" y="64" width="68" height="152" rx="4" fill="#FCE7C2"/><path d="M180,64 L220,36 L260,64Z" fill="#E11D48"/><circle cx="220" cy="90" r="14" fill="#fff"/><path d="M220,90 V80 M220,90 L227,94" stroke-width="2"/>
<path d="M220,36 V16"/><path d="M220,16 L244,21 L220,28Z" fill="#FF9933" stroke-width="1.8"/><rect x="198" y="150" width="44" height="66" rx="22" fill="#1E3A8A"/>
<rect x="190" y="122" width="60" height="20" rx="5" fill="#fff"/><text x="220" y="136" text-anchor="middle" font-family="Segoe UI,Arial" font-weight="800" font-size="8" fill="#1E3A8A" stroke="none">GREEN VALLEY SCHOOL</text>
${[36, 404].map((x) => `<rect x="${x - 4}" y="178" width="8" height="40" fill="#8B5A2B"/><circle cx="${x}" cy="158" r="30" fill="#3FA55B"/><circle cx="${x - 16}" cy="174" r="20" fill="#4DB968"/>`).join("")}
${[[120, 0], [158, 1], [282, 2], [320, 3]].map(([x, k]) => `<g transform="translate(${x} ${k % 2 ? 290 : 284}) scale(.62)"><rect x="-13" y="-34" width="10" height="32" rx="4" fill="#334155"/><rect x="3" y="-34" width="10" height="32" rx="4" fill="#334155"/><path d="M-18,-36 L18,-36 L16,-72 Q0,-80 -16,-72Z" fill="#fff"/><path d="M-16,-72 L0,-56 L16,-72" fill="none" stroke="#E11D48" stroke-width="3.4"/><circle cy="-92" r="19" fill="${["#F6C9A0", "#E8AE80", "#D99A6C", "#F2BD93"][k]}"/><path d="M-19,-94 C-20,-116 20,-116 19,-94 C10,-104 -8,-104 -19,-94Z" fill="#241A18"/><circle cx="-7" cy="-91" r="2.4" fill="#1E293B" stroke="none"/><circle cx="7" cy="-91" r="2.4" fill="#1E293B" stroke="none"/><path d="M-7,-83 Q0,-76 7,-83" fill="#fff" stroke-width="1.8"/></g>`).join("")}
</g></svg>`;
}
const crest = (w = 30) => `<svg viewBox="-50 -56 100 116" width="${w}" height="${w * 1.15}"><path d="M0,-52 L44,-38 V8 Q44,40 0,56 Q-44,40 -44,8 V-38Z" fill="#1E3A8A" stroke="#1E293B" stroke-width="3"/><path d="M-26,-6 Q-13,-14 0,-6 Q13,-14 26,-6 V20 Q13,12 0,20 Q-13,12 -26,20Z" fill="#FFD23F" stroke="#1E293B" stroke-width="2.4"/><text y="44" text-anchor="middle" font-family="Segoe UI,Arial" font-weight="800" font-size="16" fill="#fff">GVS</text></svg>`;

// ------------------------------------------------------------------ minimal PDF writer (text + rects, ASCII only)
function makePdf(ops) {
  const esc = (s) => String(s).replace(/[^\x20-\x7E]/g, "").replace(/([\\()])/g, "\\$1");
  let c = "";
  const col = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v / 255).toFixed(3)).join(" "); };
  for (const o of ops) {
    if (o.t === "rect") c += `${col(o.c)} rg ${o.x} ${842 - o.y - o.h} ${o.w} ${o.h} re f\n`;
    else if (o.t === "line") c += `${col(o.c || "#cbd5e1")} RG 1 w ${o.x} ${842 - o.y} m ${o.x2} ${842 - o.y} l S\n`;
    else c += `BT ${col(o.c || "#0f172a")} rg /${o.b ? "F2" : "F1"} ${o.s || 12} Tf ${o.x} ${842 - o.y} Td (${esc(o.str)}) Tj ET\n`;
  }
  const objs = ["<</Type/Catalog/Pages 2 0 R>>", "<</Type/Pages/Kids[3 0 R]/Count 1>>",
    "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R/F2 6 0 R>>>>>>",
    `<</Length ${c.length}>>\nstream\n${c}endstream`, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>", "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold>>"];
  let out = "%PDF-1.4\n"; const off = [];
  objs.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.map((n) => String(n).padStart(10, "0") + " 00000 n \n").join("") + `trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
  return new Blob([out], {type: "application/pdf"});
}
function download(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
const T = (x, y, str, s = 12, b = 0, c) => ({t: "text", x, y, str, s, b, c});
function receiptPdf(st) {
  const ref = "4318 7720 " + (5000 + st.id);
  download(makePdf([
    {t: "rect", x: 0, y: 0, w: 595, h: 110, c: "#1e3a8a"}, T(40, 55, "GREEN VALLEY SCHOOL", 24, 1, "#ffffff"), T(40, 82, "Fee Receipt  |  SAMPLE DEMO", 13, 0, "#dbe4ff"),
    T(40, 160, "Receipt No: GVS-R-" + (9000 + st.id), 14, 1), T(40, 185, "Date: " + new Date().toLocaleDateString("en-IN"), 12),
    {t: "line", x: 40, x2: 555, y: 205}, T(40, 235, "Student", 12, 0, "#64748b"), T(200, 235, st.name + "  (Class " + st.cls + ")", 14, 1),
    T(40, 265, "Fee", 12, 0, "#64748b"), T(200, 265, "Monthly Tuition Fee - November", 14, 1), T(40, 295, "Amount Paid", 12, 0, "#64748b"), T(200, 295, "Rs. 3,500", 20, 1, "#16a34a"),
    T(40, 330, "UPI Ref. No.", 12, 0, "#64748b"), T(200, 330, ref, 14, 1), T(40, 360, "Status", 12, 0, "#64748b"), T(200, 360, "PAID - SUCCESS", 14, 1, "#16a34a"),
    {t: "line", x: 40, x2: 555, y: 395}, T(40, 430, "Thank you! This is a sample receipt generated by the Brandzivio demo.", 11, 0, "#64748b"), T(40, 448, "No real payment was made. Do not enter real personal or payment details.", 11, 0, "#64748b"),
  ]), "Digital_Receipt.pdf");
}
function reportPdf(st) {
  const ops = [{t: "rect", x: 0, y: 0, w: 595, h: 110, c: "#1e3a8a"}, T(40, 55, "GREEN VALLEY SCHOOL", 24, 1, "#ffffff"), T(40, 82, "Annual Report Card 2026  |  SAMPLE DEMO", 13, 0, "#dbe4ff"),
    T(40, 150, st.name, 20, 1), T(40, 174, "Class " + st.cls + "   |   Roll No. " + st.id, 12, 0, "#64748b"), {t: "rect", x: 40, y: 200, w: 515, h: 26, c: "#eef2ff"},
    T(50, 218, "SUBJECT", 11, 1, "#64748b"), T(330, 218, "MARKS", 11, 1, "#64748b"), T(450, 218, "GRADE", 11, 1, "#64748b")];
  st.marks.forEach((m, i) => { const y = 250 + i * 30; ops.push(T(50, y, SUBJ[i], 13, 0), T(330, y, m + " / 100", 13, 1), T(450, y, m >= 90 ? "A1" : m >= 80 ? "A2" : "B1", 13, 1, "#16a34a"), {t: "line", x: 40, x2: 555, y: y + 10, c: "#eef0f4"}); });
  const tot = st.marks.reduce((a, b) => a + b, 0);
  ops.push(T(40, 440, "Total: " + tot + " / 500", 14, 1), T(40, 470, "Percentage: " + avg(st.marks) + "%", 22, 1, "#16a34a"), T(40, 500, "Class Rank: #" + st.rank, 16, 1, "#b45309"), T(40, 540, "Result: PASS", 14, 1, "#16a34a"),
    T(40, 600, "Sample report card generated by the Brandzivio demo. All names and marks are made up.", 11, 0, "#64748b"));
  download(makePdf(ops), "Report_Card_" + avg(st.marks) + "pct.pdf");
}

// ------------------------------------------------------------------ messages / parent phone
function pushMsg(m) {
  S.msgs.push({time: nowT(), ...m}); S.unread++; save(); renderPhone(); toast(m);
}
function toast(m) {
  const box = $("#toast"); if (!box) return;
  const d = document.createElement("div"); d.className = "tn";
  d.innerHTML = `<div class="ic">💬</div><div><b>${m.title || "Green Valley School"}</b><div>${m.text.replace(/\n/g, "<br>")}</div></div>`;
  box.appendChild(d); setTimeout(() => d.remove(), 5200);
}
function renderPhone() {
  const chat = $("#phone .chat"), cnt = $("#phoneBtn b");
  if (cnt) cnt.textContent = S.unread;
  if (!chat) return;
  if (!S.msgs.length) { chat.innerHTML = `<div class="empty">📱 Yeh <b>parent ka phone</b> hai.<br>Form bharo, fees ka reminder bhejo ya absent mark karo — message yahin aayega.</div>`; return; }
  chat.innerHTML = `<div class="day">TODAY</div>` + S.msgs.map((m, i) => `<div class="bub">${m.text.replace(/\n/g, "<br>")}${m.doc ? `<div class="doc" data-doc="${i}"><em>PDF</em><div><b>${m.doc}</b><br><small style="color:#667781">1 page · PDF</small></div></div>` : ""}<div class="t">${m.time} <i>✓✓</i></div>${m.pay ? `<div class="b" data-pay="${m.pay}">↗ Pay via UPI</div>` : ""}</div>`).join("");
  chat.scrollTop = chat.scrollHeight;
  $$("[data-pay]", chat).forEach((b) => b.onclick = () => openUpi(+b.dataset.pay));
  $$("[data-doc]", chat).forEach((b) => b.onclick = () => { const m = S.msgs[+b.dataset.doc]; const st = S.students.find((s) => s.id === m.sid); if (m.doc.startsWith("Digital")) receiptPdf(st); });
}
function openUpi(id) {
  const st = S.students.find((s) => s.id === id); if (!st) return;
  const md = $("#modal"); md.classList.add("open");
  if (st.paid) { md.innerHTML = `<div class="m"><div class="upi-rows" style="padding:26px"><b>Fees pehle hi jama hai ✓</b><br><br><button class="btn s" onclick="closeModal()">Close</button></div></div>`; return; }
  md.innerHTML = `<div class="m"><div class="upi-top"><div style="font-weight:700;opacity:.9">UPI Payment (Demo)</div><div class="amt" style="margin:14px 0 4px">₹3,500</div><div>Green Valley School · ${st.name}</div></div><div class="upi-rows"><div><span>Mode</span><b>UPI (sample)</b></div><div><span>Note</span><b>Asli payment nahi hoga</b></div></div><div style="padding:6px 22px 22px"><button class="btn g" style="width:100%" id="payGo">Pay ₹3,500</button></div></div>`;
  $("#payGo").onclick = () => {
    md.innerHTML = `<div class="m"><div class="upi-top"><div class="ck">✓</div><div style="font-size:22px;font-weight:800">Payment Successful</div><div class="amt">₹3,500</div><div>Paid to Green Valley School</div></div><div class="upi-rows"><div><span>UPI Ref. No.</span><b>4318 7720 ${5000 + id}</b></div><div><span>Date & Time</span><b>${new Date().toLocaleDateString("en-IN")} · ${nowT()}</b></div><div><span>Status</span><b style="color:#16a34a">✓ Success</b></div></div><div style="padding:6px 22px 22px"><button class="btn" style="width:100%" onclick="closeModal()">Done</button></div></div>`;
    st.paid = true; save();
    setTimeout(() => { pushMsg({text: `<b style="color:#128c4a">✓ Payment received</b> — ₹3,500<br>Thank you! 🙏`, sid: id}); setTimeout(() => pushMsg({text: "Aapki receipt:", doc: "Digital_Receipt.pdf", sid: id}), 500); if (window.onPaid) window.onPaid(); }, 900);
  };
}
function closeModal() { $("#modal").classList.remove("open"); }

function chrome(active) {
  document.body.insertAdjacentHTML("afterbegin", `<div class="sample">🧪 Sample demo · Green Valley School — saara data nakli hai. Apni asli personal ya payment details na daalein. · by <b>Brandzivio</b></div>
<header class="nav"><div class="in"><a class="logo" href="index.html">${crest(26)} Green Valley School</a><nav>${NAV.map(([h, n]) => `<a href="${h}" class="${h === active ? "on" : ""}">${n}</a>`).join("")}</nav></div></header>`);
  document.body.insertAdjacentHTML("beforeend", `<footer>Green Valley School (sample demo) · Smart school system by <b>Brandzivio</b> · ${CONTACT.insta} · <a href="${CONTACT.site}" target="_blank"><u>brandzivio.com</u></a> · <button class="btn s o" onclick="resetDemo()">↺ Demo reset</button></footer>
<div id="toast"></div><div id="modal"></div>
<button id="phoneBtn">📱 Parent ka phone <b>0</b></button>
<div id="phone"><div class="scr"><div class="hd"><div class="c">${crest(22)}</div><div><b>Green Valley School <span style="color:#25d366">✔</span></b><small>Business Account</small></div></div><div class="chat"></div></div></div>`);
  const ph = $("#phone");
  $("#phoneBtn").onclick = () => { ph.classList.toggle("open"); if (ph.classList.contains("open")) { S.unread = 0; save(); renderPhone(); } };
  $("#modal").onclick = (e) => { if (e.target.id === "modal") closeModal(); };
  window.addEventListener("storage", () => { load(); renderPhone(); if (window.onSync) window.onSync(); });
  renderPhone();
  if (S.unread && S.msgs.length) {}
}
function resetDemo() { if (confirm("Demo ka saara data reset karein?")) { localStorage.removeItem(KEY); sessionStorage.clear(); location.href = "index.html"; } }
function gate(role, user, pass, init) {
  if (sessionStorage.getItem("gvs_" + role)) return init();
  const w = $(".wrap");
  w.innerHTML = `<div class="gate card"><h2>${role === "teacher" ? "Teacher" : "School Admin"} Login</h2><p class="sub">Demo login — neeche likha hai</p><label>Username</label><input id="u" value="" placeholder="${user}"><label>Password</label><input id="p" type="password" placeholder="${pass}"><p class="note" style="margin-top:10px">Demo ke liye: <b>${user}</b> / <b>${pass}</b></p><br><button class="btn" id="go" style="width:100%">Login</button><p id="er" class="note" style="color:#e11d48;margin-top:8px"></p></div>`;
  $("#go").onclick = () => { if ($("#u").value.trim() === user && $("#p").value === pass) { sessionStorage.setItem("gvs_" + role, "1"); location.reload(); } else $("#er").textContent = "Galat username ya password (demo login upar likha hai)."; };
  $("#p").onkeydown = (e) => { if (e.key === "Enter") $("#go").click(); };
}
