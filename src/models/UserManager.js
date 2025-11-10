import { User } from "./User.js";
import { storage } from "../services/storage.js";
import { NotFoundError } from "../utils/errors.js";

export class UserManager {
  #users = [];
  #nextId = 1;

  constructor() {
    this.#loadFromStorage();
  }

  async addUser(data) {
    const id = this.#nextId++;
    const user = new User({
      id: id,
      name: data.name,
      email: data.email,
      age: data.age
    });
    user.validate();
    this.#users.push(user);
    await this.#save(); // ✅ sauvegarde correcte
    return user;
  }

  getUser(id) {
    const userfind = this.#users.find(user => user.id === Number(id));
    if (!userfind) {
      throw new NotFoundError('Utilisateur introuvable.');
    }
    return userfind; // ✅ correction du nom de variable
  }

  async updateUser(id, data) {
    const user = this.getUser(id);
    user.update(data);
    await this.#save();
    return user;
  }

  async deleteUser(id) {
    const index = this.#users.findIndex(user => user.id === Number(id));
    if (index === -1) throw new NotFoundError('Utilisateur introuvable.');
    this.#users.splice(index, 1);
    await this.#save();
  }

  getAll() {
  let users_copy = [];
  for (let i = 0; i < this.#users.length; i++) {
    users_copy.push(this.#users[i]);
  }
  return users_copy;
  }

  async #save() {
    // sauvegarde avec clé fixe avec un nouvelle table map contenant les users sous forme json
    await storage.set('users-v1', this.#users.map(user => user.toJSON()));
  }

  /*#loadFromStorage() {
    const raw = storage.get('users-v1'); // ✅ clé correcte
    if (raw && Array.isArray(raw)) {
      this.#users = raw.map(item => new User(item));
      this.#nextId = this.#users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
    } else {
      this.#users = [];
      this.#nextId = 1;
    }
  }*/
 #loadFromStorage() {
  const raw = storage.get('users-v1');
  
  if (raw && Array.isArray(raw)) {
    // 1. Reconstruction des User avec boucle for
    this.#users = [];
    for (let i = 0; i < raw.length; i++) {
      this.#users.push(new User(raw[i]));
    }
    
    // 2. Calcul du nextId avec boucle for
    let maxId = 0;
    for (let i = 0; i < this.#users.length; i++) {
      if (this.#users[i].id > maxId) {
        maxId = this.#users[i].id;
      }
    }
    this.#nextId = maxId + 1;
    
  } else {
    this.#users = [];
    this.#nextId = 1;
  }
}
}
