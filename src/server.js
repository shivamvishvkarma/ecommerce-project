require("dotenv").config();  // Loads .env variables.

const app = require("./app");  // Imports Express app.


const connectDB = require("./config/db");  

const PORT = process.env.PORT || 5000;  // Uses .env PORT. Fallback: 5000.

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});                                                  // Starts server. 


