(() => {
  const installButton = document.getElementById("installAppButton");
  let deferredPrompt = null;

  function updateSettingsStatus() {
    const statusText = document.getElementById("pwaStatusText");
    const statusDetail = document.getElementById("pwaStatusDetail");
    const settingsInstallButton = document.querySelector("[data-pwa-install]");

    if (!statusText || !statusDetail) return;

    if (window.matchMedia("(display-mode: standalone)").matches) {
      statusText.textContent = "Aplikasi sudah terpasang";
      statusDetail.textContent = navigator.onLine
        ? "Tersambung. Perangkat ini dapat membuka aplikasi secara mandiri."
        : "Mode offline aktif. Progres lokal tetap dapat digunakan.";
    } else if (location.protocol === "file:") {
      statusText.textContent = "Aplikasi Android siap digunakan";
      statusDetail.textContent = "Game dan progres tersimpan di perangkat; aplikasi dapat dibuka tanpa internet.";
    } else if (navigator.onLine) {
      statusText.textContent = "Siap digunakan sebagai aplikasi";
      statusDetail.textContent = "Gunakan tombol Pasang aplikasi saat tersedia.";
    } else {
      statusText.textContent = "Berjalan dalam mode offline";
      statusDetail.textContent = "Berkas aplikasi utama tersedia dari cache perangkat.";
    }

    if (settingsInstallButton) {
      settingsInstallButton.hidden = !deferredPrompt;
    }
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredPrompt = event;
    if (installButton) installButton.hidden = false;
    updateSettingsStatus();
  });

  if (installButton) {
    installButton.addEventListener("click", async () => {
      if (!deferredPrompt) {
        if (typeof showToast === "function") {
          showToast("Aplikasi sudah terpasang atau browser belum menyediakan tombol pasang.");
        }
        return;
      }
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installButton.hidden = true;
      updateSettingsStatus();
    });
  }

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    if (installButton) installButton.hidden = true;
    updateSettingsStatus();
  });

  window.addEventListener("online", updateSettingsStatus);
  window.addEventListener("offline", updateSettingsStatus);

  const settingsObserver = new MutationObserver(() => updateSettingsStatus());
  settingsObserver.observe(document.documentElement, { childList: true, subtree: true });

  const supportsServiceWorker = "serviceWorker" in navigator
    && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1");

  if (supportsServiceWorker) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js")
        .then(registration => {
          registration.addEventListener("updatefound", () => {
            const worker = registration.installing;
            if (!worker) return;
            worker.addEventListener("statechange", () => {
              if (worker.state === "activated" && typeof showToast === "function") {
                showToast("Versi aplikasi terbaru sudah siap.");
              }
            });
          });
          updateSettingsStatus();
        })
        .catch(() => {
          if (document.getElementById("pwaStatusText")) {
            document.getElementById("pwaStatusText").textContent = "PWA belum aktif";
            document.getElementById("pwaStatusDetail").textContent = "Buka aplikasi melalui HTTPS atau localhost.";
          }
        });
    });
  }

  updateSettingsStatus();
})();
