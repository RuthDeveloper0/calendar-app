<div dir="rtl">

בס"ד

# תרגיל: לוח שנה עם RTK Query

קיבלת פרויקט React מוכן ומעוצב של לוח שנה: קומפוננטות `Calendar`, `Day`, `EventForm` ועיצוב מלא. את הצגת הלוח, הניווט בין החודשים וצביעת הימים אין צורך לכתוב.
**המשימה שלך היא לחבר את הלוח לשרת בעזרת RTK Query בלבד** (בלי `axios` ובלי `useEffect`).

## הוראות כלליות

- **Git ו-GitHub:** יש לנהל את התרגיל ב-Git, לבצע קומיטים עם הודעות מתאימות, ולהעלות את הפרויקט ל-GitHub.
- **שאלות ההבנה (חלק ד'):** את התשובות יש להגיש בקובץ Word, ולענות עליהן **ללא שימוש ב-AI**, כדי שאוכל לראות שבאמת הבנת את מה שעשית.
- **קוד:** מותר להעתיק קטעי קוד (מהתרגיל, מהדוגמאות בכיתה ומהתיעוד), אבל **אסור להשתמש ב-GPT או בכלי AI אחרים**.
  **למה?** העתקה של קטע קוד עדיין דורשת ממך להבין היכן למקם אותו, איך להתאים אותו לפרויקט ולמה הוא פועל. כלי AI עושה את החשיבה הזו במקומך: הקוד אולי יעבוד, אבל את לא תלמדי לכתוב ולתקן אותו בעצמך. מטרת התרגיל היא לא רק לוח שנה שעובד, אלא שתדעי לבנות כזה גם בפעם הבאה.

## תוסף Redux DevTools

בכיתה הדגמנו את התוסף עם RTK, והוא עובד באותה צורה גם עם RTK Query, בלי הגדרה נוספת כשמשתמשים ב-`configureStore`.

1. התקיני בדפדפן את התוסף **Redux DevTools**.
2. פתחי את כלי המפתחים (F12), עברי ללשונית **Redux** ורענני את הדף.
3. ברשימת הפעולות תראי פעולות שמתחילות ב-`eventsApi/`. בלשונית **State** תוכלי לראות את הנתונים השמורים תחת `eventsApi`. בגרסאות עדכניות של התוסף אפשר לבחור בתפריט התצוגה גם **RTK Query**.
4. צרי בפרויקט תיקייה בשם `screenshots`, ושמרי בה **לפחות 3 צילומי מסך** של התוסף, לדוגמה:
   - `1-get-events.png`: אחרי טעינת האירועים, הפעולה `eventsApi/executeQuery/fulfilled` והנתונים שהתקבלו.
   - `2-add-event.png`: אחרי הוספת אירוע, הפעולה `eventsApi/executeMutation/fulfilled`.
   - `3-refetch.png`: ה-state אחרי השליפה מחדש, כשהאירוע החדש מופיע בנתונים.

## הכנה

1. בדף המאגר ב-GitHub לחצי **Use this template** ואז **Create a new repository**.
2. בצעי `git clone` למאגר שיצרת, ופתחי את התיקייה ב-VS Code.
3. הריצי `npm install` ואז `npm run dev`, ופתחי את הכתובת שמוצגת בטרמינל. אמור להופיע לוח שנה ריק.
4. בכל מקום בקוד שמסומן `TODO` ומספר, יש משימה עבורך.

### פרטי השרת

כתובת השרת: `https://adi-teacher-api.onrender.com`

**חשוב:** בכל בקשה לשרת יש לשלוח header בשם `x-api-key` שערכו השם שלך. כך כל תלמידה רואה ומעדכנת רק את האירועים שלה.
השתמשי באותו שם בדיוק בכל הבקשות, ובחרי שם ייחודי (שם פרטי ושם משפחה באנגלית בלבד, בלי רווחים; אותיות בעברית אינן נתמכות ב-header).

| שיטה | כתובת | תיאור |
|---|---|---|
| GET | `/events` | החזרת אירוע ברירת המחדל וכל האירועים שלך |
| GET | `/events/:id` | החזרת אירוע לפי id |
| POST | `/events` | הוספת אירוע חדש (ב-body: `title`, `start`, `end`) |
| PUT | `/events/:id` | עדכון אירוע שלך לפי id |
| DELETE | `/events/:id` | מחיקת אירוע שלך לפי id |

בלוח מוצג לכולן אירוע לדוגמה בתאריך של היום. אי אפשר לעדכן או למחוק אותו.

דוגמה לאירוע שחוזר מהשרת:

<div dir="ltr">

```json
{
  "_id": "665f...",
  "title": "פגישה",
  "start": "2026-12-17T09:00:00.000Z",
  "end": "2026-12-17T10:00:00.000Z"
}
```

</div>

שימי לב: השרת רץ בחינם ב-Render, ולכן הפנייה הראשונה עשויה להימשך עד דקה. זה בסדר.

## חלק א' - הגדרת RTK Query

1. התקיני את הספריות: `npm i @reduxjs/toolkit react-redux`
2. **TODO 1:** צרי תיקייה `src/app` ובתוכה קובץ `eventsApi.js`.
3. בראש הקובץ הגדירי קבוע עם השם שלך:

<div dir="ltr">

```js
const API_KEY = "YourName";
```

</div>

4. ייבאי `createApi` ו-`fetchBaseQuery` מ-`@reduxjs/toolkit/query/react`, וצרי באמצעותם את `eventsApi` עם:
   - `reducerPath` בשם `"eventsApi"`
   - `baseQuery` שמוגדר עם כתובת השרת (`baseUrl`) ועם `prepareHeaders`, שמוסיף את ה-header לכל בקשה:

<div dir="ltr">

```js
baseQuery: fetchBaseQuery({
  baseUrl: "https://adi-teacher-api.onrender.com",
  prepareHeaders: (headers) => {
    headers.set("x-api-key", API_KEY);
    return headers;
  },
}),
```

</div>

   - `tagTypes` שמכיל את `"Events"`
5. הגדירי בתוך `endpoints` את הנקודה הראשונה, `getEvents`, מסוג **query**:
   - פונה בשיטת GET לכתובת `/events`
   - מוגדר בה `providesTags: ["Events"]`
6. הגדירי את הנקודה השנייה, `addEvent`, מסוג **mutation**:
   - מקבלת אובייקט אירוע חדש ושולחת אותו ב-POST לכתובת `/events` (בעזרת `url`, `method` ו-`body`)
   - מוגדר בה `invalidatesTags: ["Events"]`
7. ייצאי את ה-hooks שנוצרו אוטומטית: `useGetEventsQuery`, `useAddEventMutation`.
8. צרי קובץ `src/app/store.js` ובו `configureStore` שמכיל:
   - ב-`reducer`: את `eventsApi.reducer` תחת המפתח `eventsApi.reducerPath`
   - ב-`middleware`: את `eventsApi.middleware` (בעזרת `getDefaultMiddleware().concat(...)`)
9. **TODO 2:** בקובץ `main.jsx` עטפי את `<App />` ב-`<Provider store={store}>`.
10. בצעי קומיט.

## חלק ב' - הבאת האירועים (GET)

1. **TODO 3:** בקומפוננטה `Calendar`:
   - ייבאי את `useGetEventsQuery`.
   - החליפי את שלוש השורות שמגדירות `events`, `isLoading`, `isError` בקריאה ל-hook. השתמשי בהשמה לפי מבנה (destructuring), וקראי ל-`data` בשם `events` עם ערך ברירת מחדל של מערך ריק:

<div dir="ltr">

```js
const { data: events = [], isLoading, isError } = useGetEventsQuery();
```

</div>

2. רענני את הדפדפן. בתאריך של היום אמור להופיע אירוע לדוגמה.
3. פתחי בדפדפן את לשונית Network, וודאי שיש בקשת GET ל-`/events`, ושב-Request Headers מופיע `x-api-key` עם השם שלך.
4. בדיקת שגיאה: שני זמנית את ה-`baseUrl` לכתובת שגויה, וראי שמופיעה הודעת השגיאה בלוח. החזירי את הכתובת הנכונה.
5. בצעי קומיט.

## חלק ג' - הוספת אירוע (POST)

1. **TODO 4:** בקומפוננטה `EventForm`:
   - ייבאי את `useAddEventMutation`.
   - החליפי את שתי השורות שמגדירות `isLoading` ו-`isError` בקריאה ל-hook. שימי לב: ה-hook מחזיר **מערך** - הפונקציה לשליחה, ואובייקט עם המצב:

<div dir="ltr">

```js
const [addEvent, { isLoading, isError }] = useAddEventMutation();
```

</div>

   - בפונקציה `handleSubmit` שלחי את `newEvent` לשרת בעזרת `await addEvent(newEvent).unwrap()` בתוך `try/catch`.
   - לאחר הצלחה: נקי את שדה הכותרת, והציגי את ההודעה "האירוע נוסף ✔".
2. לחצי על יום בלוח, מלאי שם אירוע והוסיפי.
3. **שימי לב:** האירוע מופיע בלוח מיד, ואת הלוח לא עדכנת בעצמך באף מקום בקוד. בלשונית Network וודאי שאחרי ה-POST נשלחה בקשת GET חדשה. זה קרה בזכות `invalidatesTags`.
4. בדיקת מצב טעינה: האם הכפתור נעול ומציג "מוסיף..." בזמן השליחה?
5. בצעי קומיט.

## חלק ד' - שאלות הבנה

ענו בקצרה, במילים שלך וללא AI, בקובץ Word בשם `answers.docx` (מחוץ לתיקיית הפרויקט, אין להעלות אותו ל-GitHub):

1. מה ההבדל בין `builder.query` ל-`builder.mutation`, ומתי משתמשים בכל אחד?
2. מה היה קורה בלוח אם היינו מוחקות את `invalidatesTags` מה-mutation?
3. הקומפוננטות `Calendar` ו-`EventForm` לא מתקשרות ביניהן ישירות. איך האירוע החדש בכל זאת מגיע ללוח?

## הוראות הגשה

ההגשה היא **באתר שלי**, ויש להגיש בו 2 דברים:

1. **קישור ל-GitHub** של הפרויקט, כולל התיקייה `screenshots` עם לפחות 3 צילומי מסך של התוסף (בלי `node_modules`).
2. **קובץ Word** (`answers.docx`) עם התשובות לשאלות ההבנה. את הקובץ הזה **אין להעלות ל-GitHub**.

**בהצלחה רבה!**

</div>
