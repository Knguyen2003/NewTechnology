const multer = require("multer");

const storage = multer.memoryStorage({
  // file sẽ được lưu tạm trong RAM dưới dạng dữ liệu nhị phân (Buffer).
  destination: function (req, file, cb) {
    cb(null, "/");
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 5, // option để quản lý file size, ở đây là maximun file size đc upload
  },
}).single("image"); // phương thức để chỉ đinh cho phép upload 1 hay nhiều file
// với phương thức này đc chỉ định chỉ cho upload 1 file. "image" chính là tên của input bên form(client)

module.exports = upload;
