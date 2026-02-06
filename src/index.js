
import "./styles.css";
import loadHomePage from "./pages/home.js"
import loadMenuPage from "./pages/menu.js"
import loadContactPage from "./pages/contact.js"

function setPageContent() {
    const navButtons = document.querySelector("#nav-button-list");
    const contentDiv = document.querySelector("#content")

    navButtons.addEventListener('click', (e) => {

        /** @type {HTMLButtonElement} */
        const clickedButton = e.target.closest(".nav-button");
        const homeButton = document.querySelector("#home-button");
        const menuButton = document.querySelector("#menu-button");
        const contactButton = document.querySelector("#contact-button");

        if (clickedButton) {

            const currentSelectedButtonLi = document.querySelector(".selected-button");
            currentSelectedButtonLi?.classList.remove("selected-button");
            const parentLi = clickedButton.parentElement;
            parentLi.classList.add("selected-button");

            contentDiv.innerHTML = "";
            if (clickedButton === homeButton) {
                contentDiv.appendChild(loadHomePage());
            }
            else if (clickedButton === menuButton) {
                contentDiv.appendChild(loadMenuPage());
            }
            else if (clickedButton === contactButton) {
                contentDiv.appendChild(loadContactPage());
            }
        }
    })

    contentDiv.innerHTML = "";
    contentDiv.appendChild(loadHomePage());

}

setPageContent();