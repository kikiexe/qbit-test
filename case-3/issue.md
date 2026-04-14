# Case 3: UMKM Web Application

## Deskripsi Tugas
Buatlah minimal 1 halaman untuk memperkenalkan sebuah UMKM. Desain bebas dan buatlah semenarik mungkin. Boleh dibuat sebagai website ataupun mobile app (pilihan bebas). Jika diperlukan, diperbolehkan untuk membuat backend sederhana.

## Panduan Setup Project (Website - React & Express)

Berikut adalah panduan setup dasar untuk membuat aplikasi full-stack menggunakan Frontend berbasis React dan Backend menggunakan Express.

### 1. Persiapan Direktori
Buat dua folder terpisah di dalam direktori `case-3`:
- `frontend/` untuk aplikasi UI (React)
- `backend/` untuk aplikasi API (Express)

---

### 2. Setup Backend (Express)

1. Buka terminal dan masuk ke folder `case-3`, lalu buat folder backend:
   ```bash
   mkdir backend
   cd backend
   ```
2. Inisialisasi project Node.js:
   ```bash
   npm init -y
   ```
3. Install dependencies yang dibutuhkan (Express & CORS):
   ```bash
   npm install express cors
   ```
4. Buat file `index.js` sebagai entry point API:
   ```javascript
   const express = require('express');
   const cors = require('cors');
   const app = express();
   const port = 3000;

   // Middleware
   app.use(cors());
   app.use(express.json());

   // Mock API Endpoint untuk data UMKM
   app.get('/api/products', (req, res) => {
     res.json([
       { id: 1, name: 'Kopi Susu Gula Aren', price: 20000, description: 'Kopi susu dengan gula aren asli.' },
       { id: 2, name: 'Roti Bakar Coklat Keju', price: 25000, description: 'Roti bakar panggang dengan keju lumer.' }
     ]);
   });

   app.listen(port, () => {
     console.log(`Backend server UMKM running on http://localhost:${port}`);
   });
   ```
5. Jalankan server backend:
   ```bash
   node index.js
   ```

---

### 3. Setup Frontend (React menggunakan Vite)

1. Buka terminal (di tab baru), masuk ke direktori `case-3`:
   ```bash
   cd case-3
   ```
2. Buat project React menggunakan Vite:
   ```bash
   npx create-vite@latest frontend --template react
   ```
3. Masuk ke folder frontend dan install dependencies dasar:
   ```bash
   cd frontend
   npm install
   ```
4. (Opsional) Install library tambahan atau setup framework CSS (Contoh: Tailwind CSS atau cukup menggunakan Vanilla CSS biasa).
5. Buat integrasi ke Backend pada `src/App.jsx`. Contoh sederhananya:
   ```jsx
   import { useEffect, useState } from 'react';
   import './App.css';

   function App() {
     const [products, setProducts] = useState([]);

     useEffect(() => {
       fetch('http://localhost:3000/api/products')
         .then((res) => res.json())
         .then((data) => setProducts(data))
         .catch((err) => console.error("Error fetching data:", err));
     }, []);

     return (
       <div className="App">
         <header>
           <h1>Kopi Senja - UMKM Lokal</h1>
           <p>Menyajikan rasa yang tak terlupakan dari biji kopi pilihan.</p>
         </header>
         <main>
           <h2>Menu Spesial Kami</h2>
           <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
             {products.map(product => (
               <div key={product.id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
                 <h3>{product.name}</h3>
                 <p>Rp {product.price}</p>
                 <small>{product.description}</small>
               </div>
             ))}
           </div>
         </main>
       </div>
     );
   }

   export default App;
   ```
6. Jalankan development server untuk frontend:
   ```bash
   npm run dev
   ```

### 🎯 Tips Pengembangan
1. **Desain Menarik:** Jangan lupa memberikan styling tambahan pada CSS agar terlihat lebih modern, interaktif (animasi, hover state), dan mewakili brand UMKM dengan baik.
2. **Kreativitas:** Buat halaman interaktif—bisa dilengkapi dengan foto-foto ilustrasi menarik yang mewakili produk atau profil sang pemilik bisnis.
