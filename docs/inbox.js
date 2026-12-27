import { desktopMotion } from "../src/design.js";
import "./inbox.css";

const messages = [
  ["Maya Chen", "Trail plans for Saturday", "9:42", "Let's meet at the north entrance at nine. I’ll bring the map and a thermos of coffee.", "The lake loop is open again. We can take the shorter route if the weather changes."],
  ["Leo Martin", "Print proofs are ready", "9:15", "The new proofs arrived this morning. The teal ink looks great on the uncoated paper.", "Could you check the cover before I send the final files to the printer?"],
  ["Nora Patel", "Studio keys", "8:30", "I left the spare keys at the front desk.", "Ask for the blue envelope when you arrive."],
  ["Ana Silva", "A few photos from Lisbon", "Tue", "Here are the first shots from the waterfront. I’m particularly fond of the one with the yellow tram.", "I'll bring the contact sheets to our next workshop."],
  ["Sam Park", "Dinner on Friday", "Tue", "I booked a table for six at the garden café.", "Let me know if anyone else is coming along."],
  ["Jo Ellis", "Book club picks", "Mon", "I added three new titles to our reading list.", "Which one should we start with?"],
];

function iconButton(id, label, icon) {
  return `<m3-icon-button variant="standard" id="${id}" label="${label}">
    <m3-icon name="${icon}"></m3-icon>
  </m3-icon-button>`;
}

export function renderInbox() {
  return `<article class="page wide inbox">
    <header><h1>Inbox</h1><span>Interactive demo</span></header>
    <m3-tab-panels>
      <md-tabs aria-label="Inbox demo">
        <md-primary-tab active>Messages</md-primary-tab>
        <md-primary-tab>Controls</md-primary-tab>
      </md-tabs>
      <section>
        <m3-adaptive-layout pane="main">
          <div class="mail-tools">
            <m3-button id="select-mode" toggle variant="tonal">Select</m3-button>
            <span role="status" id="selected-count"></span>
            ${iconButton("up", "Move up", "arrow_upward")}
            ${iconButton("down", "Move down", "arrow_downward")}
            ${iconButton("more", "Message actions", "more_vert")}
          </div>
          <m3-list draggable selection="multiple" label="Messages">
            ${messages.map(([sender, subject, time], index) => `
              <m3-list-item type="button" value="${index}" ${index === 0 ? "selected" : ""}>
                <span slot="start" class="mail-avatar" aria-hidden="true">${sender[0]}</span>
                <span slot="headline">${sender}</span>
                <span slot="supporting-text">${subject}</span>
                <span slot="end" class="mail-time">${time}</span>
              </m3-list-item>`).join("")}
          </m3-list>
          <section slot="support" class="mail-detail">
            <div class="mail-actions">
              ${iconButton("back", "Back to messages", "arrow_back")}
              ${iconButton("star", "Star message", "star")}
            </div>
            <h2></h2>
            <div class="mail-from"></div>
            <m3-divider></m3-divider>
            <p></p><p></p>
          </section>
        </m3-adaptive-layout>
        <m3-menu id="mail-menu" aria-label="Message actions">
          <m3-menu-item data-action="read"><span slot="headline">Open message</span></m3-menu-item>
          <m3-menu-item data-action="star"><span slot="headline">Star message</span></m3-menu-item>
          <m3-menu-item data-action="up"><span slot="headline">Move up</span></m3-menu-item>
          <m3-menu-item data-action="down"><span slot="headline">Move down</span></m3-menu-item>
        </m3-menu>
      </section>
      <section class="mail-help">
        <h2>Read and organize messages</h2>
        <p>Open a message to read it. On narrow screens, use the back arrow or Escape to return to the list.</p>
        <p>Choose Select to mark several messages by tapping. Use Shift-click for a range, Ctrl-click or Command-click for individual messages, and Ctrl+A or Command+A for all.</p>
        <p>Drag a row, use the arrow buttons, or press Alt+Up or Alt+Down to move the focused message. The arrows act on the last active message.</p>
        <p>Right-click, long-press, or press Shift+F10 on a message for more actions. The three-dot button opens the same menu.</p>
        <h2>Density and motion</h2>
        <p>Resize the demo to see the reading pane appear beside the list at 840px. With a mouse, rows use less space. Touch targets stay at least 48px tall.</p>
        <p>Compare two movements using the kit’s expressive springs. Reduced motion skips the animation.</p>
        <div class="motion-tests">
          <m3-button variant="tonal" data-distance="24">Short move</m3-button>
          <m3-button variant="tonal" data-distance="300">Long move</m3-button>
        </div>
        <div class="motion-track"><m3-icon name="mail" size="32"></m3-icon></div>
      </section>
    </m3-tab-panels>
  </article>`;
}

