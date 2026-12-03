// Gemeinsamer Oberflächen-Zustand und Neuzeichnen.

export const ui = {
  tab: 'training', // training | leitern | einstellungen
  screen: null, // null | 'summary'
  summaryId: null,
  unitChoice: null, // manuell gewählte Einheit
  location: null, // 'home' | 'park'
  rucksack: null, // Rucksack im Park dabei (null = noch nicht gewählt)
  updateReady: false,
};

let renderFn = () => {};

export function setRenderer(fn) {
  renderFn = fn;
}

export function render() {
  renderFn();
}
