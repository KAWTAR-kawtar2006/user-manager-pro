export class Toast {
  static #show(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast_element ${type}`; 
    toast.textContent = message;

    // Appliquer les couleurs selon le type
    if (type === "success") toast.style.background = "#4caf50";
    else if (type === "error") toast.style.background = "#f44336";
    else toast.style.background = "#333";

    document.body.appendChild(toast);

    // Disparition après 3 secondes
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  static success(message) {
    this.#show(message, "success");
  }

  static error(message) {
    this.#show(message, "error");
  }

  static info(message) {
    this.#show(message, "info");
  }
}