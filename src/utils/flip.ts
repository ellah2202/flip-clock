
function createFace(className: string, content: string) {
  const face = document.createElement("div");
  face.className = `face ${className}`;
  face.textContent = content;
  return face;
}

function initializeFlip(element: HTMLElement) {
  if (element.dataset.initialized) return;

  const initialValue = element.textContent ?? "0";

  element.replaceChildren(
    createFace("top", initialValue),
    createFace("bottom", initialValue),
    createFace("top-flip", initialValue),
    createFace("bottom-flip", initialValue)
  );

  element.dataset.current = initialValue;
  element.dataset.initialized = "true";
}

export default function flip(
  element: HTMLElement,
  newContent: string,
  duration = 600
) {
  initializeFlip(element);

  if (element.dataset.animating === "true") return;

  const current = element.dataset.current!;

  if (current === newContent) return;

  const top = element.querySelector(".top")!;
  const bottom = element.querySelector(".bottom")!;
  const topFlip = element.querySelector(".top-flip")!;
  const bottomFlip = element.querySelector(".bottom-flip")!;

  element.dataset.animating = "true";

  // Préparer les faces
  topFlip.textContent = current;
  bottomFlip.textContent = newContent;

  top.textContent = newContent;

  // Lancer les deux animations
  topFlip.animate(
    [
      { transform: "rotateX(0deg)" },
      { transform: "rotateX(-90deg)" }
    ],
    {
      duration: duration / 2,
      easing: "ease-in",
      fill: "forwards"
    }
  );

  bottomFlip.animate(
    [
      { transform: "rotateX(90deg)" },
      { transform: "rotateX(0deg)" }
    ],
    {
      duration: duration / 2,
      delay: duration / 2,
      easing: "ease-out",
      fill: "forwards"
    }
  );

  // Nettoyer après l'animation
  setTimeout(() => {
    bottom.textContent = newContent;
    top.textContent = newContent;

    topFlip.textContent = newContent;
    bottomFlip.textContent = newContent;

    topFlip.getAnimations().forEach(animation => animation.cancel());
    bottomFlip.getAnimations().forEach(animation => animation.cancel());

    element.dataset.current = newContent;
    element.dataset.animating = "false";
  }, duration);
}
