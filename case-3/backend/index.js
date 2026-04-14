const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: 'Midnight Espresso',
    price: 35000,
    category: 'Coffee',
    description: 'A robust dark roast with hints of dark chocolate and black cherry. Perfect for deep focus.',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Sunset Latte',
    price: 42000,
    category: 'Specialty',
    description: 'Creamy latte infused with organic vanilla and a touch of cinnamon. Smooth like a summer evening.',
    image: 'https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Golden Bloom Tea',
    price: 32000,
    category: 'Tea',
    description: 'Hand-picked floral tea with calming chamomile and honey notes. Caffeine-free bliss.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Artisan Pastry Box',
    price: 85000,
    category: 'Bakery',
    description: 'A selection of our finest croissants and danishes, baked fresh every morning.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
  }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/info', (req, res) => {
  res.json({
    name: 'Senja Coffee',
    tagline: 'Crafting Moments, One Sip at a Time',
    description: 'Nestled in the heart of the city, Senja Coffee is more than just a cafe. It is a sanctuary for those who appreciate the fine art of slow living and exceptional brews.',
    address: 'Jl. Senopati No. 45, Jakarta Selatan',
    email: 'hello@senjacoffee.com',
    social: {
      instagram: '@senjacoffee',
      twitter: '@senjacoffee_id'
    }
  });
});

app.listen(port, () => {
  console.log(`Backend server UMKM running on http://localhost:${port}`);
});
