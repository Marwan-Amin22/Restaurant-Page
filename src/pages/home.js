
export default function loadHomePage() {


    const homePage = document.createElement("div");
    homePage.setAttribute("id", "home-page");
    homePage.appendChild(document.createElement("div"));
    const h1 = document.createElement("h1");
    h1.innerText = "Your Table is Waiting";

    const h3 = document.createElement("h3");
    h3.innerText = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. At error aspernatur ullam quibusdam, quae laborum placeat nulla temporibus porro eveniet alias possimus esse aut amet veniam voluptatem expedita doloribus accusamus.";

    const orderNowButton = document.createElement("button");
    orderNowButton.setAttribute("id","order-now-button");
    orderNowButton.innerText = "Order Now"

    orderNowButton.addEventListener('click',()=>{

        const menuButton = document.querySelector("#menu-button");
        menuButton.click();
    })

    homePage.firstElementChild.append(h1,h3,orderNowButton);
   
    return homePage;
}