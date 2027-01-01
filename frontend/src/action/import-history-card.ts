import { html, type TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { WalletActionCard } from "./action-base";
import { hasService } from "../core/discovery";
import { serviceMessage } from "../core/ui";
import { DOMAIN, SERVICE } from "../const";

/**
 * A8 · Import History — `ha_wallet.import_history`. BLOCKER (§5.1): the service
 * does NOT exist at 0.1.0 (deferred to a 0.1.x point release). The card is
 * feature-gated: it renders a live button only when the service exists,
 * otherwise a disabled "coming in 0.1.x" state — never a button to a missing
 * service.
 */
@customElement("wallet-import-history-card")
export class WalletImportHistoryCard extends WalletActionCard {
  @state() private _filePath = "";

  protected defaultTitle(): string {
    return this.localize("import_history.title");
  }

  private available(): boolean {
    return this.hass ? hasService(this.hass, SERVICE.importHistory) : false;
  }

  protected renderContent(): TemplateResult {
    if (!this.available()) {
      return this.wrap(html`
        ${this.head(this.serviceCaption(SERVICE.importHistory))}
        <div class="dashed" style="text-align:left">
          <strong>${this.localize("import_history.coming")}</strong>
          ${serviceMessage(
            this.hass,
            "import_history.unavailable",
            `${DOMAIN}.${SERVICE.importHistory}`,
          )}
        </div>
      `);
    }

    return this.wrap(html`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(SERVICE.importHistory))}
        <div
          class="dashed"
          style="padding:26px;text-align:center;margin-bottom:12px"
        >
          <ha-icon icon="mdi:file-upload-outline" style="--mdc-icon-size:32px"></ha-icon>
          <div style="margin-top:8px">${this.localize("import_history.csv_path")}</div>
        </div>
        <div class="field">
          <label>${this.localize("import_history.file_path")}</label>
          <input
            .value=${this._filePath}
            placeholder="/config/wallet_export.csv"
            @input=${(e: Event) => (this._filePath = (e.target as HTMLInputElement).value)}
          />
        </div>
        <div class="footnote">
          ${this.localize("import_history.help")}
        </div>
        <button
          class="btn"
          style="background:var(--w-text);color:var(--w-surface);margin-top:12px"
          ?disabled=${!this._filePath || this._submitting}
          @click=${() =>
            this.call(SERVICE.importHistory, { file_path: this._filePath }, "import_history.started")}
        >
          ${this.localize(this._submitting ? "import_history.importing" : "import_history.import")}
        </button>
      </div>
    `);
  }
}
