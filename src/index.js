import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./db/database.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`BugLens server running on port ${PORT}`);
    });
})
.catch((error) =>{
    console.error("Connection failed", error);
});
