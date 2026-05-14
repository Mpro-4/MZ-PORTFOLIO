const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("open");
    });
}

const cvBtn = document.getElementById("cvBtn");
const cvViewer = document.getElementById("cvViewer");

if (cvBtn && cvViewer) {
    cvBtn.addEventListener("click", () => {
        cvViewer.classList.toggle("show");

        if (cvViewer.classList.contains("show")) {
            cvBtn.textContent = "Masquer mon CV";
        } else {
            cvBtn.textContent = "Voir mon CV";
        }
    });
}