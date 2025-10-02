const AWS = require("aws-sdk");
const dotenv = require("dotenv");

dotenv.config(); // doc file moi truong

//ket noi aws
AWS.config.update({
  accessKeyId: process.env.ACCESS_KEY_ID, //key phải giống
  secretAccessKey: process.env.SECRET_ACCESS_KEY,
  region: process.env.REGION,
});

// Khởi tạo DynamoDB service object
const dynamodb = new AWS.DynamoDB.DocumentClient();

// Khởi tạo S3 service object
const s3 = new AWS.S3();

module.exports = { s3, dynamodb }; // Export ra để sử dụng ở các file khác
