const menuBloc = [
{
        id: 1,
        title: "Menu 1",
        description: "Description du menu 1",
        image: "assets/pics/menus/menu1.jpg",
        alt: "Image du menu 1",
        price: 15.99,
        nbPersonnesMin: 1,
        theme: "Noel",
        regime: "Veggie",

    },
    {
        id: 2,
        title: "Menu 2",
        description: "Description du menu 2",
        image: "assets/pics/menus/menu2.jpg",
        alt: "Image du menu 2",
        price: 16.99,
        nbPersonnesMin: 2,
        theme: "Classique",
        regime: "Veggie"
    },
    {
        id: 3,
        title: "Menu 3",
        description: "Description du menu 3",
        image: "assets/pics/menus/menu3.jpg",
        alt: "Image du menu 3",
        price: 17.99,
        nbPersonnesMin: 3,
        theme: "Evènement",
        regime: "Vegan"
    },
    {
        id: 4,
        title: "Menu 4",
        description: "Description du menu 4",
        image: "assets/pics/menus/menu4.jpg",
        alt: "Image du menu 4",
        price: 18.99,
        nbPersonnesMin: 4,
        theme: "Classique",
        regime: "Omni"
    },
    {
        id: 5,
        title: "Menu 5",
        description: "Description du menu 5",
        image: "assets/pics/menus/menu5.jpg",
        alt: "Image du menu 5",
        price: 19.99,
        nbPersonnesMin: 5,
        theme: "Evènement",
        regime: "Vegan"
    },
    {
        id: 6,
        title: "Menu 6",
        description: "Description du menu 6",
        image: "assets/pics/menus/menu6.jpg",
        alt: "Image du menu 6",
        price: 20.99,
        nbPersonnesMin: 6,
        theme: "Noel",
        regime: "Omni"
    },
]

// tableau pour stocker les menus //

const container = document.getElementById("menu-container");
const theme = document.getElementById("theme-forms");
const regime = document.getElementById("regime-forms");
const nbPers = document.getElementById("people-forms");
const price = document.getElementById("price-forms");
const msgVide = document.getElementById("message-vide");
const resetFilters = document.getElementById("reset-filtres");
const vMin = document.getElementById("min-value");
const vMax = document.getElementById("max-value");
const fMin = document.getElementById("fork-min");
const fMax = document.getElementById("fork-max");

function afficherMenus(menu) {
    menu.forEach(function (menuBloc) {
    const prix = (menuBloc.price).toLocaleString("fr-FR", {style: "currency", currency: "EUR"})
    const menuTitle =
       `<div class="col">
            <div class="card h-100">
                <img src="${menuBloc.image}" class="card-img-top" alt="${menuBloc.alt}">
                    <div class="card-body">
                        <h2 class="card-title">${menuBloc.title}</h2>
                        <p class="card-text">${menuBloc.description}</p>
                        <p>à partir de ${prix} par pers.</p>
                        <p>${menuBloc.nbPersonnesMin} pers. min</p>
                        <a href="detail.html" class="btn ">Commander</a>
                    </div>
            </div>
        </div>`;
    container.innerHTML += menuTitle;
    });   
}

afficherMenus(menuBloc);
// Logique pour afficher les menus selon le titre

 function filtrerMenus () {
    const themeSelect = menuBloc.filter(function (menu){
        return (menu.theme === theme.value || theme.value === "All") && (menu.regime === regime.value || regime.value === "All") && (menu.price <= Number(price.value) || price.value === "All") && (menu.nbPersonnesMin >= Number(nbPers.value)) && (menu.price <= Number(fMax.value) && menu.price >= Number(fMin.value));
    });
    container.innerHTML = "";
    afficherMenus(themeSelect);
    if (themeSelect.length === 0) {
        msgVide.textContent = "Aucun menu disponible";
    } else {
        msgVide.textContent = "";
    }

    }  
theme.addEventListener("change", filtrerMenus);
regime.addEventListener("change", filtrerMenus);
price.addEventListener("change", filtrerMenus);
nbPers.addEventListener("change", filtrerMenus);
resetFilters.addEventListener("click", function () {
    theme.value = "All";
    regime.value = "All";
    price.value = "All";
    nbPers.value = "1";
    fMin.value = "15";
    fMax.value = "50";
    vMin.textContent = "15";
    vMax.textContent = "50";
    filtrerMenus();
});
fMin.addEventListener("input", function() {
    if (Number(fMin.value) > Number(fMax.value)) {
    fMin.value = fMax.value
    };
    vMin.textContent = fMin.value;
    filtrerMenus();
});
fMax.addEventListener("input", function() {
    if (Number(fMin.value) > Number(fMax.value)) {
    fMax.value = fMin.value
    };
    vMax.textContent = fMax.value;
    filtrerMenus();
});
