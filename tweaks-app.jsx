/* Tweaks app for 橙富銀行 防詐流程 — icon swapping */
const { useState, useEffect } = React;

const ICO_DEFAULTS = /*EDITMODE-BEGIN*/{
  "ico-track": "eye",
  "ico-set": "gear",
  "ico-guard": "goldfish",
  "ico-phone": "phone-off",
  "ico-list": "users",
  "ico-elder": "shield-user",
  "ico-edu": "book"
}/*EDITMODE-END*/;

const ALL_ICONS = Object.keys(window.GL_ICONS).concat(Object.keys(window.GL_IMG_ICONS || {}));
const SLOT_IDS = Object.keys(window.GL_SLOTS);

function Glyph({ name, size }) {
  if (window.GL_IMG_ICONS && window.GL_IMG_ICONS[name]) {
    return (
      <img src={window.GL_IMG_ICONS[name]} alt=""
        style={{ width: size + 2, height: size + 2, objectFit: "contain", display: "block" }} />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      dangerouslySetInnerHTML={{ __html: window.GL_ICONS[name] || "" }} />
  );
}

function App() {
  const [t, setTweak] = useTweaks(ICO_DEFAULTS);
  const [active, setActive] = useState(SLOT_IDS[0]);

  // push icon choices to the live DOM whenever they change
  useEffect(() => { window.applyGLIcons(t); }, [t]);

  const activeMeta = window.GL_SLOTS[active];

  return (
    <TweaksPanel>
      <TweakSection label="替換圖示" />
      <div style={{ fontSize: 11.5, color: "#8a8f98", lineHeight: 1.5, padding: "0 2px 10px" }}>
        先選一個功能，再從下方圖庫挑選圖示。變更即時套用、自動保存。
      </div>

      {/* slot chips */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 14 }}>
        {SLOT_IDS.map((id) => {
          const on = id === active;
          return (
            <button key={id} onClick={() => setActive(id)}
              style={{
                display: "flex", alignItems: "center", gap: 8, cursor: "pointer",
                padding: "8px 9px", borderRadius: 10, textAlign: "left",
                border: on ? "1.5px solid #2A6FDB" : "1.5px solid #e6e6e9",
                background: on ? "#eef4ff" : "#fff",
                color: "#1a1a1a", fontFamily: "inherit",
              }}>
              <span style={{
                width: 26, height: 26, borderRadius: 7, flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "#f1f3f6", color: "#2A6FDB",
              }}>
                <Glyph name={t[id]} size={17} />
              </span>
              <span style={{ fontSize: 11.5, fontWeight: 600, lineHeight: 1.2 }}>
                {window.GL_SLOTS[id].label}
              </span>
            </button>
          );
        })}
      </div>

      <TweakSection label={"圖庫 · " + activeMeta.label} />

      {/* icon grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 7 }}>
        {ALL_ICONS.map((name) => {
          const on = t[active] === name;
          return (
            <button key={name} title={name} onClick={() => setTweak(active, name)}
              style={{
                aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center",
                borderRadius: 9, cursor: "pointer",
                border: on ? "1.5px solid #2A6FDB" : "1.5px solid #e6e6e9",
                background: on ? "#eef4ff" : "#fff",
                color: on ? "#2A6FDB" : "#444",
              }}>
              <Glyph name={name} size={20} />
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 12 }}>
        <TweakButton label="全部還原預設"
          onClick={() => SLOT_IDS.forEach((id) => setTweak(id, window.GL_SLOTS[id].def))} />
      </div>
    </TweaksPanel>
  );
}

// apply icons immediately on load (EDITMODE block already holds saved values)
window.applyGLIcons(ICO_DEFAULTS);

ReactDOM.createRoot(document.getElementById("tweak-root")).render(<App />);
