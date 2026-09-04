# Todo Web App (Express + Sequelize + PostgreSQL) - PAW Week 9

Aplikasi Todo List lengkap dengan arsitektur MVC (Model-View-Controller), otentikasi session-based, ORM Sequelize untuk PostgreSQL, model tambahan **Category**, serta antarmuka web modern responsif dengan **EJS & Tailwind CSS**.

## Struktur Folder
```
PAW-ANTARA-WEEK9-20240140021/
├── app.js                  # entry point server Express & View Engine
├── config/
│   └── database.js         # konfigurasi koneksi Sequelize PostgreSQL
├── models/
│   ├── user.model.js       # model User (id, username, password)
│   ├── todo.model.js       # model Todo (id, title, desc, priority, due_date, is_done, category_id, user_id)
│   ├── category.model.js   # model Category (id, name, color, user_id) [NEW]
│   └── index.js            # relasi antar model
├── controllers/
│   ├── auth.controller.js  # controller auth (register, login, logout, me)
│   ├── todo.controller.js  # controller CRUD Todo dengan filter & eager loading
│   └── category.controller.js # controller CRUD Kategori [NEW]
├── middlewares/
│   └── auth.middleware.js  # verifikasi session login
├── routes/
│   ├── auth.routes.js      # routing otentikasi
│   ├── todo.routes.js      # routing CRUD Todo
│   └── category.routes.js  # routing CRUD Kategori [NEW]
├── views/
│   └── index.ejs           # antarmuka web SPA (Login, Register, Dashboard Todo, Modals) [NEW]
├── seeders/
│   └── seed.js             # data dummy user, kategori, dan todo lengkap
├── utils/
│   └── response.js         # format response API seragam
├── .env.example
├── package.json
└── README.md
```

## Fitur Unggulan
1. **Model & Relasi Lengkap**:
   - `User` 1:N `Todo`
   - `User` 1:N `Category`
   - `Category` 1:N `Todo` (dengan onDelete SET NULL)
2. **Todo Management**:
   - Judul, Deskripsi, Prioritas (High, Medium, Low), Deadline/Due Date, Kategori dengan badge warna khusus, dan Status Selesai/Belum.
3. **Pencarian & Multi-Filter**:
   - Filter status (Semua, Aktif, Selesai), filter per kategori, filter prioritas, dan live keyword search.
4. **Category Management**:
   - Tambah kategori baru dengan pemilih warna, edit, dan hapus kategori.
5. **Antarmuka Web Modern**:
   - Dibangun dengan EJS + Tailwind CSS + FontAwesome + SweetAlert2.
   - Quick Demo Login untuk pengujian instan.
   - Kartu statistik progres (Total, Selesai, Belum Selesai, Prioritas Tinggi).

---

## Cara Install & Menjalankan

### 1. Buat Database PostgreSQL
```sql
CREATE DATABASE todo_db;
```

### 2. Konfigurasi Environment (`.env`)
Salin `.env.example` menjadi `.env` lalu sesuaikan kredensial PostgreSQL Anda:
```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_db
DB_USER=postgres
DB_PASS=password_postgres_kamu

SESSION_SECRET=super-secret-paw-antara-week9-session-key
```

### 3. Install Dependensi
```bash
npm install
```

### 4. Isi Data Awal (Seeding)
Jalankan seeder untuk mengisi data user demo, kategori, dan todo:
```bash
npm run seed
```

**Akun Demo yang Disediakan:**
- Username: `rizki` | Password: `password123`
- Username: `budi`  | Password: `password123`
- Username: `wanda` | Password: `password123`

### 5. Jalankan Aplikasi
Mode development (menggunakan nodemon):
```bash
npm run dev
```
Atau mode standar:
```bash
npm start
```
Buka browser di: [http://localhost:3000](http://localhost:3000)

---

## Daftar Endpoint API

### 1. Auth
| Method | Endpoint | Body | Keterangan |
|---|---|---|---|
| POST | `/api/auth/register` | `{ "username": "...", "password": "..." }` | Daftar user baru |
| POST | `/api/auth/login` | `{ "username": "...", "password": "..." }` | Login user & set session |
| POST | `/api/auth/logout` | `-` | Hapus session user |
| GET | `/api/auth/me` | `-` | Cek status user login aktif |

### 2. Todo (Wajib Login)
| Method | Endpoint | Body / Query | Keterangan |
|---|---|---|---|
| GET | `/api/todos` | Query: `?status=...&priority=...&category_id=...&search=...` | Ambil semua todo milik user login |
| POST | `/api/todos` | `{ "title": "...", "description": "...", "priority": "...", "due_date": "...", "category_id": 1 }` | Tambah todo baru |
| PUT | `/api/todos/:id` | `{ "title": "...", "is_done": true, ... }` | Update data todo |
| DELETE | `/api/todos/:id` | `-` | Hapus data todo |

### 3. Category (Wajib Login)
| Method | Endpoint | Body | Keterangan |
|---|---|---|---|
| GET | `/api/categories` | `-` | Ambil daftar kategori milik user |
| POST | `/api/categories` | `{ "name": "Kuliah", "color": "#3b82f6" }` | Tambah kategori baru |
| PUT | `/api/categories/:id` | `{ "name": "...", "color": "..." }` | Update nama / warna kategori |
| DELETE | `/api/categories/:id` | `-` | Hapus kategori |

---

## Format Response API
Semua respon API mengembalikan format JSON konsisten:
```json
{
  "code": 200,
  "success": true,
  "message": "...",
  "data": { ... }
}
```
Bukti Screenshoot sesuai endpoint

Daftar user baru:
<img width="1917" height="1078" alt="Screenshot 2026-09-04 140734" src="https://github.com/user-attachments/assets/fb2c76a4-53c8-4f83-ac16-5235ea3c78da" />

Login user & set session:
<img width="1917" height="1078" alt="Screenshot 2026-09-04 140807" src="https://github.com/user-attachments/assets/5a87572d-61a8-472b-8f51-94129ddc1120" />

Hapus session user
<img width="1917" height="1078" alt="Screenshot 2026-09-04 140820" src="https://github.com/user-attachments/assets/ea0d66f7-1ad9-4598-9c80-087e97634935" />

List semua todo user
<img width="1917" height="1077" alt="Screenshot 2026-09-04 141500" src="https://github.com/user-attachments/assets/1e808183-58dd-4eae-ab82-30d7f9b16ea2" />

Tambah todo baru
<img width="1917" height="1078" alt="Screenshot 2026-09-04 141650" src="https://github.com/user-attachments/assets/b6284c07-3651-45a4-bb7c-021d5e6bef18" />

Update todo
<img width="1917" height="1075" alt="Screenshot 2026-09-04 141749" src="https://github.com/user-attachments/assets/5529b6fc-787b-426e-b836-5f5a7ca7e19a" />

Hapus todo
<img width="1893" height="1031" alt="Screenshot 2026-09-04 141800" src="https://github.com/user-attachments/assets/aef96606-3ca6-4b98-9cb9-5f51e894a214" />







