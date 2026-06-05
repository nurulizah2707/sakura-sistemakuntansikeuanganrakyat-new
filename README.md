# Sakura - Sistem Akuntansi Keuangan Rakyat

Website akuntansi sederhana dan mudah untuk mengelola keuangan dengan fitur lengkap.

## Fitur Utama

- 📊 Manajemen aset dan inventaris
- 💰 Pencatatan pemasukan dan pengeluaran
- 👥 Manajemen pengguna dengan role-based access control
- 🔐 Autentikasi dan otorisasi
- 📱 Interface yang user-friendly
- 📈 Laporan dan analisis keuangan

## Teknologi yang Digunakan

- **Frontend**: Next.js 14, React, TypeScript, CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL dengan Drizzle ORM
- **Autentikasi**: Better Auth

## Instalasi

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- npm atau yarn

### Setup Project

1. Clone repository
```bash
git clone https://github.com/nurulizah2707/sakura-sistemakuntansikeuanganrakyat-new.git
cd sakura-sistemakuntansikeuanganrakyat-new
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
```bash
cp .env.example .env.local
```

4. Configure `.env.local`:
```
DATABASE_URL=postgresql://user:password@localhost:5432/sakura
NEXTAUTH_SECRET=your-secret-key
```

5. Setup database
```bash
npm run db:push
```

6. Run development server
```bash
npm run dev
```

Aplikasi akan tersedia di `http://localhost:3000`

## Struktur Direktori

```
├── app/                 # Next.js app directory
├── components/          # React components
├── lib/                 # Utility functions
│   ├── db/             # Database connection & schema
│   ├── auth/           # Authentication logic
│   └── ...
├── public/             # Static assets
├── styles/             # Global styles
└── types/              # TypeScript type definitions
```

## Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Database commands
npm run db:push      # Push schema changes to database
npm run db:studio    # Open Drizzle Studio
```

## Database Schema

Project menggunakan Drizzle ORM dengan PostgreSQL. Schema mencakup:

- **Users**: Manajemen user dengan role-based access
- **Sessions**: Session management
- **Assets**: Pencatatan aset
- **Income/Expense Categories**: Kategori pemasukan dan pengeluaran
- **Activity Logs**: Log aktivitas user

Lihat `lib/db/schema.ts` untuk detail lengkap.

## Authentication

Menggunakan Better Auth untuk:
- Sign up dan sign in
- Email verification
- Password reset
- Session management
- Role-based permissions

## Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

Proyek ini adalah proprietary. Hubungi maintainer untuk informasi lisensi.

## Kontak

- Email: nurulizah2707@gmail.com
- GitHub: [@nurulizah2707](https://github.com/nurulizah2707)
