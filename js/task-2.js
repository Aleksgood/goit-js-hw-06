class Storage {
  #item;
  constructor(storage) {
    this.#item = storage;
  }
  addItem(item) {
    this.#item.push(item);
  }
  removeItem(itemToRemove) {
    this.#item = this.#item.filter((item) => item !== itemToRemove);
  }
  getItems() {
    return this.#item;
  }
}

const storage = new Storage(["Nanitoids", "Prolonger", "Antigravitator"]);
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]

storage.addItem("Droid");
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]

storage.removeItem("Prolonger");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]

storage.removeItem("Scaner");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]