const { dynamodb } = require("../utils/aws_helper");

//table name
const tableName = "Product"; // Tên của table đã tạo trong DynamoDB

const subModel = {
  //them
  //hàm bất đồng bộ (asynchronous function), có nghĩa là nó có thể thực hiện các tác vụ mà không làm ngừng chương trình trong khi chờ đợi kết quả.
  addProduct: async (data) => {
    /**
     * Bước 1: Tạo một unique ID cho subject
     * Bước 2: Tạo một object params chứa thông tin của subject
     * Bước 3: Thực hiện thêm subject vào table Subject
     * Bước 4: Trả về thông tin của subject đã tạo
     * Bước 5: Xử lý lỗi nếu có
     */

    //async: đánh dấu hàm bất đồng bộ, hàm này sẽ trả về một promise
    const params = {
      TableName: tableName,
      Item: {
        id: Number(data.id),
        product_name: data.product_name,
        quantity: data.quantity,
      },
    };
    try {
      await dynamodb.put(params).promise();
      return params.Item;
    } catch (error) {
      console.error("Error adding product:", error);
      throw error;
    }
  },

  //lay tat ca
  getProducts: async () => {
    /**
     * Bước 1: Tạo một object params chứa thông tin của table Subject
     * Bước 2: Thực hiện lấy tất cả các subject từ table Subject bằng method scan
     * Bước 3: Trả về thông tin của các subject đã lấy
     */
    const params = {
      TableName: tableName,
    };
    try {
      const list = await dynamodb.scan(params).promise();
      return list.Items;
    } catch (error) {
      console.log("Error getting product: ", error);
      throw error;
    }
  },

  //xoa
  deleteProduct: async (id, product_name) => {
    /**
     * Bước 1: Tạo một object params chứa thông tin của subject cần xoá
     * Bước 2: Thực hiện xoá subject bằng method delete
     * Bước 3: Trả về thông tin của subject đã xoá
     * Bước 4: Xử lý lỗi nếu có
     */
    const params = {
      TableName: tableName,
      Key: {
        id: Number(id),
        product_name: product_name,
      },
    };
    try {
      await dynamodb.delete(params).promise();
      return { id: Number(id), product_name: product_name };
    } catch (error) {
      console.error("Error deleting product:", error);
      throw error;
    }
  },

  //sua
  updateProduct: async (data) => {
    /**
     * Bước 1: Tạo một object params chứa thông tin của subject cần cập nhật
     * Bước 2: Thực hiện cập nhật thông tin của subject bằng method update
     * Bước 3: Trả về thông tin của subject đã cập nhật
     * Bước 4: Xử lý lỗi nếu có
     */
    const params = {
      TableName: tableName,
      Key: {
        id: Number(data.id),
        product_name: data.product_name,
      },
      UpdateExpression: "set #q = :quantity",
      ExpressionAttributeNames: {
        "#q": "quantity",
      },
      ExpressionAttributeValues: {
        ":quantity": data.quantity,
      },
      ReturnValues: "ALL_NEW", //ALL_NEW, UPDATED_NEW, NONE, UPDATED_OLD, ALL_OLD
    };
    try {
      const result = await dynamodb.update(params).promise();
      console.log("Update product:", result);
      return result.Attributes;
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  },

  //tim
  //Nếu chỉ có 1 key thì dùng get
  //Nếu có nhiều key thì dùng query : nếu chỉ muốn lấy thông qua partition key
  //                          get : nếu muốn lấy chính xác khi truyền vào partition key và sort key
  getOneProduct: async (id) => {
    /**
     * Bước 1: Tạo một object params chứa thông tin của subject cần lấy
     * Bước 2: Thực hiện lấy thông tin của subject bằng method query
     * Bước 3: Trả về thông tin của subject đã lấy
     * Bước 4: Xử lý lỗi nếu có
     */
    const params = {
      TableName: tableName,
      KeyConditionExpression: "id = :id",
      ExpressionAttributeValues: {
        ":id": Number(id),
      },
    };
    try {
      const product = await dynamodb.query(params).promise(); // Lấy thông tin của subject dựa trên subjectId
      return product.Items[0]; // Trả về thông tin của subject đã lấy (chỉ có 1 subject)
    } catch (error) {
      console.error("Error getting product:", error);
      throw error;
    }
  },
};

module.exports = subModel;

//UPDATE_NEM : trả về giá trị mới sau khi update
//ALL_NEW : trả về toàn bộ giá trị mới sau khi update
//ALL_OLD : trả về toàn bộ giá trị cũ trước khi update
//NONE : không trả về giá trị nào sau khi update
//UPDATED_OLD : trả về giá trị cũ trước khi update
