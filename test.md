

src/
│
├── components/
│   ├── Game.tsx
│   ├── Board.tsx
│   └── Cell.tsx
│
├── data/
│   └── words.ts
│
└── App.tsx
אחריות הקומפוננטות
קומפוננטה	אחריות
Game	ניהול המשחק, State, מקלדת ולוגיקה
Board	הצגת 30 התאים
Cell	הצגת אות וצבע התא
words.ts	מערך המילים
חשוב: כל ה-State המרכזי יהיה ב-Game. לא מנהלים State נפרד בכל תא.

2. הגדרת מערך המילים
בקובץ words.ts:

const words: string[] = [
    "תפוחים",
    "חלונות",
    "מחשבים"
];

export default words;
הערה: בדוגמאות האמיתיות צריך להשתמש רק במילים בנות 5 אותיות. המילים כאן הן להמחשת מבנה המערך בלבד.

3. קומפוננטת Game – ניהול המשחק
בתוך Game.tsx נגדיר את הנתונים:

const ROWS = 6;
const COLS = 5;

const [currentGuess, setCurrentGuess] = useState<string>("");

const [guesses, setGuesses] = useState<string[]>([]);

const [currentRow, setCurrentRow] = useState<number>(0);

const [gameOver, setGameOver] = useState<boolean>(false);
תפקיד המשתנים:

currentGuess – המילה שהמשתמש מקליד כרגע.

guesses – המילים שהמשתמש כבר הגיש.

currentRow – השורה הנוכחית.

gameOver – האם המשחק הסתיים.

המיקום בעמודה לא חייב להיות State נפרד. אפשר לחשב אותו באמצעות currentGuess.length.

4. איך מקבלים אות מהמשתמש?
ניצור פונקציה:

function handleKeyDown(event: KeyboardEvent) {

    const key = event.key;

    if (/^[א-ת]$/.test(key)) {

        if (currentGuess.length < COLS) {
            setCurrentGuess(prev => prev + key);
        }

    }

}
הפונקציה מקבלת את אירוע המקלדת ובודקת אם המשתמש הקליד אות עברית.

אם כן, מוסיפים אותה לניחוש הנוכחי.

5. מחיקת אות – Backspace
if (key === "Backspace") {

    setCurrentGuess(prev => prev.slice(0, -1));

    return;
}
6. הגשת מילה – Enter
כאשר המשתמש לוחץ Enter:

בודקים שיש 5 אותיות.

בודקים שהמילה קיימת במערך המילים.

מוסיפים את המילה למערך הניחושים.

מנקים את הניחוש הנוכחי.

עוברים לשורה הבאה.

בודקים ניצחון או הפסד.

דוגמה:

if (key === "Enter") {

    if (currentGuess.length !== 5) {
        return;
    }

    if (!words.includes(currentGuess)) {
        return;
    }

    setGuesses(prev => [...prev, currentGuess]);

    setCurrentGuess("");

    if (currentGuess === secretWord || currentRow === 5) {
        setGameOver(true);
    } else {
        setCurrentRow(prev => prev + 1);
    }

}
במימוש הסופי יש לוודא שגם לאחר סיום המשחק נשמר הניחוש האחרון, ושלא ניתן להמשיך להקליד.

7. חיבור המקלדת באמצעות useEffect
useEffect(() => {

    function handleKeyDown(event: KeyboardEvent) {

        // כאן תופיע לוגיקת ההקלדה

    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
        window.removeEventListener("keydown", handleKeyDown);
    };

}, [currentGuess, currentRow, gameOver]);
המאזין מקבל את ההקשות ומפעיל את הלוגיקה.

יש להכניס את כל תנאי ההקלדה וההגשה לתוך הפונקציה הפנימית.

8. קומפוננטת Board – הצגת 30 התאים
במקום לכתוב 30 פעמים Cell, נשתמש בלולאה.

נגדיר Props:

