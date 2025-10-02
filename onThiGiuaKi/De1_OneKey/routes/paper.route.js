const express = require("express"); // Import thư viện express
const router = express.Router(); // Khởi tạo một router từ express
const upload = require("../middleware/upload");

const paperController = require("../controller/index");

router.get("/", paperController.getAll);
router.post("/add", upload, paperController.put);

module.exports = router;
