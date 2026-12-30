// Hands a customized item from an item page to the Price Calculator. The item page saves the line
// in sessionStorage and links to /price-calculator, which adds it once on load. Storage can be
// unavailable (private mode, blocked site data); then the calculator simply opens empty.
const KEY = "zaxbys-calculator-add";

export function saveForCalculator(line) {
  try {
    const list = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    sessionStorage.setItem(KEY, JSON.stringify([...list, line]));
  } catch {
    // ignore: the link still opens the calculator
  }
}

export function takeForCalculator() {
  try {
    const list = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    sessionStorage.removeItem(KEY);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
