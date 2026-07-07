# Inventory Management System

Aplikasi manajemen inventaris berbasis web dengan arsitektur Frontend dan Backend terpisah, implementasi konsep Java Modern (OOP, Collection Framework, Lambda Expression, Stream API).

## ERD

![ERD](./assets/erd.png)

## Flowchart

![Flowchart](./assets/flowchart.png)

## Use Case Diagram

![Use Case Diagram](./assets/use_case_diagram.png)

## Struktur Project

![Struktur Project](./assets/structure.png)

---

## 1. Tech Stack

### Backend

| Komponen        | Teknologi                           |
| --------------- | ----------------------------------- |
| Bahasa          | Java 21                             |
| Framework       | Spring Boot 3.3.4                   |
| ORM             | Spring Data JPA (Hibernate)         |
| Database        | MySQL                               |
| Migration       | Flyway                              |
| Keamanan        | Spring Security + JWT (jjwt 0.12.6) |
| Validasi        | Jakarta Validation                  |
| Boilerplate     | Lombok                              |
| Dokumentasi API | springdoc-openapi (Swagger UI)      |
| Build Tool      | Maven                               |

### Frontend

| Komponen         | Teknologi                                 |
| ---------------- | ----------------------------------------- |
| Framework        | Angular 18/19 (standalone components)     |
| Bahasa           | TypeScript                                |
| Styling          | Tailwind CSS v4                           |
| State Management | Angular Signals (bukan NgRx/Context)      |
| HTTP Client      | Angular HttpClient + Interceptors         |
| Routing          | Angular Router (lazy loading per halaman) |
| Grafik           | ng2-charts (Chart.js)                     |
| Ikon             | lucide-angular                            |

---

## 2. Fitur yang Sudah Diimplementasikan

### Autentikasi & Otorisasi

- Register (selalu jadi role **STAFF**, tidak bisa memilih role sendiri)
- Login dengan JWT (stateless, expiry 24 jam)
- Logout
- Role **ADMIN** vs **STAFF**:
  - ADMIN: lihat semua data transaksi, kelola semua data
  - STAFF: hanya lihat & hapus transaksi miliknya sendiri; Master Barang tetap bisa diakses penuh oleh kedua role
- Akun ADMIN pertama dibuat otomatis lewat _seeder_ (`admin@inventory.local` / `Admin123!`) — **ganti password ini sebelum deployment**

### Master Barang

- CRUD lengkap (Create, Read, Update, Soft Delete via `is_active`)
- Search (nama/kode barang), pagination, sorting
- Validasi form dua lapis (frontend Angular Validators + backend Jakarta Validation)
- Badge "stok menipis" otomatis (threshold hardcoded: stok < 10)

### Barang Masuk & Barang Keluar

- Form pencatatan transaksi dengan modal
- Validasi stok otomatis (Barang Keluar tidak bisa melebihi stok tersedia — `InsufficientStockException`, HTTP 422)
- Validasi tanggal tidak boleh di masa depan
- Hapus transaksi dengan rollback otomatis ke stok barang
- Ownership-based access: Staff hanya bisa hapus transaksi miliknya sendiri

### Dashboard

- 6 stat card (Total Barang, Total Stok, Jenis Barang, Barang Masuk/Keluar Bulan Ini, Barang Hampir Habis)
- Grafik batang bulanan (Barang Masuk vs Keluar) dengan ng2-charts, adaptif dark mode
- Daftar "Barang Hampir Habis"
- Daftar "Aktivitas Terbaru" (gabungan transaksi masuk & keluar, Stream API)

### UI/UX

- Dark Mode / Light Mode dengan Angular Signals + localStorage, adaptif di semua komponen termasuk chart
- Desain sesuai palet warna: Primary `#2563EB`, Secondary `#64748B`, Success `#22C55E`, Danger `#EF4444`
- Border radius 12px konsisten di semua card/button
- Sidebar dengan menu role-aware (menu "Kelola User" hanya tampil untuk ADMIN)
- Responsive layout dasar

### Kualitas Kode & Testing

- Backend: unit test JUnit + Mockito untuk service layer (`BarangService`, `BarangKeluarService`, `JwtService`), termasuk test Entity untuk validasi stok
- Frontend: unit test Jasmine/Karma untuk custom validators
- Global Exception Handler dengan mapping status code konsisten (400/403/404/409/422/500)
- Environment configuration terpisah (`environment.ts` vs `environment.prod.ts`), tidak ada URL API ter-hardcode

---

## 3. Penerapan Requirement Java Modern

