import { html, type TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { WalletActionCard, opColor } from "./action-base";
import { singleton } from "../core/discovery";
import { listAccounts, listCategories, type AccountInfo } from "../core/accounts";
import { categorySelect } from "../core/ui";
import { formatDate, formatMoney, toNumber } from "../core/format";
import { COLOR, PAYMENT_TYPES, SERVICE } from "../const";
import type { WalletCategory, WalletRecord } from "../types";

type Mode = "add" | "edit" | "delete";

/**
 * A1 · Records — `add_record` / `update_record` / `delete_record`.
 * Delete picks a record from `…_last_records`, warns about the reference
 * pre-check + bank-synced restriction, and exposes the optional `force` toggle.
 */
@customElement("wallet-records-action-card")
export class WalletRecordsActionCard extends WalletActionCard {
  @state() private _mode: Mode = "add";
  @state() private _amount = "";
  @state() private _kind: "expense" | "income" = "expense";
  @state() private _accountId: string | null = null;
  @state() private _categoryId: string | null = null;
  @state() private _payment = "cash";
  @state() private _note = "";
  @state() private _labelsRaw = "";
  @state() private _recordId: string | null = null;
  @state() private _force = false;

  protected defaultTitle(): string {
    return this.localize("records.title");
  }

  protected override trackGood(): boolean {
    return this.hass ? listAccounts(this.hass).length > 0 : false;
  }

  private service(): string {
    return this._mode === "add"
      ? SERVICE.addRecord
      : this._mode === "edit"
        ? SERVICE.updateRecord
        : SERVICE.deleteRecord;
  }

  protected renderContent(): TemplateResult {
    const accounts = this.hass ? listAccounts(this.hass) : [];
    const categories = this.hass ? listCategories(this.hass) : [];
    return this.wrap(html`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(this.service()))}
        ${this.segmented<Mode>(
          [
            ["add", "operation.add"],
            ["edit", "operation.edit"],
            ["delete", "operation.delete"],
          ],
          this._mode,
          (m) => (this._mode = m),
        )}
        ${this._mode === "delete"
          ? this.deleteForm()
          : this.editForm(accounts, categories)}
      </div>
    `);
  }

  private editForm(
    accounts: AccountInfo[],
    categories: WalletCategory[],
  ): TemplateResult {
    const acct = accounts.find((a) => a.id === this._accountId);
    const amountNum = this.signedAmount();
    const currency = acct?.currency;
    const kind = this.localize(`record_type.${this._kind}`);
    const canSubmit =
      this._mode === "edit"
        ? !!this._recordId
        : !!this._accountId && !!acct && !acct.bankSynced && amountNum !== 0;

    return html`
      <div class="stack">
        <div
          style="background:var(--w-chip);border-radius:12px;padding:14px"
        >
          <span class="caption caption-up">${currency
            ? this.localize("records.kind_currency", { kind, currency })
            : kind}</span>
          <div
            class="big-value ${this._kind === "expense" ? "expense" : "income"}"
            style="font-size:26px"
          >
            ${formatMoney(this.hass, amountNum, currency, { signed: true })}
          </div>
        </div>

        <div class="segmented">
          ${(["expense", "income"] as const).map(
            (k) => html`<button
              class=${this._kind === k ? "active" : ""}
              @click=${() => (this._kind = k)}
            >
              ${this.localize(`record_type.${k}`)}
            </button>`,
          )}
        </div>

        <div class="field">
          <label>${this.localize("field.amount")}</label>
          <input
            type="number"
            step="0.01"
            min="0"
            .value=${this._amount}
            @input=${(e: Event) => (this._amount = (e.target as HTMLInputElement).value)}
            placeholder="0.00"
          />
        </div>

        ${this._mode === "edit"
          ? html`<div class="field">
              <label>${this.localize("records.id_from_last_records")}</label>
              <input
                .value=${this._recordId ?? ""}
                @input=${(e: Event) =>
                  (this._recordId = (e.target as HTMLInputElement).value || null)}
                placeholder=${this.localize("records.id_placeholder")}
              />
            </div>`
          : this.accountPicker(accounts)}

        <div class="field">
          <label>${this.localize("field.category")}</label>
          ${categorySelect(this.hass, categories, this._categoryId, (id) => (this._categoryId = id))}
        </div>

        <div class="field">
          <label>${this.localize("records.payment_type")}</label>
          <select
            .value=${this._payment}
            @change=${(e: Event) => (this._payment = (e.target as HTMLSelectElement).value)}
          >
            ${PAYMENT_TYPES.map((p) =>
              html`<option value=${p}>${this.localize(`payment_type.${p}`)}</option>`,
            )}
          </select>
        </div>

        <div class="field">
          <label>${this.localize("records.label_ids")}</label>
          <input
            .value=${this._labelsRaw}
            @input=${(e: Event) => (this._labelsRaw = (e.target as HTMLInputElement).value)}
            placeholder=${this.localize("records.label_ids_placeholder")}
          />
        </div>

        <div class="field">
          <label>${this.localize("field.note")}</label>
          <input
            .value=${this._note}
            @input=${(e: Event) => (this._note = (e.target as HTMLInputElement).value)}
          />
        </div>

        ${acct?.bankSynced
          ? html`<div class="footnote" style="color:${COLOR.expense}">
              ${this.localize("records.bank_synced", { account: acct.name })}
            </div>`
          : ""}
        ${this.primaryButton(
          this.localize(this._mode === "add" ? "records.add" : "records.save"),
          opColor(this._mode === "add" ? "create" : "patch"),
          () => this.submitEdit(acct),
          !canSubmit,
        )}
      </div>
    `;
  }

  private accountPicker(accounts: AccountInfo[]): TemplateResult {
    return html`
      <div class="field">
        <label>${this.localize("field.account")}</label>
        <div class="stack" style="gap:6px">
          ${accounts.map((a) => {
            const on = this._accountId === a.id;
            return html`<button
              class="pill"
              style="width:100%;justify-content:space-between;${on
                ? `border-color:${COLOR.transfer}`
                : ""};${a.bankSynced ? "opacity:.55" : ""}"
              @click=${() => !a.bankSynced && (this._accountId = a.id)}
            >
              <span>${a.name}${a.bankSynced ? html` · ${this.localize("account.read_only")}` : ""}</span>
              ${on ? html`<ha-icon icon="mdi:check" style="--mdc-icon-size:16px"></ha-icon>` : ""}
            </button>`;
          })}
        </div>
      </div>
    `;
  }

  private deleteForm(): TemplateResult {
    const lr = this.hass ? singleton.lastRecords(this.hass) : undefined;
    const records = (lr?.attributes.records as WalletRecord[]) ?? [];
    if (!records.length) {
      return html`<div class="state-empty">
        <ha-icon icon="mdi:receipt-text-outline"></ha-icon>
        <div>${this.localize("records.none_to_delete")}</div>
      </div>`;
    }
    const selected = records.find((r) => r.id === this._recordId);
    return html`
      <div class="stack">
        <div class="field">
          <label>${this.localize("records.pick")}</label>
          <div class="stack" style="gap:6px">
            ${records.map((r) => {
              const on = this._recordId === r.id;
              const amount = toNumber(r.amount) ?? 0;
              return html`<button
                class="pill"
                style="width:100%;justify-content:space-between;${on
                  ? `border-color:${COLOR.expense}`
                  : ""}"
                @click=${() => (this._recordId = on ? null : r.id)}
              >
                <span class="ellipsis"
                  >${r.category ?? this.localize("records.record")} · ${r.account ?? ""} ·
                  ${formatDate(this.hass, r.date)}</span
                >
                <span class=${amount < 0 ? "expense" : "income"}
                  >${formatMoney(this.hass, amount, undefined, { signed: true })}</span
                >
              </button>`;
            })}
          </div>
        </div>
        ${selected
          ? html`<div class="dashed" style="text-align:left">
              <strong>${this.localize("records.reference_precheck")}</strong>
              ${this.localize("records.delete_restriction")}
            </div>`
          : ""}
        <label class="row" style="gap:8px;cursor:pointer">
          <input
            type="checkbox"
            .checked=${this._force}
            @change=${(e: Event) => (this._force = (e.target as HTMLInputElement).checked)}
          />
          <span class="label">${this.localize("records.force_delete")}</span>
        </label>
        ${this.primaryButton(
          this.localize("records.delete"),
          opColor("delete"),
          () => this.submitDelete(),
          !this._recordId,
        )}
      </div>
    `;
  }

  private signedAmount(): number {
    const abs = Math.abs(toNumber(this._amount) ?? 0);
    return this._kind === "expense" ? -abs : abs;
  }

  private labelIds(): string[] {
    return this._labelsRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  private submitEdit(acct?: AccountInfo): void {
    const amount = this.signedAmount();
    if (this._mode === "add") {
      if (!acct || acct.bankSynced || !amount) return;
      const data: Record<string, unknown> = {
        account_id: acct.id,
        amount,
        payment_type: this._payment,
      };
      if (this._categoryId) data.category_id = this._categoryId;
      if (this._note) data.note = this._note;
      if (this.labelIds().length) data.label_ids = this.labelIds();
      this.call(SERVICE.addRecord, data, "records.added");
    } else {
      if (!this._recordId) return;
      const data: Record<string, unknown> = { record_id: this._recordId };
      if (this._amount) data.amount = amount;
      if (this._categoryId) data.category_id = this._categoryId;
      if (this._note) data.note = this._note;
      if (this._payment) data.payment_type = this._payment;
      if (this.labelIds().length) data.label_ids = this.labelIds();
      this.call(SERVICE.updateRecord, data, "records.updated");
    }
  }

  private submitDelete(): void {
    if (!this._recordId) return;
    const data: Record<string, unknown> = { record_id: this._recordId };
    if (this._force) data.force = true;
    this.call(SERVICE.deleteRecord, data, "records.deleted");
  }

  public override getCardSize(): number {
    return 9;
  }
}
