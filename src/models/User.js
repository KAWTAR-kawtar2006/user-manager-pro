import { ValidationError } from "../utils/errors.js";

export class User {
  #id;
  #name;
  #email;
  #age;
  
  constructor({ id, name, email, age }) {
    this.#id = id;
    this.#name = name;
    this.#email = email;
    this.#age = age;
  }

  validate() {
    if (!this.#name || this.#name.length < 2)
      throw new ValidationError("Name must have at least 2 characters");
    if (!this.#email.includes('@') || !this.#email.includes('.'))
      throw new ValidationError("Invalid email format");
    if (this.#age < 1 || this.#age > 120)
      throw new ValidationError("Age must be between 1 and 120");
    if (this.#id <= 0 || !Number.isInteger(this.#id))
      throw new ValidationError("Invalid ID, The ID must be a positive integer");
  }

  update(data) {
    if (data.name !== undefined) 
      this.#name = String(data.name).trim();
    if (data.email !== undefined) 
      this.#email = String(data.email).trim();
    if (data.age !== undefined) 
      this.#age = Number(data.age);
    this.validate();
  }

  toJSON() {
    return { 
      id: this.#id, 
      name: this.#name, 
      email: this.#email, 
      age: this.#age 
    };
  }

  get id() { 
    return this.#id; 
  }
  get name() { 
    return this.#name; 
  }
  get email() { 
    return this.#email; 
  }
  get age() { 
    return this.#age; 
  }
}