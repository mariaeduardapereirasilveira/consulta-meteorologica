export const toast = {

    message(message, type = "info") {

        const container = document.querySelector("#toast-container");

        const notification = document.createElement("div");

        notification.classList.add("toast", `toast-${type}`);

        notification.setAttribute("role", "status");

        notification.textContent = message;

        container.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 4000);

    }

};