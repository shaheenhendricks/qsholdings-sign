// QS Holdings signing - settings
window.QS = {
  // Google Apps Script web app URL (ends in /exec). Signed documents are saved to Google Drive through it.
  api: "https://script.google.com/macros/s/AKfycbyKK_OamF1xim2qfHFeqStJUW0PodVKKVp9sRdlUM7AkFp_ZLy5O3YiyVtiKHm-GLiaZg/exec",
  company: { name: "QS Holdings", reg: "2026/749135/07", poaTel: "0748297597", email: "admin@qsholdings.co.za", tel: "021 017 2190" }
};
// Talks to Google in the background. text/plain avoids a browser pre-check that Google does not answer.
function qsApi(body) {
  return fetch(QS.api, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
}