type BoardProps = {
    guesses: string[];
    currentGuess: string;
    currentRow: number;
};
הקומפוננטה:

function Board({
    guesses,
    currentGuess,
    currentRow
}: BoardProps) {

    return (
        <div className="board">

            {Array.from({ length: 30 }, (_, index) => {

                const row = Math.floor(index / 5);
                const col = index % 5;

                let letter = "";

                if (row < guesses.length) {
                    letter = guesses[row][col];
                }
                else if (row === currentRow) {
                    letter = currentGuess[col] || "";
                }

                return (
                    <Cell
                        key={index}
                        letter={letter}
                    />
                );

            })}

        </div>
    );
}
איך המיקומים עובדים?
כל תא מקבל אינדקס מ-0 עד 29.

החישוב:

const row = Math.floor(index / 5);
const col = index % 5;
דוגמאות:

אינדקס	שורה	עמודה
0	0	0
4	0	4
5	1	0
10	2	0
29	5	4
האות מוצגת בהתאם לשורה ולעמודה שלה.

9. קומפוננטת Cell – הצגת תא
type CellProps = {
    letter: string;
};

function Cell({ letter }: CellProps) {

    return (
        <div className="cell">
            {letter}
        </div>
    );

}

export default Cell;
Cell לא צריכה לדעת מה המילה הסודית ולא לנהל את הניחושים.

היא מקבלת אות ומציגה אותה.

10. חיבור Game ל-Board
ב-Game.tsx:

<Board
    guesses={guesses}
    currentGuess={currentGuess}
    currentRow={currentRow}
/>
הנתונים זורמים כך:

Game
  |
  | guesses
  | currentGuess
  | currentRow
  |
  v
Board
  |
  | letter
  |
  v
Cell
11. בדיקת אותיות וצביעת תאים
נגדיר טיפוס:

type LetterStatus =
    | "correct"
    | "present"
    | "absent"
    | "empty";
המשמעות:

correct – אות נכונה במקום הנכון.

present – אות קיימת במילה במקום אחר.

absent – אות לא קיימת במילה.

empty – תא ריק.

נכתוב פונקציה נפרדת שמקבלת:

guess: string
secretWord: string
היא תחזיר מערך של חמישה סטטוסים.

חשוב לבצע את ההשוואה בשני מעברים כדי לטפל נכון באותיות כפולות.

לאחר מכן נעביר ל-Cell גם את הסטטוס:

<Cell
    letter={letter}
    status={status}
/>
12. בדיקת ניצחון והפסד
נבדוק:

const isWinner = guess === secretWord;

const isLastAttempt = currentRow === 5;
אם אחד מהם מתקיים, המשחק מסתיים.

נציג הודעה מתאימה ונחסום הקלדה נוספת.

13. עיצוב הלוח בעברית
.board {
    display: grid;
    grid-template-columns: repeat(5, 60px);
    grid-template-rows: repeat(6, 60px);
    gap: 6px;
    direction: rtl;
}

.cell {
    display: flex;
    justify-content: center;
    align-items: center;
    border: 2px solid gray;
    font-size: 24px;
    font-weight: bold;
}
סדר המימוש המומלץ
להגדיר את ה-State ב-Game.

להציג את 30 התאים ב-Board.

לחבר בין Game ל-Board באמצעות Props.

לקלוט אותיות מהמקלדת.

להציג אותיות בתאים.

לממש Backspace.

לממש Enter.

לבדוק שהמילה קיימת במערך.

לנהל את שש השורות.

לממש השוואת אותיות.

לצבוע את התאים.

לממש ניצחון והפסד.

לחסום הקלדה לאחר סיום המשחק.

עיקרון מרכזי לזכור:

Game מנהלת את הנתונים והלוגיקה. Board מציגה את הלוח. Cell מציגה תא בודד. המידע עובר באמצעות Props, וכל שינוי ב-State גורם ל-React לעדכן את התצוגה.

