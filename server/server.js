import dotenv from 'dotenv';
dotenv.config();
import app from './src/app.js';
import { connectDatabase } from './src/config/database.js';

const PORT = process.env.PORT || 5000;
try {
  await connectDatabase();
  app.listen(PORT, () => console.log(`OpsPilot API running on http://localhost:${PORT}`));
} catch (error) {
  console.error('Startup failed:', error.message);
  process.exit(1);
}
