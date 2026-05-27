// Triggers smooth text fade-in upon page load
document.addEventListener("DOMContentLoaded", () => {
    const heroContent = document.getElementById("heroContent");
    setTimeout(() => {
        heroContent.classList.add("active");
    }, 100);
});