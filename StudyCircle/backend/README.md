# StudyCircle Backend (modular)

Express + MongoDB (Mongoose) + JWT API for your existing StudyCircle React/Vite frontend.
**It is built to match the API calls your frontend already makes. No frontend file needs to change.**

## 1. Put it in your project (Windows)

Your project already has a `backend` folder containing a single `server.js`. This ZIP replaces it
with a modular version.

1. Close any running backend terminal (Ctrl+C).
2. Open your `StudyCircle` project folder in File Explorer.
3. Right-click `StudyCircle-backend-modular.zip` → **Extract All…**
4. Extract into the **StudyCircle** folder (the one that contains `frontend` and `backend`).
   The ZIP contains a top-level `backend` folder, so Windows will offer to **merge/replace**: choose **Replace the files in the destination**.
   - Your existing `backend/.env`, `Dockerfile` and `node_modules` are not in the ZIP and are left untouched.
   - The old `server.js` is replaced; its logic now lives in `backend/src/`.
5. Do not touch the `frontend` folder.

## 2. MongoDB and `.env`

Choose one option:

- **Local MongoDB**: install MongoDB Community Server (run as a Windows service). Connection string: `mongodb://127.0.0.1:27017/studycircle`
- **MongoDB Atlas (cloud)**: create a free cluster, add a database user, allow your IP under *Network Access*, then copy the connection string (`mongodb+srv://USER:PASSWORD@cluster.mongodb.net/studycircle`).
- **Docker**: `docker compose up` from the project root also works (unchanged).

Then, in VS Code's terminal:

```powershell
cd backend
npm install
Copy-Item .env.example .env     # skip if you already have a .env
```

Edit `backend/.env`:

| Variable | Meaning |
|---|---|
| `PORT` | API port (default `5000`) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Random secret, **at least 32 characters** (the server refuses to start otherwise) |
| `CLIENT_ORIGIN` | Frontend URL for CORS (default `http://localhost:5173`; separate several with commas) |

Generate a secret: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

## 3. Run

```powershell
# terminal 1
cd backend
npm run dev

# terminal 2
cd frontend
npm run dev
```

Check http://localhost:5000/api/health → `{"status":"ok","service":"StudyCircle API"}`.
The frontend uses `http://localhost:5000/api` by default; to change it, set `VITE_API_URL` in the frontend environment (no code change).

## 4. API contract (taken from the frontend source)

Errors are always `{ "message": "..." }`. Protected routes need `Authorization: Bearer <token>` (the frontend's `api.js` sends the `sc_token` from localStorage).

| Method & path | Auth | Request body | Response |
|---|---|---|---|
| GET `/api/health` | – | – | `{status, service}` |
| POST `/api/auth/register` | – | `{name, email, password, department, interests[]}` | 201 `{token, user:{id,name,email,department,interests}}` |
| POST `/api/auth/login` | – | `{email, password}` | `{token, user:{id,...}}` |
| GET `/api/users/profile` | ✔ | – | user object (`_id, id, name, email, department, interests`), no password |
| PUT `/api/users/profile` | ✔ | `{name, department, interests[]}` | updated user object |
| GET `/api/groups` | – | – | array of `{_id,name,subject,description,createdBy:{name},members:[{_id,name}]}` |
| POST `/api/groups` | ✔ | `{name, subject, description}` | 201 group |
| POST `/api/groups/:id/join` · `/leave` | ✔ | – | updated group |
| GET `/api/discussions` | – | – | array of `{_id,title,content,subject,createdBy:{name},answers:[{content,createdBy:{name}}]}` |
| POST `/api/discussions` | ✔ | `{title, content, subject}` | 201 discussion |
| POST `/api/discussions/:id/answers` | ✔ | `{content}` | 201 discussion with answers |
| GET `/api/resources` | – | – | array of `{_id,title,url,subject,uploadedBy:{name}}` |
| POST `/api/resources` | ✔ | `{title, url, subject}` | 201 resource |
| GET `/api/sessions` | – | – | array of `{_id,title,subject,scheduledAt,meetingLink,createdBy:{name}}`, soonest first |
| POST `/api/sessions` | ✔ | `{title, subject, scheduledAt, meetingLink}` | 201 session |

List endpoints return **plain arrays** (the dashboard uses `data.length`). Lists are public; creating, joining and replying needs login.

## 5. Assumptions (please read)

- **Same data as before.** Model/collection names are unchanged (`users`, `groups`, `discussions`, `resources`, `studysessions`), so existing data keeps working.
- **`id` vs `_id`.** Login/register return `user.id` (the frontend compares it to `member._id`); profile returns `_id` and, additionally, `id`.
- **Sessions** shows sessions from 24 hours ago onward (so one that just started is still visible).
- **Session times**: the form sends a `datetime-local` value (no timezone), which the server reads in *its own* timezone.
- **Meeting link** is optional. A link typed without `http(s)://` gets `https://` added; non-http(s) links such as `javascript:` are rejected (the frontend renders it as a clickable link).
- **Resource URL** must start with `http://` or `https://`.
- Blank entries in interests (e.g. `"AI, , Math"`) are dropped.
- Login/register are limited to 50 failed attempts per 15 minutes per IP; everything else to 300 requests per 15 minutes.
- Any signed-in user can leave a group, including its creator (same as before).

## 6. Structure

```
backend/
├── server.js                 # starts the server
└── src/
    ├── app.js                # middleware + routes
    ├── config/database.js
    ├── models/               # User, Group, Discussion, Resource, StudySession
    ├── controllers/          # auth, user, group, discussion, resource, session
    ├── routes/               # one router per resource
    └── middleware/           # authMiddleware, validate, errorMiddleware
```

## Troubleshooting

- **"Set JWT_SECRET (32+ characters)"** → fix `backend/.env`.
- **"MongoDB connection failed"** → MongoDB isn't running, or `MONGODB_URI` / Atlas IP allow-list is wrong.
- **CORS error in the browser** → `CLIENT_ORIGIN` must exactly match the address in your browser bar (e.g. `http://localhost:5173`, not `127.0.0.1`).
- **Port already in use** → close the old backend terminal, or change `PORT`.
