const idMenu = Number(new URLSearchParams(window.location.search).get("id"))

const idSelect = menuBloc.find(menu => menu.id === idMenu)

const menuDetailTitle = document.getElementById("detail-title")
const menuDetailDesc = document.getElementById("detail-desc")
const menuDetailImg1 = document.getElementById("menu-img-1")
const menuDetailImg2 = document.getElementById("menu-img-2")
const menuDetailImg3 = document.getElementById("menu-img-3")
const menuDetailImg4 = document.getElementById("menu-img-4")
const menuDetailPers = document.getElementById("pers-min")
const menuDetailPrix = document.getElementById("prix-min")
const menuDetailTheme = document.getElementById("theme")
const menuDetailRegime = document.getElementById("regime")
const menuDetailDetail = document.getElementById("detail-card")
const menuDetailError = document.getElementById("detail-error")


if (idSelect === undefined) {
    menuDetailError.textContent = "Menu introuvable";
    menuDetailDetail.classList.add("d-none");
} else {
menuDetailTitle.textContent = idSelect.title;

menuDetailDesc.textContent = idSelect.description;

menuDetailImg1.src = idSelect.images[0].src;
menuDetailImg1.alt = idSelect.images[0].alt;

menuDetailImg2.src = idSelect.images[1].src;
menuDetailImg2.alt = idSelect.images[1].alt;

menuDetailImg3.src = idSelect.images[2].src;
menuDetailImg3.alt = idSelect.images[2].alt;

menuDetailImg4.src = idSelect.images[3].src;
menuDetailImg4.alt = idSelect.images[3].alt;

menuDetailPers.textContent = `à partir de ${idSelect.nbPersonnesMin} personnes`;
menuDetailPrix.textContent = `${idSelect.price.toLocaleString("fr-FR", {style: "currency", currency: "EUR"})} par personne`;

menuDetailTheme.textContent = idSelect.theme;
menuDetailRegime.textContent = idSelect.regime;
}
