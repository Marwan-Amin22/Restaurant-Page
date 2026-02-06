
import menuItems from "../data/data.js"

export default function loadMenuPage() {

    const menuPage = document.createElement("div");
    menuPage.setAttribute("id", "menu-page");

    menuPage.append(loadMenuList());
    return menuPage;

}

function loadMenuList() {
    const menuList = document.createElement("ul")
    menuItems.forEach(element => {
        const li = document.createElement("li")
        //
        const img = document.createElement("img");
        img.setAttribute("src", element.picture);
        img.setAttribute("alt", element.picture);
        //

        const cardBody = document.createElement("div");
        cardBody.setAttribute("class", "card-body");

        //
        const title = document.createElement("div");
        title.setAttribute("class", "title");

        const name = document.createElement("h3");
        name.setAttribute("class", "name");
        name.innerText = element.name;
        const category = document.createElement("h3");
        category.setAttribute("class", "category");
        category.innerText = element.category;

        title.append(name, category);
        //
        const info = document.createElement("div");
        info.setAttribute("class","info")
        info.innerText = element.info;
        //
        const orderItem = document.createElement("button");
        orderItem.classList.add("order-item")
        orderItem.innerText = "Order Item"

        cardBody.append(title, info, orderItem);
        li.append(img, cardBody);

        menuList.appendChild(li);
    });

    return menuList
}