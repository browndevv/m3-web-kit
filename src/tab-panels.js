import "@material/web/tabs/tabs.js";
import "@material/web/tabs/primary-tab.js";
import "@material/web/tabs/secondary-tab.js";
import { register } from "./shared.js";

let nextId = 0;

/** Keep Material Web tabs and their light-DOM panels in the same ARIA scope. */
export class M3TabPanels extends (globalThis.HTMLElement ?? class {}) {
  connectedCallback() {
    this.style.display ||= "block";
    this.observer = new MutationObserver(() => this.sync());
    this.observer.observe(this, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["active"],
    });
    this.sync();
  }
  disconnectedCallback() {
    this.observer.disconnect();
  }
  sync() {
    const tabs = this.querySelector(":scope > md-tabs");
    if (!tabs) return;
    tabs.setAttribute("role", "tablist");
    const panels = [...this.children].filter(child => child !== tabs);
    const controls = [...tabs.children].filter(tab =>
      tab.matches("md-primary-tab, md-secondary-tab")
    );
    const active = controls.find(tab => tab.active) || controls[0];
    controls.forEach((tab, index) => {
      const panel = panels[index];
      if (!panel) {
        tab.removeAttribute("aria-controls");
        return;
      }
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(tab === active));
      tab.id ||= "m3-tab-" + ++nextId;
      panel.id ||= "m3-panel-" + ++nextId;
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("aria-labelledby", tab.id);
      panel.setAttribute("role", "tabpanel");
      if (!panel.hasAttribute("tabindex")) panel.tabIndex = 0;
      if (tab !== active && panel.contains(this.ownerDocument.activeElement)) active.focus();
      panel.hidden = tab !== active;
    });
    for (const panel of panels.slice(controls.length)) panel.hidden = true;
  }
}
register("m3-tab-panels", M3TabPanels);
