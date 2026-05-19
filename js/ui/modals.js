import { byId } from "../utils/dom.js";
import { t } from "../utils/i18n.js";

export function openModal(title, bodyHtml) {
  const root = byId("modalRoot");
  if (!root) return;

  root.innerHTML = `
    <div class="modal-backdrop" data-close-modal="1">
      <div class="modal">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="btn btn-ghost" type="button" data-close-modal="1">${t("close")}</button>
        </div>
        <div class="modal-body">
          ${bodyHtml}
        </div>
        <div class="modal-footer">
          <span class="muted small">${t("modalTip")}</span>
          <button class="btn btn-ghost" type="button" data-close-modal="1">${t("done")}</button>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll("[data-close-modal='1']").forEach((el) => {
    el.addEventListener("click", closeModal);
  });
}

export function closeModal() {
  const root = byId("modalRoot");
  if (root) root.innerHTML = "";
}

export function initModalSystem() {
  const settingsBtn = byId("settingsBtn");
  if (!settingsBtn) return;

  settingsBtn.addEventListener("click", () => {
    openModal(
      t("helpTitle"),
      `
        <p>${t("helpMove")}</p>
        <p><strong>${t("local")}:</strong> ${t("helpLocal").replace("Lokal: ", "").replace("Local: ", "")}</p>
        <p><strong>${t("ai")}:</strong> ${t("helpAI").replace("VS AI: ", "")}</p>
        <p><strong>${t("training")}:</strong> ${t("helpTraining").replace("Latihan: ", "").replace("Training: ", "")}</p>
      `
    );
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.addEventListener("click", (e) => {
    const backdrop = e.target.closest?.("[data-close-modal='1']");
    if (backdrop) closeModal();
  });
}
