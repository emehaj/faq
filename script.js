const acc = document.querySelectorAll(".acc");

for (const element of acc) {
    element.addEventListener("click", (e) => {
        const nextSibling = e.currentTarget.nextElementSibling;
        nextSibling.classList.toggle("none");

        const img = e.currentTarget.lastElementChild;
        if (img.src.includes("icon-plus.svg")) {
            img.src = "images/icon-minus.svg";
        } else {
            img.src = "images/icon-plus.svg";
        }
    });
}
