# Hello World dengan Next.js

Aplikasi web sederhana menggunakan Next.js dan Node.js.

## Persyaratan

- Node.js v16 atau lebih tinggi
- npm atau yarn

## Instalasi

1. Clone atau download project ini
2. Masuk ke direktori project:
   ```bash
   cd project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Menjalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda untuk melihat hasilnya.

## Build untuk Production

```bash
npm run build
npm start
```

## Struktur Folder

```
project/
├── app/
│   ├── layout.js          # Layout global aplikasi
│   ├── page.js            # Halaman utama (Home)
│   ├── page.module.css    # CSS untuk halaman utama
│   └── globals.css        # CSS global
├── public/                # File statis (images, icons, dll)
├── node_modules/          # Dependencies (dibuat saat npm install)
├── package.json           # Konfigurasi project dan dependencies
├── next.config.js         # Konfigurasi Next.js
└── README.md             # File dokumentasi ini
```

## Teknologi yang Digunakan

- **Next.js**: React framework untuk production
- **React**: Library untuk membuat UI
- **Node.js**: JavaScript runtime untuk server-side

## Dokumentasi

Untuk informasi lebih lanjut tentang Next.js, kunjungi [Next.js Documentation](https://nextjs.org/docs)
