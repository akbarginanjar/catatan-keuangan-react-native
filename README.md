# Catatan Keuangan React Native + Firebase

Aplikasi React Native (Expo) untuk mencatat pemasukan dan pengeluaran dengan penyimpanan data real-time di Firebase Firestore.

## Fitur
- Tambah transaksi pemasukan atau pengeluaran.
- Hitung total pemasukan, pengeluaran, dan saldo otomatis.
- Lihat riwayat transaksi secara real-time.
- Hapus transaksi.

## Setup
1. Install dependency:
   ```bash
   npm install
   ```
2. Buat project Firebase lalu aktifkan **Cloud Firestore**.
3. Isi environment variable Firebase di file `.env`:
   ```bash
   EXPO_PUBLIC_FIREBASE_API_KEY=...
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   EXPO_PUBLIC_FIREBASE_APP_ID=...
   ```
4. Jalankan aplikasi:
   ```bash
   npm run start
   ```

## Struktur sederhana
- `App.js` -> tampilan utama, ringkasan saldo, dan list transaksi.
- `src/components/TransactionForm.js` -> form input transaksi.
- `src/services/transactionService.js` -> operasi CRUD Firestore.
- `src/config/firebase.js` -> inisialisasi Firebase.
