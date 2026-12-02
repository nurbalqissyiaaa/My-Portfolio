document.addEventListener("DOMContentLoaded", function () {
    const footer = document.querySelector("footer");

    if (!footer) return;

    footer.className = "portfolio-footer";

    footer.innerHTML = `
        <h2>BALQISSYIA · PORTFOLIO</h2>
        <p class="footer-date" id="portfolio-date-time">
            ✦ Loading...
        </p>
        <p>© 2026 Created by Nur Balqissyia</p>
    `;

    function updateDateTime() {
        const now = new Date();

        const date = now.toLocaleDateString("en-MY", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const time = now.toLocaleTimeString("en-MY", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }).toUpperCase();

        document.getElementById("portfolio-date-time").textContent =
            `✦ ${date} · ${time}`;
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);
});