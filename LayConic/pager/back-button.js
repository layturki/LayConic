document.addEventListener("DOMContentLoaded", () => {

    // Create Back Button
    const backButton = document.createElement("button");
    backButton.type = "button";
    backButton.className = "back-page-button";

    function syncBackButtonLanguage() {
        const currentLang =
            localStorage.getItem("siteLang") ||
            document.documentElement.lang ||
            "en";
        backButton.textContent = currentLang === "ar" ? "→ رجوع" : "← Back";
    }

    syncBackButtonLanguage();

    // Back Button Action
    backButton.addEventListener("click", () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = "../index.html";
        }
    });

    document.body.appendChild(backButton);

    // Update label immediately when #langBtn is clicked
    document.addEventListener("click", (event) => {
        if (event.target.closest("#langBtn")) {
            requestAnimationFrame(syncBackButtonLanguage);
        }
    });

});