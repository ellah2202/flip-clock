/* ==========================================================================
   flip.js — animation flip (à utiliser avec flip.css)

   HTML  : <span id="hours">23</span>
   JS    : const hours = new FlipDigit(document.getElementById("hours"));
           hours.set("24");
   ========================================================================== */

export default class FlipDigit {
  root: HTMLElement;
  value: string;
  top: HTMLElement;
  bottom: HTMLElement;
  leafTop: HTMLElement;
  leafBottom: HTMLElement;

  constructor(root: HTMLElement) {
    this.root = root;
    this.value = root.textContent.trim();
    this.root.textContent = "";
    this.root.classList.add("flip-digit");

    // Moitiés statiques + feuilles qui pivotent
    this.top = this.createHalf("top");
    this.bottom = this.createHalf("bottom");
    this.leafTop = this.createHalf("top", true);
    this.leafBottom = this.createHalf("bottom", true);

    this.root.append(this.top, this.bottom, this.leafTop, this.leafBottom);
    this.write(this.value, this.value);

    // Fin de l'animation : on fige la nouvelle valeur
    this.leafBottom.addEventListener("animationend", (e) => {
      if (e.animationName === "flip-up") this.finish();
    });
  }

  createHalf(position: "top" | "bottom", isLeaf = false): HTMLElement {
    const half = document.createElement("div");
    half.className = `flip-half flip-half--${position}`;
    if (isLeaf) half.classList.add("flip-half--leaf");
    half.append(document.createElement("span"));
    return half;
  }

  write(oldValue: string, newValue: string) {
    (this.top.firstChild as HTMLSpanElement).textContent = newValue;
    (this.bottom.firstChild as HTMLSpanElement).textContent = oldValue;
    (this.leafTop.firstChild as HTMLSpanElement).textContent = oldValue;
    (this.leafBottom.firstChild as HTMLSpanElement).textContent = newValue;
  }

  finish() {
    this.root.classList.remove("is-flipping");
    (this.bottom.firstChild as HTMLSpanElement).textContent = this.value;
  }

  set(newValue: string | number) {
    const nextValue = String(newValue);
    if (nextValue === this.value) return;

    // Si une animation est encore en cours, on la termine proprement
    if (this.root.classList.contains("is-flipping")) this.finish();

    const oldValue = this.value;
    this.value = nextValue;
    this.write(oldValue, nextValue);

    // Relance l'animation CSS
    void this.root.offsetWidth;
    this.root.classList.add("is-flipping");
  }
}