export function bindInbox() {
  const root = document.querySelector(".inbox");
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const list = get("m3-list");
  const layout = get("m3-adaptive-layout");
  const menu = get("m3-menu");
  const select = get("#select-mode");
  const star = get("#star");
  const detail = get(".mail-detail");
  const stars = new Set();
  let current = list.listItems[0];

  function refresh() {
    const [sender, subject, time, ...body] = messages[current.value];
    detail.querySelector("h2").textContent = subject;
    get(".mail-from").textContent = `${sender} · ${time}`;
    detail.querySelectorAll("p").forEach((p, i) => p.textContent = body[i]);
    const starred = stars.has(current);
    star.label = starred ? "Unstar message" : "Star message";
    star.title = star.label;
    star.firstElementChild.filled = starred;
    get('[data-action="star"] span').textContent = star.label;
    const count = list.listItems.filter(row => row.selected).length;
    get("#selected-count").textContent = select.selected || count > 1 ? `${count} selected` : "";
    for (const [id, edge] of [["up", list.firstElementChild], ["down", list.lastElementChild]]) {
      get("#" + id).disabled = current === edge;
      get(`[data-action="${id}"]`).disabled = current === edge;
    }
  }

  function read() {
    for (const row of list.listItems) row.selected = row === current;
    select.selected = false;
    refresh();
    current.focus({ preventScroll: true });
    layout.showSupport();
  }
  function toggleStar() {
    if (stars.has(current)) stars.delete(current);
    else stars.add(current);
    current.querySelector(".mail-time").textContent =
      (stars.has(current) ? "★ " : "") + messages[current.value][2];
    refresh();
  }
  const actions = {
    read, star: toggleStar,
    up: () => list.moveItem(current, -1),
    down: () => list.moveItem(current, 1),
  };
  for (const row of list.listItems) {
    menu.bindContext(row);
    row.addEventListener("click", event => {
      current = row;
      if (!select.selected && !event.shiftKey && !event.ctrlKey && !event.metaKey) read();
    });
  }
  list.addEventListener("change", refresh);
  list.addEventListener("reorder", event => {
    current = event.detail.item;
    refresh();
  });
  select.addEventListener("change", () => {
    for (const row of list.listItems) row.selected = !select.selected && row === current;
    refresh();
  });
  star.addEventListener("click", toggleStar);
  get("#back").addEventListener("click", () => layout.showMain());
  detail.addEventListener("keydown", event => {
    if (event.key === "Escape" && !layout.expanded) layout.showMain();
  });
  for (const id of ["up", "down"]) get("#" + id).addEventListener("click", actions[id]);
  const more = get("#more");
  more.setAttribute("aria-controls", menu.id);
  more.setAttribute("aria-expanded", "false");
  more.setAttribute("aria-haspopup", "menu");
  more.addEventListener("click", () => {
    menu.contextTarget = current;
    const rect = more.getBoundingClientRect();
    more.focus();
    menu.showAt(rect.left, rect.bottom);
  });
  menu.addEventListener("closed", () => more.setAttribute("aria-expanded", "false"));
  menu.addEventListener("opening", () => {
    more.setAttribute("aria-expanded", "true");
    current = menu.contextTarget;
    refresh();
  });
  for (const item of menu.children) {
    item.addEventListener("click", () => {
      if (item.disabled) return;
      const action = actions[item.dataset.action];
      menu.addEventListener("closed", action, { once: true });
      menu.close();
    });
  }
  const mail = get(".motion-track m3-icon");
  for (const button of root.querySelectorAll("[data-distance]")) {
    button.addEventListener("click", () => {
      const distance = Math.min(Number(button.dataset.distance), mail.parentElement.clientWidth - 56);
      const motion = desktopMotion(32, distance);
      mail.getAnimations().forEach(animation => animation.cancel());
      mail.animate([{ translate: "0px" }, { translate: distance + "px" }], {
        ...motion, fill: "forwards",
      });
    });
  }
  refresh();
}
