/** Ouvre ou ferme le modal de création de countdown. */
export function setCountDownModalOpen(open: boolean) {
  const modal = document.getElementById("count-modal");
  if (modal) modal.style.display = open ? "block" : "none";
}
