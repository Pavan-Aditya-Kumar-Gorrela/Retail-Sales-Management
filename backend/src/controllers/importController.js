import path from 'path';
import importCsvToSales from '../services/csvImportService.js';

export const runImport = async (req, res, next) => {
  try {
    const { path: clientPath, batchSize } = req.body || {};
    const filePath = clientPath || path.resolve(process.cwd(), 'truestate_assignment_dataset.csv');
    const result = await importCsvToSales(filePath, { batchSize: batchSize || 500 });
    res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
};

export default { runImport };
