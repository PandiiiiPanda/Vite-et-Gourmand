const idMenu = Number(new URLSearchParams(window.location.search).get("id"))

console.log(idMenu)

const idSelect = menuBloc.find(menu => menu.id === idMenu)

console.log(idSelect.title)

const menuDetailTitle = document.getElementById("detail-title")
const menuDetailDesc = document.getElementById("detail-desc")

const titreMenu = menuDetailTitle.textContent = idSelect.title
const descMenu = menuDetailDesc.textContent = idSelect.description