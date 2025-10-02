const PaperModel = require("../models/paper");
const uploadFile = require("../service/file.service");

const Controller = {};

Controller.getAll = async (req, res) => {
  try {
    const list = await PaperModel.getAll();
    res.render("index", { list });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error getting papers");
  }
};

Controller.put = async (req, res) => {
  const { name, author, isbn, page, year } = req.body;
  const image = req.file;

  try {
    const imageLink = await uploadFile(image);
    const data = {
      name,
      author,
      isbn,
      page,
      year,
      image: imageLink,
    };
    const paper = await PaperModel.add(data);
    if (paper) {
      console.log("Add paper success: ", paper);
      res.redirect("/");
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Error add papers");
  }
};

module.exports = Controller;
