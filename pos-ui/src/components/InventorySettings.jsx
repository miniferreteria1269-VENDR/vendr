import { useLang } from "../LanguageContext";
import { btnSecondary } from "../uiStyles";

export default function InventorySettings({ settings, onChange, saving, ready }) {
  const { t } = useLang();
  return <div className="integrity-settings">
    <h2>{t("integrity_settings")}</h2>
    <p>{t("integrity_settings_help")}</p>
    {["block_negative_stock", "verify_intakes"].map(key =>
      <label key={key} className="integrity-setting">
        <input type="checkbox" checked={settings[key]} disabled={saving || !ready}
          onChange={e => onChange({...settings, [key]: e.target.checked})}/>
        <span><strong>{t(`integrity_${key}`)}</strong><small>{t(`integrity_${key}_help`)}</small></span>
      </label>
    )}
    {!ready && <p>{t("integrity_settings_online")}</p>}
    <button type="button" style={btnSecondary} disabled={saving} onClick={() => onChange(null)}>{t("integrity_refresh_settings")}</button>
  </div>;
}
