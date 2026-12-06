const projectCards = document.querySelectorAll(".project-card")

function updatePointerPosition(event) {
  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`)
  card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`)
}

projectCards.forEach(function (card) {
  card.addEventListener("pointermove", updatePointerPosition)
})
