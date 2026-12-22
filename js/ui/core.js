// Gemeinsamer Oberflächen-Zustand und Neuzeichnen.

export const ui = {
  tab: 'training', // training | leitern | fortschritt | abenteuer | mehr
  screen: null, // null | 'summary' | 'setup' | 'run'
  summaryId: null,
  dayChoice: null, // manuell gewählter Rotations-Tag (Index)
  location: null, // 'home' | 'park' | 'gym' | 'pilates'
  rucksack: null, // Rucksack im Park dabei (null = noch nicht gewählt)
  advPart: 'kampf', // Unterbereich im Abenteuer
  progPart: 'ueberblick', // Unterbereich im Fortschritt
  updateReady: false,
  gymSetup: false, // Bildschirm „Gym einrichten“
  gymDraft: null,
  pilatesSetup: false, // Bildschirm „Pilates einrichten“
  pilatesDraft: null,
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
