/* ==========================================================================
   flip.js — animation flip (à utiliser avec flip.css)

   HTML  : <span id="hours">23</span>
   JS    : const hours = new FlipDigit(document.getElementById("hours"));
           hours.set("24");
   ========================================================================== */

export default class FlipDigit {

    root : HTMLElement = null;
    value : string = null;
    top : HTMLElement = null;
    bottom : HTMLElement = null;
    leafTop : HTMLElement = null;
    leafBottom : HTMLElement = null;

  constructor(root : HTMLElement) {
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
    this.leafBottom.addEventListener("animationend", () => this.finish());
  }

  createHalf(position, isLeaf = false) {
    const half = document.createElement("div");
    half.className = `flip-half flip-half--${position}`;
    if (isLeaf) half.classList.add("flip-half--leaf");
    half.append(document.createElement("span"));
    return half;
  }

  write(oldValue, newValue) {
    this.top.firstChild.textContent = newValue;
    this.bottom.firstChild.textContent = oldValue;
    this.leafTop.firstChild.textContent = oldValue;
    this.leafBottom.firstChild.textContent = newValue;
  }

  finish() {
    this.root.classList.remove("is-flipping");
    this.bottom.firstChild.textContent = this.value;
  }

  set(newValue) {
    newValue = String(newValue);
    if (newValue === this.value) return;

    // Si une animation est encore en cours, on la termine proprement
    if (this.root.classList.contains("is-flipping")) this.finish();

    const oldValue = this.value;
    this.value = newValue;
    this.write(oldValue, newValue);

    // Relance l'animation CSS
    void this.root.offsetWidth;
    this.root.classList.add("is-flipping");
  }
}