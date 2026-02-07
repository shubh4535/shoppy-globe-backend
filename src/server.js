const app = require("./app");
const connectDB = require("./config/db");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, ()=> {
    console.log(`Server Running on port ${PORT}`);
});


// jerris3050_db_user
//  3iB02qUWkUwe6G6j
// 3iB02qUWkUwe6G6j
//mongodb+srv://jerris3050_db_user:3iB02qUWkUwe6G6j@cluster0.qgmjbh3.mongodb.net/

