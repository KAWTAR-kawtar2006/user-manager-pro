// src/main.js
import { UserManager } from "./models/UserManager.js";
import { UIManager } from "./ui/UIManager.js";
import { Toast } from "./ui/Toast.js";
import { api } from "./services/api.js";
import { storage } from "./services/storage.js";

async function initApp() {
  try {
    const userManager = new UserManager();

    const localData = storage.get("users-v1");

    if (!localData || localData.length === 0) {
      Toast.info("Chargement des données initiales...");
      const data = await api.get("data.json");

      if (data && Array.isArray(data.users)) {
        for (const user of data.users) {
          await userManager.addUser(user);
        }
        Toast.success("Données initiales importées !");
      } else {
        Toast.error("Format de données JSON invalide.");
      }
    } else {
      Toast.info("Données chargées depuis le stockage local.");
    }

    new UIManager(userManager);
  } catch (error) {
    console.error("Erreur d'initialisation :", error);
    Toast.error("Échec du démarrage de l’application !");
  }
}
window.addEventListener("DOMContentLoaded", initApp);
