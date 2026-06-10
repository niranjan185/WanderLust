const listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
  const lists = await listing.find({});
  res.render("listings/index.ejs", { lists });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const list = await listing
    .findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  if (!list) {
    req.flash("error", "listing you requested doesn't exists");
    return res.redirect("/listings");
  }
  // console.log(list);
  res.render("listings/show.ejs", { list });
};

module.exports.createListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  const newlist = new listing(req.body.listing);
  newlist.owner = req.user._id;
  newlist.image = {
    url: url,
    filename: filename,
  };
  const location = req.body.listing.location;

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`,
    {
      headers: {
        "User-Agent": "wanderlust-app"
      }
    }
  );

  const data = await response.json();

  newlist.geometry={
    type: "Point",
    coordinates: [
      parseFloat(data[0].lon),
      parseFloat(data[0].lat),
    ]
  }
  let savedata=await newlist.save();
  console.log(savedata);
  req.flash("success", "new listing created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const list = await listing.findById(id);
  if (!list) {
    req.flash("error", "listing you requested for doesn't exists");
    return res.redirect("/listings");
  }
  let originalimage=list.image.url;
  let originalimgurl=originalimage.replace("upload","upload/w_250");
  res.render("listings/edit.ejs", { list,originalimgurl });
};
module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let updatedlisting=await listing.findByIdAndUpdate(id, req.body.listing);
  if(typeof req.file!== "undefined"){
  let url = req.file.path;
  let filename = req.file.filename;
  updatedlisting.image = {
    url: url,
    filename: filename,
  };
  await updatedlisting.save();
}
  req.flash("success", "listing updated");
  res.redirect(`/listings/${id}`);
};
module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let del = await listing.findByIdAndDelete(id);
  console.log(del);
  req.flash("success", "Listing deleted sucessfully");
  res.redirect("/listings");
};


module.exports.filterListings = async (req, res) => {
    let { category } = req.params;

    console.log("Category =", category);

    let filteredListings = await listing.find({ category });

    console.log(filteredListings);

    res.render("listings/index.ejs", {
        lists: filteredListings,
    });
};


module.exports.searchListings = async (req, res) => {
    let { q } = req.query;

    if (!q || q.trim() === "") {
        return res.redirect("/listings");
    }

    let lists = await listing.find({
        $or: [
            { title: { $regex: q, $options: "i" } },
            { location: { $regex: q, $options: "i" } },
            { category: { $regex: q, $options: "i" } }
        ]
    });

    res.render("listings/index.ejs", { lists });
};