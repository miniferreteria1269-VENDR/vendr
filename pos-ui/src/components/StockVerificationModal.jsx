import { useEffect, useState, useRef } from "react";
import { useLang } from "../LanguageContext";
import { prepareStockCounts } from "../inventoryIntegrity";
import { COLORS, btnPrimary, btnSecondary, input } from "../uiStyles";
import "./inventoryIntegrity.css";

export default function StockVerificationModal({ mode, items, onConfirm, onCancel, busy, conflict = false, queued = false }) {
  const { t, lang } = useLang();
  const [values, setValues] = useState({});
  const cancelRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    cancelRef.current?.focus();
    return () => previous?.focus?.();
  }, []);
  let counts;
  try { counts = prepareStockCounts(items, values, mode); } catch { counts = null; }
  return (
    <div className="integrity-overlay" onKeyDown={e => {
      if (e.key === "Escape" && !busy) { e.stopPropagation(); onCancel(); }
      if (e.key === "Tab") {
        const controls = [...e.currentTarget.querySelectorAll("button:not(:disabled), input:not(:disabled)")];
        if (!controls.length) return;
        const first = controls[0], last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }}>
      <section className="integrity-modal" role="dialog" aria-modal="true" aria-labelledby="integrity-title">
        <h2 id="integrity-title">{t(mode === "sale" ? "integrity_insufficient" : "integrity_verify_intake")}</h2>
        <p>{t(conflict ? "integrity_conflict" : mode === "sale" ? "integrity_sale_help" : "integrity_intake_help")}</p>
        {queued && <p role="alert">{t("integrity_queued_warning")}</p>}
        <div className="integrity-rows">
          {items.map(row => {
            const expected = mode === "intake" ? row.stock + row.quantity : row.stock;
            const raw = values[row.product_id] ?? "";
            const numeric = Number(raw);
            const valid = String(raw).trim() !== "" && Number.isSafeInteger(numeric) && numeric >= 0;
            return <div className="integrity-row" key={row.product_id}>
              <strong>{row.name}</strong>
              <div className="integrity-figures">
                <span>{t("stock")}: <b>{row.stock}</b></span>
                <span>{t(mode === "sale" ? "quantity" : "intake")}: <b>{row.quantity}</b></span>
                <span>{t("integrity_expected")}: <b>{mode === "sale" ? row.stock - row.quantity : expected}</b></span>
              </div>
              {row.last_stock_verified_at && <small>{t("integrity_last_verified")}: {new Date(row.last_stock_verified_at).toLocaleString(lang)}</small>}
              <label className="integrity-count">
                <span>{t(mode === "sale" ? "integrity_count_before" : "integrity_count_after")}</span>
                <input style={input} type="number" min="0" step="1" inputMode="numeric"
                  value={raw} disabled={busy} onChange={e => setValues(v => ({ ...v, [row.product_id]: e.target.value }))}/>
                {mode === "intake" && !queued && expected >= 0 && <button type="button" style={btnSecondary} disabled={busy}
                  onClick={() => setValues(v => ({...v, [row.product_id]: String(expected)}))}>{t("integrity_matches")}</button>}
              </label>
              {valid && <small style={{color: mode === "sale" && numeric < row.quantity ? COLORS.danger : COLORS.textDim}}>
                {mode === "sale" && numeric < row.quantity ? t("integrity_not_enough") :
                  `${t("stock_adjustment")}: ${numeric - expected >= 0 ? "+" : ""}${numeric - expected}${mode === "sale" ? ` · ${t("integrity_expected")}: ${numeric - row.quantity}` : ""}`}
              </small>}
            </div>;
          })}
        </div>
        <footer>
          <button type="button" ref={cancelRef} style={btnSecondary} disabled={busy} onClick={onCancel}>{t("cancel")}</button>
          <button type="button" style={btnPrimary} disabled={busy || !counts} onClick={() => onConfirm(counts)}>
            {t(busy ? "loading" : "integrity_confirm_continue")}
          </button>
        </footer>
      </section>
    </div>
  );
}
