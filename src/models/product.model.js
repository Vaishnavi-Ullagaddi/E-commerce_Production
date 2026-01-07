const mongoose = require("mongoose");

let productschema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
});

//step4 -- create a model(creating a table)
const productsmodel = mongoose.model("products", productschema);
module.exports = productsmodel;
