// npm init -y
// npm install express cors
// npm install -D typescript tsx @types/node @types/express @types/cors


import express from "express";
import cors from "cors";

// יצירת השרת
const app = express();

// מאפשר ללקוח לפנות לשרת
app.use(cors());

// הגדרת טיפוס למשתמש
type User = {
    id: number;
    name: string;
    age: number;
};

// טעינת הנתונים מקובץ JSON
import users from "./data.json" with { type: "json" };

// הגדרת כתובת לקבלת המשתמשים
app.get("/api/users", (req, res) => {

    // שליחת המערך ללקוח
    res.json(users);

});

// הפעלת השרת
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
