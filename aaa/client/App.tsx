
import { useState, useEffect } from "react";
import axios from "axios";
// import type { User } from "./types.ts";
export type User = {
    id: number;
    name: string;
    age: number;
};

function App() {

    // יצירת State שמכיל מערך משתמשים
    const [users, setUsers] = useState<User[]>([]);

    // רץ פעם אחת כאשר הקומפוננטה נטענת
    useEffect(() => {

        // שליחת בקשת GET לשרת
        axios.get<User[]>("http://localhost:3000/api/users")

            // קבלת התשובה מהשרת
            .then(response => {

                // שמירת הנתונים ב-State
                setUsers(response.data);

            })

            // טיפול בשגיאות
            .catch(error => {
                console.log("Error:", error);
            });

    }, []);

    return (
        <div>

            <h1>Users List</h1>

            {/* מעבר על המערך והצגת המשתמשים */}
            {users.map(user => (

                <div key={user.id}>

                    <p>Name: {user.name}</p>
                    <p>Age: {user.age}</p>

                </div>

            ))}

        </div>
    );
}

export default App;
