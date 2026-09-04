require("dotenv").config();
const bcrypt = require("bcrypt");
const { sequelize, User, Todo, Category } = require("../models");

const SALT_ROUNDS = 10;

async function seed() {
  try {
    await sequelize.authenticate();
    console.log("Koneksi database berhasil");

    // Pastikan tabel sudah tersinkronisasi
    await sequelize.sync({ alter: true });

    // Password hashed default untuk semua user: "password123"
    const hashedPassword = await bcrypt.hash("password123", SALT_ROUNDS);

    // Upsert User dummy
    const [user1] = await User.findOrCreate({
      where: { username: "rizki" },
      defaults: { password: hashedPassword },
    });

    const [user2] = await User.findOrCreate({
      where: { username: "budi" },
      defaults: { password: hashedPassword },
    });

    const [user3] = await User.findOrCreate({
      where: { username: "wanda" },
      defaults: { password: hashedPassword },
    });

    console.log("User dummy siap:", user1.username, ",", user2.username, ",", user3.username);

    // ==========================================
    // SEED KATEGORI
    // ==========================================
    // Kategori User 1 (rizki)
    const [catKuliahRizki] = await Category.findOrCreate({
      where: { name: "Kuliah", user_id: user1.id },
      defaults: { color: "#3b82f6" }, // Blue
    });
    const [catKerjaRizki] = await Category.findOrCreate({
      where: { name: "Pekerjaan", user_id: user1.id },
      defaults: { color: "#10b981" }, // Green
    });
    const [catPribadiRizki] = await Category.findOrCreate({
      where: { name: "Pribadi", user_id: user1.id },
      defaults: { color: "#8b5cf6" }, // Purple
    });
    const [catPawRizki] = await Category.findOrCreate({
      where: { name: "Proyek PAW", user_id: user1.id },
      defaults: { color: "#f59e0b" }, // Amber
    });

    // Kategori User 2 (budi)
    const [catSkripsiBudi] = await Category.findOrCreate({
      where: { name: "Skripsi", user_id: user2.id },
      defaults: { color: "#ef4444" }, // Red
    });
    const [catFreelanceBudi] = await Category.findOrCreate({
      where: { name: "Freelance", user_id: user2.id },
      defaults: { color: "#06b6d4" }, // Cyan
    });
    const [catHobiBudi] = await Category.findOrCreate({
      where: { name: "Hobi", user_id: user2.id },
      defaults: { color: "#ec4899" }, // Pink
    });

    // Kategori User 3 (wanda)
    const [catPawWanda] = await Category.findOrCreate({
      where: { name: "Kuliah PAW", user_id: user3.id },
      defaults: { color: "#6366f1" }, // Indigo
    });
    const [catTugasAkhirWanda] = await Category.findOrCreate({
      where: { name: "Tugas Akhir", user_id: user3.id },
      defaults: { color: "#f43f5e" }, // Rose
    });
    const [catOrganisasiWanda] = await Category.findOrCreate({
      where: { name: "Organisasi", user_id: user3.id },
      defaults: { color: "#10b981" }, // Emerald
    });
    const [catSelfWanda] = await Category.findOrCreate({
      where: { name: "Self Improvement", user_id: user3.id },
      defaults: { color: "#8b5cf6" }, // Violet
    });

    console.log("Kategori dummy berhasil dibuat");

    // ==========================================
    // SEED TODOS
    // ==========================================
    // Bersihkan atau isi todos dummy jika kosong
    const totalTodos = await Todo.count();
    if (totalTodos === 0) {
      // Todos Rizki
      await Todo.bulkCreate([
        {
          title: "Mengerjakan Tugas PAW Week 9 (Sequelize & CRUD)",
          description: "Lengkapi model Category, controller CRUD ORM, dan tampilan web antarmuka.",
          priority: "high",
          due_date: "2026-09-10",
          is_done: true,
          category_id: catPawRizki.id,
          user_id: user1.id,
        },
        {
          title: "Membaca dokumentasi Express & PostgreSQL",
          description: "Pelajari cara kerja session-based auth dan relasi ORM Sequelize.",
          priority: "medium",
          due_date: "2026-09-08",
          is_done: true,
          category_id: catKuliahRizki.id,
          user_id: user1.id,
        },
        {
          title: "Membuat UI responsif dengan Tailwind CSS",
          description: "Tambahkan filter status/kategori, badge prioritas, statistik, dan modal interaktif.",
          priority: "high",
          due_date: "2026-09-12",
          is_done: false,
          category_id: catPawRizki.id,
          user_id: user1.id,
        },
        {
          title: "Belanja kebutuhan bulanan",
          description: "Beli sabun, deterjen, kopi sachet, dan camilan untuk di kosan.",
          priority: "low",
          due_date: "2026-09-15",
          is_done: false,
          category_id: catPribadiRizki.id,
          user_id: user1.id,
        },
        {
          title: "Review Pull Request rekan tim",
          description: "Periksa fungsionalitas CRUD dan penanganan error handling.",
          priority: "medium",
          due_date: "2026-09-14",
          is_done: false,
          category_id: catKerjaRizki.id,
          user_id: user1.id,
        },
        {
          title: "Olahraga jogging sore",
          description: "Minimal 30 menit atau 4 km di lapangan untuk menjaga kebugaran.",
          priority: "low",
          due_date: "2026-09-09",
          is_done: true,
          category_id: catPribadiRizki.id,
          user_id: user1.id,
        },
        {
          title: "Persiapan presentasi demo project",
          description: "Siapkan slide presentasi dan skenario demo pengujian Todo App.",
          priority: "high",
          due_date: "2026-09-20",
          is_done: false,
          category_id: catPawRizki.id,
          user_id: user1.id,
        },
      ]);

      // Todos Wanda
      await Todo.bulkCreate([
        {
          title: "Implementasi CRUD Todo dengan ORM Sequelize",
          description: "Pastikan semua operasi Create, Read, Update, Delete berjalan sesuai kontrak API.",
          priority: "high",
          due_date: "2026-09-06",
          is_done: true,
          category_id: catPawWanda.id,
          user_id: user3.id,
        },
        {
          title: "Desain Tampilan Web Todo Berbasis Tailwind CSS",
          description: "Buat halaman login, registrasi, statistik todo, filter kategori, dan modal form.",
          priority: "high",
          due_date: "2026-09-07",
          is_done: true,
          category_id: catPawWanda.id,
          user_id: user3.id,
        },
        {
          title: "Integrasi Relasi Model Category & Todo",
          description: "Hubungkan model Category ke Todo dengan Sequelize ForeignKey dan relasi 1:N.",
          priority: "medium",
          due_date: "2026-09-08",
          is_done: true,
          category_id: catPawWanda.id,
          user_id: user3.id,
        },
        {
          title: "Pengujian Endpoint API & Session Cookies",
          description: "Uji register, login, logout, get/add/update/delete todo & category.",
          priority: "high",
          due_date: "2026-09-11",
          is_done: false,
          category_id: catPawWanda.id,
          user_id: user3.id,
        },
        {
          title: "Belajar materi deployment dan containerization Docker",
          description: "Baca dokumentasi setup container untuk PostgreSQL dan Node.js.",
          priority: "medium",
          due_date: "2026-09-18",
          is_done: false,
          category_id: catSelfWanda.id,
          user_id: user3.id,
        },
        {
          title: "Beli buku pemrograman web modern",
          description: "Cari referensi arsitektur MVC dan REST API di toko buku.",
          priority: "low",
          due_date: "2026-09-25",
          is_done: false,
          category_id: catSelfWanda.id,
          user_id: user3.id,
        },
        {
          title: "Rapat koordinasi mingguan panitia workshop",
          description: "Bahas timeline kegiatan, pembagian divisi, dan konfirmasi pemateri.",
          priority: "medium",
          due_date: "2026-09-13",
          is_done: false,
          category_id: catOrganisasiWanda.id,
          user_id: user3.id,
        },
        {
          title: "Penyusunan Bab 1 Proposal Tugas Akhir",
          description: "Tulis latar belakang masalah, rumusan masalah, dan tujuan penelitian.",
          priority: "high",
          due_date: "2026-09-30",
          is_done: false,
          category_id: catTugasAkhirWanda.id,
          user_id: user3.id,
        },
      ]);

      // Todos Budi
      await Todo.bulkCreate([
        {
          title: "Bimbingan Bab 3 Metodologi Penelitian",
          description: "Konsultasi diagram use case dan ERD sistem dengan dosen pembimbing.",
          priority: "high",
          due_date: "2026-09-09",
          is_done: true,
          category_id: catSkripsiBudi.id,
          user_id: user2.id,
        },
        {
          title: "Finishing Project Landing Page Klien",
          description: "Deploy ke hosting dan kirim invoice pembayaran.",
          priority: "high",
          due_date: "2026-09-12",
          is_done: false,
          category_id: catFreelanceBudi.id,
          user_id: user2.id,
        },
        {
          title: "Latihan gitar lagu baru",
          description: "Pelajari chord dan fingerstyle lagu acoustic pop.",
          priority: "low",
          due_date: "2026-09-16",
          is_done: false,
          category_id: catHobiBudi.id,
          user_id: user2.id,
        },
      ]);

      console.log("Todo dummy lengkap berhasil dibuat!");
    } else {
      console.log("Data todo sudah ada (" + totalTodos + " item).");
    }

    console.log("\n=================================");
    console.log("Seeding selesai dengan sukses! ✅");
    console.log("=================================");
    console.log("Akun yang tersedia untuk login:");
    console.log("1. username: rizki   | password: password123");
    console.log("2. username: budi    | password: password123");
    console.log("3. username: wanda   | password: password123");
    console.log("=================================\n");

    process.exit(0);
  } catch (err) {
    console.error("Gagal seeding:", err.message);
    process.exit(1);
  }
}

seed();
