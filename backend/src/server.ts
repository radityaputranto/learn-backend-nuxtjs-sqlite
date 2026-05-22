// Tahap 1: Dasar Node.js & Tahap 2: REST API dengan Express.js
import app from './app';

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  console.log('Tahap 1 & 2 Roadmap: Server HTTP menggunakan Express.js berjalan dengan sukses.');
});
