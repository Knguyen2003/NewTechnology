const { dynamodb } = require("../utils/aws-helper");
const { v4: uuidv4 } = require("uuid");

const tableName = "Paper";

const PaperModel = {
  getAll: async () => {
    const params = {
      TableName: tableName,
    };
    try {
      const list = await dynamodb.scan(params).promise();
      return list.Items;
    } catch (error) {
      console.error("Error getting papers: ", error);
      throw error;
    }
  },

  add: async (data) => {
    const params = {
      TableName: tableName,
      Item: {
        paper_id: uuidv4(),
        paper_name: data.name,
        paper_author: data.author,
        paper_isbn: data.isbn,
        paper_page: data.page,
        paper_year: data.year,
        paper_image: data.image,
      },
    };
    try {
      const result = await dynamodb.put(params).promise();
      return result;
    } catch (error) {
      console.error("Error adding paper: ", error);
      throw error;
    }
  },
};

module.exports = PaperModel;
