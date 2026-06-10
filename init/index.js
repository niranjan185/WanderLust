const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const initdb = async () => {
  await Listing.deleteMany({});
  const sampleListings=initdata.data.map((obj)=>({...obj,owner:"6a0fd0fcb182a43fb83bd81c"}));
  await Listing.insertMany(sampleListings);
  console.log("data was initialized");
};

main()
  .then(async () => {
    console.log("connected to mongodb");
    await initdb();
  })
  .catch((err) => {
    console.log(err);
  });
