const menuBloc = [
{
        id: 1,
        title: "Menu 1",
        description: "Description du menu 1",
        image: "assets/pics/menus/menu1.jpg",
        alt: "Image du menu 1",
        price: 15.99,
        nbPersonnesMin: 1,
        theme: "Thème du menu 1",
        regime: "Régime du menu 1",

    },
    {
        id: 2,
        title: "Menu 2",
        description: "Description du menu 2",
        image: "assets/pics/menus/menu2.jpg",
        alt: "Image du menu 2",
        price: 16.99,
        nbPersonnesMin: 2,
        theme: "Thème du menu 2",
        regime: "Régime du menu 2"
    },
    {
        id: 3,
        title: "Menu 3",
        description: "Description du menu 3",
        image: "assets/pics/menus/menu3.jpg",
        alt: "Image du menu 3",
        price: 17.99,
        nbPersonnesMin: 3,
        theme: "Thème du menu 3",
        regime: "Régime du menu 3"
    },
    {
        id: 4,
        title: "Menu 4",
        description: "Description du menu 4",
        image: "assets/pics/menus/menu4.jpg",
        alt: "Image du menu 4",
        price: 18.99,
        nbPersonnesMin: 4,
        theme: "Thème du menu 4",
        regime: "Régime du menu 4"
    },
    {
        id: 5,
        title: "Menu 5",
        description: "Description du menu 5",
        image: "assets/pics/menus/menu5.jpg",
        alt: "Image du menu 5",
        price: 19.99,
        nbPersonnesMin: 5,
        theme: "Thème du menu 5",
        regime: "Régime du menu 5"
    },
    {
        id: 6,
        title: "Menu 6",
        description: "Description du menu 6",
        image: "assets/pics/menus/menu6.jpg",
        alt: "Image du menu 6",
        price: 20.99,
        nbPersonnesMin: 6,
        theme: "Thème du menu 6",
        regime: "Régime du menu 6"
    },
]

// tableau pour stocker les menus //

const container = document.getElementById("menu-container");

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
// Logique pour afficher les menus selon le titre
afficherMenus(menuBloc);

