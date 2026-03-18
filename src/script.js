document.addEventListener("DOMContentLoaded", () => {

    // 1️⃣ Плавный скролл по меню
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // 2️⃣ Кнопка Back to Top
    const backToTopBtn = document.getElementById("backToTop");
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 3️⃣ Валидация формы при submit
    const submitBtn = document.getElementById("submitBtn");
    submitBtn.addEventListener("click", function(e) {
        const name = document.getElementById("nameInput").value.trim();
        const email = document.getElementById("emailInput").value.trim();
        const message = document.getElementById("messageInput").value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all required fields!");
            e.preventDefault();
        } else {
            alert("Message sent successfully!");
        }
    });

});