import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import * as components from "m3-web-kit/react";
import type { M3Snackbar } from "m3-web-kit";
import "m3-web-kit/theme.css";

const { M3Button, M3DatePicker, M3FilledTextField, M3ScrollField, MdFilledButton } = components;

function App() {
  const [selected, setSelected] = useState(false);
  const notice = useRef<M3Snackbar>(null);
  return (
    <form>
      <M3Button toggle selected={selected} onChange={event => setSelected(event.detail.selected)}>
        Favorite
      </M3Button>
      <output>{String(selected)}</output>
      <M3FilledTextField name="email" label="Email" value="a@b.com" />
      <M3DatePicker name="date" label="Date" value="2026-12-23"
        onChange={event => notice.current?.show(event.detail.value)} />
      <M3ScrollField options={["A", "B"]} value="A" />
      <MdFilledButton type="button" onClick={() => notice.current?.show("Saved")}>
        Save
      </MdFilledButton>
      <components.M3Snackbar ref={notice} dismissible />
    </form>
  );
}

export function mount() {
  document.body.replaceChildren();
  createRoot(document.body).render(<App />);
  return Object.keys(components);
}
