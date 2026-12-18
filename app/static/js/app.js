
document.addEventListener("DOMContentLoaded", () => {
    const appStatus = document.getElementById("app-status");
    const healthStatus = document.getElementById("health-status");

    async function checkApplicationHealth() {
        try {
            const response = await fetch("/health");

            if (!response.ok) {
                throw new Error("Health check failed");
            }

            const data = await response.json();

            appStatus.textContent = "Online";
            healthStatus.textContent = data.status || "Healthy";

            appStatus.classList.add("status-online");
            healthStatus.classList.add("status-online");
        } catch (error) {
            appStatus.textContent = "Unavailable";
            healthStatus.textContent = "Unhealthy";

            appStatus.classList.remove("status-online");
            healthStatus.classList.remove("status-online");

            console.error("Application health check error:", error);
        }
    }

    checkApplicationHealth();

    // Refresh application health every 30 seconds
    setInterval(checkApplicationHealth, 30000);
});