| Konsep                | Lokasi Implementasi                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Inheritance**       | `BaseEntity` (abstract) → di-extend `Barang`, `BarangMasuk`, `BarangKeluar`                                                     |
| **Encapsulation**     | `Barang.tambahStok()`/`kurangiStok()` — validasi stok disembunyikan di dalam entity, tidak bisa dilewati                        |
| **Abstraction**       | Interface `StokTransaksi` dengan kontrak `applyToStock()`                                                                       |
| **Polymorphism**      | `BarangMasuk`/`BarangKeluar` implement `StokTransaksi` dengan efek berlawanan; enum `Role` dengan method override per konstanta |
| **Collection: List**  | Hasil query repository, list DTO response                                                                                       |
| **Collection: Set**   | Dedup kategori barang unik (`DashboardServiceImpl`, `BarangService.getAllKategori()`)                                           |
| **Collection: Map**   | Agregasi grafik bulanan (`Map<Integer, Long>`), JWT custom claims                                                               |
| **Lambda Expression** | `Specification<Barang>` predicate, `Comparator` sorting aktivitas, `Function<Claims, T>` di `JwtService`                        |
| **Stream API**        | Agregasi dashboard (total stok, filter stok menipis, gabung & sort aktivitas dari 2 sumber tabel)                               |
| **RESTful API**       | Seluruh endpoint di bawah `/api/**`, format response konsisten `ApiResponse<T>`                                                 |

---

## 4. Struktur Folder

```
inventory-system/
├── backend/
│   └── src/main/java/com/movyoo/inventory/
│       ├── controller/    service/    repository/    entity/
│       ├── dto/           mapper/     config/         security/
│       └── exception/     util/
└── frontend/
    └── src/app/
        ├── pages/       components/   layouts/    services/
        ├── guards/      interceptors/ models/     utils/
```

---

## 5. Cara Menjalankan di Localhost

### Prasyarat

- Java 21 (JDK)
- Node.js (v18+) & npm
- MySQL/MariaDB berjalan lokal
- Maven (atau pakai `./mvnw` bawaan project)
- Angular CLI: `npm install -g @angular/cli@latest`

### A. Setup Backend

**1. Buat database:**

```sql
CREATE DATABASE inventory_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**2. Masuk folder backend:**

```bash
cd inventory-system/backend
```

**3. Konfigurasi environment variable** (atau edit langsung `application.properties` untuk lokal):

```bash
export DB_PASSWORD=password_mysql_kamu
export JWT_SECRET=ganti-dengan-string-acak-minimal-256-bit
```

Pastikan `application.properties` mengarah ke database yang benar:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/inventory_db?useSSL=false&serverTimezone=Asia/Jakarta
spring.datasource.username=root
```

**4. Jalankan aplikasi:**

```bash
mvn spring-boot:run
```

Flyway akan otomatis menjalankan seluruh migration (`V1`–`V4`) dan membuat tabel. `AdminSeeder` otomatis membuat akun admin default.

**5. Verifikasi:**

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- Login default: `admin@inventory.local` / `Admin123!`

**Menjalankan test backend:**

```bash
mvn test
```

### B. Setup Frontend

**1. Masuk folder frontend:**

```bash
cd inventory-system/frontend
```

**2. Install dependency:**

```bash
npm install
```

**3. Pastikan `environment.ts` mengarah ke backend lokal** (`src/environments/environment.ts`):

```typescript
export const environment = {
  production: false,
  apiUrl: "http://localhost:8080/api",
};
```

**4. Jalankan dev server:**

```bash
ng serve
```

**5. Buka aplikasi:**

```
http://localhost:4200
```

**Menjalankan test frontend:**

```bash
ng test
```

### C. Alur Verifikasi Cepat (Smoke Test)

1. Buka `http://localhost:4200/register` → daftar akun baru (otomatis jadi STAFF) → harus langsung masuk ke Dashboard.
2. Logout, login pakai akun admin default → menu "Kelola User" muncul di Sidebar.
3. Tambah beberapa Barang di menu Master Barang.
4. Catat transaksi Barang Masuk untuk salah satu barang.
5. Catat transaksi Barang Keluar dengan jumlah melebihi stok → harus muncul pesan error stok tidak cukup.
6. Buka Dashboard → pastikan stat card, grafik, dan aktivitas terbaru menampilkan data yang baru diinput.
7. Toggle Dark Mode dari Topbar → pastikan seluruh halaman (termasuk grafik) tetap terbaca jelas.

---
