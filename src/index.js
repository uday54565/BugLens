import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./db/database.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`BugLens server running on port ${PORT} 🚀`);
});

connectDB()
.then(() => {
    app.listen(PORT , () =>{

        console.log(" database connected successfully");

    })


})
.catch((error) =>{

    console.log(" connection fail", error);
    
})
