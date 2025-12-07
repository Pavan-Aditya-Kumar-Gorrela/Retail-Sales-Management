import fs from 'fs';
import path from 'path';
import os from 'os';
import readline from 'readline';
import { fileURLToPath } from 'url';
import { connectDatabase, disconnectDatabase } from '../src/utils/database.js';
import importCsvToSales from '../src/services/csvImportService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SRC_CSV = path.resolve(process.cwd(), 'truestate_assignment_dataset.csv');
const SAMPLE_LINES = Infinity;

const makeSampleFile = async () => {
  if (!fs.existsSync(SRC_CSV)) {
    throw new Error(`Source CSV not found at ${SRC_CSV}`);
  }

  const tmpDir = os.tmpdir();
  const outPath = path.join(tmpDir, `sample_import_${Date.now()}.csv`);

  const input = fs.createReadStream(SRC_CSV);
  const rl = readline.createInterface({ input, crlfDelay: Infinity });
  const out = fs.createWriteStream(outPath, { flags: 'w' });

  let written = 0;
  let headerCaptured = false;

  for await (const line of rl) {
    if (!headerCaptured) {
      out.write(line + '\n');
      headerCaptured = true;
      continue;
    }

    out.write(line + '\n');
    written++;
    if (written >= SAMPLE_LINES) break;
  }

  out.close();
  rl.close();
  input.close();

  return outPath;
};

const run = async () => {
  console.log('Preparing sample CSV...');
  try {
    const samplePath = await makeSampleFile();
    console.log('Sample CSV created at', samplePath);

    console.log('Connecting to database...');
    await connectDatabase();

    console.log('Running import on full file with batchSize=500...');
    const result = await importCsvToSales(samplePath, { batchSize: 500 });

    console.log('Import result:', JSON.stringify(result, null, 2));

    await disconnectDatabase();

    // Remove sample file
    try { fs.unlinkSync(samplePath); } catch (e) { /* ignore */ }

    process.exit(0);
  } catch (err) {
    console.error('Error during sample import:', err);
    process.exit(1);
  }
};

run();
