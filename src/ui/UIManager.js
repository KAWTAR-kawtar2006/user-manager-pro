// src/ui/UIManager.js
import { Toast } from "./Toast.js";

export class UIManager {
  constructor(userManager) {
    this.userManager = userManager;

    // Références aux éléments du DOM
    this.form = document.getElementById("user-form");
    this.tableBody = document.querySelector("#users-table tbody");
    this.submitBtn = document.getElementById("submit-btn");

    // Écouteurs d'événements
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));
    this.tableBody.addEventListener("click", (e) => this.handleTableClick(e));

    // Affichage initial
    this.render();
  }

  // 🔹 Affiche tous les utilisateurs dans le tableau
  render() {
    const users = this.userManager.getAll();
    this.tableBody.innerHTML = ""; // on vide le tableau avant de remplir

    users.forEach((user) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
        <td>
          <button class="edit-btn" data-id="${user.id}"> Modifier</button>
          <button class="delete-btn" data-id="${user.id}"> Supprimer</button>
        </td>
      `;
      this.tableBody.appendChild(row);
    });
  }

  // 🔹 Gère les clics sur les boutons Modifier / Supprimer
  handleTableClick(event) {
    const target = event.target;
    const id = target.dataset.id;

    if (target.classList.contains("edit-btn")) {
      this.editUser(id);
    } else if (target.classList.contains("delete-btn")) {
      this.confirmDelete(id);
    }
  }

  // 🔹 Pré-remplit le formulaire pour modification
  editUser(id) {
    try {
      const user = this.userManager.getUser(id);
      document.getElementById("user-id").value = user.id;
      document.getElementById("name").value = user.name;
      document.getElementById("email").value = user.email;
      document.getElementById("age").value = user.age;
      this.submitBtn.textContent = "Mettre a jour";
    } catch (error) {
      Toast.error(error.message);
    }
  }

  // 🔹 Confirme et supprime un utilisateur
  async confirmDelete(id) {
    const confirmDelete = confirm("Voulez-vous vraiment supprimer cet utilisateur ?");
    if (!confirmDelete) return;

    try {
      await this.userManager.deleteUser(id);
      Toast.success("Utilisateur supprime avec succes !");
      this.render();
    } catch (error) {
      Toast.error(error.message);
    }
  }

  // 🔹 Gère l’envoi du formulaire (ajout ou mise à jour)
  async handleSubmit(event) {
    event.preventDefault(); // empêcher le rechargement de la page

    const id = document.getElementById("user-id").value;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = Number(document.getElementById("age").value);

    try {
      if (id) {
        // 🔁 Mise à jour
        await this.userManager.updateUser(id, { name, email, age });
        Toast.success("Utilisateur mis à jour avec succès !");
      } else {
        // ➕ Ajout
        await this.userManager.addUser({ name, email, age });
        Toast.success("Nouvel utilisateur ajouté !");
      }

      this.clearForm();
      this.render();
    } catch (error) {
      Toast.error(error.message);
    }
  }

  // 🔹 Vide le formulaire et remet le bouton à "Ajouter"
  clearForm() {
    this.form.reset();
    document.getElementById("user-id").value = "";
    this.submitBtn.textContent = "Ajouter";
  }
}
