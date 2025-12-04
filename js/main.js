/*************************Variables *****************************/
const checkbox = document.querySelector("#chk-burger");

const menu = document.querySelectorAll(".entete__nav a");

// Décoche la case du menu burger apres le click sur un lien
menu.forEach(link => {
    link.addEventListener("click", () => {
        checkbox.checked = false;
    });
});