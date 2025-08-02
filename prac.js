class Product {
  constructor(name, des, price) {
    this.name = name;
    this.des = des;
    this.price = price;
  }
  details() {
    return `${this.name} - ${this.des} - ${this.price}`;
  }
}
const firstProduct = new Product("Honda", "Honda trigger is best", 2019);
console.log(firstProduct.details());
