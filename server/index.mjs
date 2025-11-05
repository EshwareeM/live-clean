import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, '..', 'data');
const pledgesFile = path.join(dataDir, 'pledges.json');

async function ensureDataFile() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.access(pledgesFile).catch(async () => {
      await fs.writeFile(pledgesFile, JSON.stringify([], null, 2), 'utf-8');
    });
  } catch (e) {
    console.error('Failed to ensure data file', e);
  }
}

await ensureDataFile();

// Mock datasets
const chemicals = [
  {
    id: 1,
    category: 'Food Preservatives',
    image: '/images/food-preservatives.png',
    commonChemicals: ['Sodium Benzoate', 'Potassium Sorbate', 'BHA/BHT'],
    impact: 'May cause hyperactivity, disrupt endocrine function, and trigger allergies.'
  },
  {
    id: 2,
    category: 'Cleaning Agents',
    image: '/images/cleaners.png',
    commonChemicals: ['Ammonia', 'Chlorine Bleach', 'Quats'],
    impact: 'Irritates skin and lungs; can form toxic gases when mixed.'
  },
  {
    id: 3,
    category: 'Cosmetics',
    image: '/images/cosmetics.png',
    commonChemicals: ['Parabens', 'Phthalates', 'Synthetic Fragrance'],
    impact: 'Linked to hormone disruption, migraines, and sensitivities.'
  },
  {
    id: 4,
    category: 'Plastics',
    image: '/images/plastic-bottle.png',
    commonChemicals: ['BPA', 'PVC', 'Styrene'],
    impact: 'Leaches into food/water; potential carcinogen and endocrine disruptor.'
  }
];

const alternatives = [
  {
    id: 1,
    section: 'Food Preservatives',
    swaps: [
      { title: 'Breakfast cereals', swap: 'Steel-cut oats with fruit', note: 'Avoids BHT/BHA additives.' },
      { title: 'Processed deli meats', swap: 'Fresh-cooked chicken/beans', note: 'Lower nitrites/nitrates.' },
      { title: 'Shelf-stable snacks', swap: 'Nuts and fresh fruit', note: 'Fewer preservatives.' },
      { title: 'Sugary drinks', swap: 'Infused water/herbal tea', note: 'No benzoates/sorbates.' },
      { title: 'Packaged bread', swap: 'Local bakery or homemade', note: 'Short ingredient list.' },
      { title: 'Canned soup', swap: 'Homemade veggie soup', note: 'Controls salt and additives.' }
    ]
  },
  {
    id: 2,
    section: 'Cleaning Agents',
    swaps: [
      { title: 'All-purpose cleaner', swap: '1:1 vinegar + water', note: 'Cuts grease without ammonia.' },
      { title: 'Bleach-based cleaner', swap: 'Hydrogen peroxide 3%', note: 'Avoids chlorine fumes.' },
      { title: 'Floor cleaner', swap: 'Warm water + mild soap', note: 'Gentle and effective.' },
      { title: 'Glass cleaner', swap: 'Vinegar + water + drop dish soap', note: 'Streak-free.' },
      { title: 'Air freshener', swap: 'Open windows + simmer citrus', note: 'No synthetic fragrance.' },
      { title: 'Disinfectant wipes', swap: 'Microfiber cloth + peroxide', note: 'Reusable alternative.' }
    ]
  },
  {
    id: 3,
    section: 'Cosmetics',
    swaps: [
      { title: 'Fragranced moisturizer', swap: 'Jojoba oil (unscented)', note: 'Avoids phthalates/fragrance.' },
      { title: 'SLS shampoo', swap: 'Herbal/shikakai base', note: 'Gentler surfactants.' },
      { title: 'Aluminum deodorant', swap: 'Baking soda + coconut oil', note: 'Simple ingredients.' },
      { title: 'Liquid soap', swap: 'Olive oil soap bar', note: 'Short label; no triclosan.' },
      { title: 'Lip gloss with dyes', swap: 'Beeswax + cocoa butter', note: 'Minimal ingredients.' },
      { title: 'Perfume', swap: 'Diluted essential oil dab', note: 'Use sparingly; patch test.' }
    ]
  },
  {
    id: 4,
    section: 'Plastics',
    swaps: [
      { title: 'Plastic water bottle', swap: 'Stainless steel/glass', note: 'Avoids BPA/BPS.' },
      { title: 'Plastic storage', swap: 'Glass containers', note: 'Prevents leaching.' },
      { title: 'Non-stick cookware', swap: 'Cast iron/stainless', note: 'Avoids PFAS coatings.' },
      { title: 'Plastic wrap', swap: 'Beeswax wraps/silicone lids', note: 'Reusable alternative.' },
      { title: 'Plastic utensils', swap: 'Wood/stainless tools', note: 'Lower microplastics.' },
      { title: 'Microwave plastic', swap: 'Reheat in glass only', note: 'Reduce plastic exposure.' }
    ]
  }
];

const blogs = [
  {
    id: 1,
    title: 'Your Morning Routine: Hidden Exposures',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop',
    snippet: 'From toothpaste to breakfast packaging, learn the top 5 swaps to lower exposure.',
    content: 'Detailed guide on replacing common items and setting a clean baseline.'
  },
  {
    id: 2,
    title: 'The Truth About “Fragrance”',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
    snippet: 'Why this single word can hide dozens of chemicals and what to do about it.',
    content: 'Explores regulations and practical steps to avoid undisclosed scent chemicals.'
  },
  {
    id: 3,
    title: 'Plastics in the Kitchen',
    image: 'https://images.unsplash.com/photo-1564844536319-76e4f614c2b5?q=80&w=1200&auto=format&fit=crop',
    snippet: 'Easy swaps and storage tips to cut down microplastics in your meals.',
    content: 'Covers materials, temperatures, and safe alternatives for storage and cooking.'
  }
];

// Routes
app.get('/api/chemicals', (req, res) => {
  res.json({ data: chemicals });
});

app.get('/api/alternatives', (req, res) => {
  res.json({ data: alternatives });
});

app.get('/api/blogs', (req, res) => {
  res.json({ data: blogs });
});

app.get('/api/pledges', async (req, res) => {
  try {
    const raw = await fs.readFile(pledgesFile, 'utf-8');
    const list = JSON.parse(raw || '[]');
    res.json({ count: list.length, data: list });
  } catch (e) {
    res.status(500).json({ error: 'Failed to read pledges' });
  }
});

app.post('/api/pledges', async (req, res) => {
  try {
    const { name, email } = req.body || {};
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const raw = await fs.readFile(pledgesFile, 'utf-8');
    const list = JSON.parse(raw || '[]');
    const entry = { id: Date.now(), name, email, createdAt: new Date().toISOString() };
    list.push(entry);
    await fs.writeFile(pledgesFile, JSON.stringify(list, null, 2), 'utf-8');
    res.status(201).json({ success: true, entry, count: list.length });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to save pledge' });
  }
});

// Root
app.get('/', (req, res) => {
  res.type('text').send('Live Clean API is running. Try /api/chemicals, /api/alternatives, /api/blogs, /api/pledges');
});

app.listen(PORT, () => {
  console.log(`Live Clean API running on http://localhost:${PORT}`);
});
