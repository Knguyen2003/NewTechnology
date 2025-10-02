const { s3 } = require("./configAWS");
const dotenv = require("dotenv");

dotenv.config();

// Hàm randomString sẽ tạo ra một chuỗi ngẫu nhiên với độ dài numberCharacter ký tự dùng để tạo tên file
const randomString = (number) => {
  4;
  return `${Math.random()
    .toString(36)
    .substring(2, number + 2)}`;
};
//Math.random() trả về một số thập phân ngẫu nhiên từ 0 đến 1
//toString(36) chuyển số đó sang hệ cơ số 36 (0-9, a-z)
//substring(2, number + 2) lấy chuỗi từ vị trí 2 đến vị trí number + 2

// Mảng FILE_TYPE_MATCH chứa các loại file được phép upload lên AWS S3 (image, video, pdf, word, powerpoint, rar, zip)
const FILE_TYPE_MATCH = ["image/png", "image/jpeg", "image/jpg", "image/gif"];

//Ham upload anh len s3
const uploadFile = async (file) => {
  /**
   * Bước 1: Tạo tên file mới với định dạng: randomString(4)-timestamp-originalname
   * Bước 2: Kiểm tra loại file có phù hợp với FILE_TYPE_MATCH hay không
   * Bước 3: Tạo một object uploadParams chứa thông tin của file cần upload
   * Bước 4: Thực hiện upload file lên AWS S3 bằng method upload
   * Bước 5: Trả về thông tin của file đã upload
   * Bước 6: Xử lý lỗi nếu có
   */

  const filePath = `${randomString(4)} - ${new Date().getTime()} - ${
    file?.originalname
  }`;

  if (FILE_TYPE_MATCH.indexOf(file.mimetype) === -1) {
    throw new Error(`${file?.originalname} is invalid!`);
  }

  const params = {
    // Tạo object uploadParams chứa thông tin của file cần upload
    Bucket: process.env.BUCKET_NAME, // Tên của bucket đã tạo trong AWS S3
    Body: file?.buffer, // Dữ liệu của file dưới dạng buffer
    Key: filePath, // Tên file mới
    ContentType: file?.mimetype, // Loại file
  };

  try {
    const data = await s3.upload(params).promise(); // Thực hiện upload file lên AWS S3 bằng method upload

    console.log("File lưu thành công ", data);

    const fileName = `${data.Location}`;

    // const fileName = `${process.env.CLOUDFRONT_URL}${data.Key}`; // Trả về thông tin của file đã upload link file từ CloudFront URL

    return fileName;
  } catch (error) {
    console.error("Error uploading file to AWS S3: ", error);
    throw new Error("Upload file to AWS S3 failed!!!!!!!!!!!!!!");
  }
};

module.exports = { uploadFile };
