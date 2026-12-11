// Gemeinsamer Oberflächen-Zustand und Neuzeichnen.

export const ui = {
  tab: 'training', // training | leitern | fortschritt | abenteuer | mehr
  screen: null, // null | 'summary' | 'setup' | 'run'
  summaryId: null,
  dayChoice: null, // manuell gewählter Rotations-Tag (Index)
  location: null, // 'home' | 'park'
  rucksack: null, // Rucksack im Park dabei (null = noch nicht gewählt)
  updateReady: false,
  gymSetup: false, // Bildschirm „Gym einrichten“
  gymDraft: null,
  swap: null, // Index der Übung, die getauscht wird
  swapPick: null,
  swapForGood: null,
};

let renderFn = () => {};

export function setRenderer(fn) {
  renderFn = fn;
}

export function render() {
  renderFn();
}
