import 'dotenv/config';
import { connectDatabase } from './config/database';

async function main() {
  await connectDatabase();
  console.log('Connected to database');
}

main().catch((err) => {
  console.error(err);
});
