
export default function loadHomePage() {

    const homePage = document.createElement("div");
    homePage.setAttribute("id", "home-page");
    homePage.innerText = "Home Page";

    return homePage;
}