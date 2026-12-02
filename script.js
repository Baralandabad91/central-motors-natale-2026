/* =====================================================
   CONFIGURAZIONE — modifica solo questo blocco
   ===================================================== */
const CONFIG = {
  // ID del file su Google Drive.
  // Dal link https://drive.google.com/file/d/ABC123xyz/view l'ID è "ABC123xyz".
  driveFileId: "INSERISCI_QUI_ID_FILE_DRIVE",

  // Nome del file proposto al download
  fileName: "Central-Motors-Natale-2026.mp4"
};

/* ===================================================== */
(function () {
  "use strict";

  const hasId = CONFIG.driveFileId && !CONFIG.driveFileId.startsWith("INSERISCI");
  const id = hasId ? encodeURIComponent(CONFIG.driveFileId) : "";
  const downloadUrl = hasId ? "https://drive.google.com/uc?export=download&id=" + id : "#";
  const previewUrl = hasId ? "https://drive.google.com/file/d/" + id + "/preview" : "";

  /* Avvio animazioni: appena lo sfondo è pronto (o dopo 1,5 s al massimo) */
  const root = document.documentElement;
  const bg = document.getElementById("bg");
  let started = false;
  function start() { if (!started) { started = true; root.classList.add("ready"); } }
  if (bg.complete && bg.naturalWidth) start();
  else { bg.addEventListener("load", start); bg.addEventListener("error", start); }
  setTimeout(start, 1500);

  /* Download */
  const btn = document.getElementById("download");
  btn.href = downloadUrl;
  btn.setAttribute("download", CONFIG.fileName);
  if (!hasId) {
    btn.classList.add("is-disabled");
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      console.warn("Central Motors: imposta driveFileId in script.js per attivare il download.");
    });
  }

  /* Riproduzione: l'anteprima di Drive sostituisce la miniatura nella stessa cornice */
  const video = document.getElementById("video");
  const thumb = video.querySelector(".thumb");
  thumb.addEventListener("error", function () { thumb.hidden = true; });

  video.addEventListener("click", function () {
    if (!hasId) { console.warn("Central Motors: imposta driveFileId in script.js per riprodurre il video."); return; }
    if (video.classList.contains("is-playing")) return;
    const frame = document.createElement("iframe");
    frame.src = previewUrl;
    frame.allow = "autoplay; fullscreen";
    frame.allowFullscreen = true;
    frame.title = "Video di Natale 2026";
    video.replaceChildren(frame);
    video.classList.add("is-playing");
    video.removeAttribute("aria-label");
  });
})();
