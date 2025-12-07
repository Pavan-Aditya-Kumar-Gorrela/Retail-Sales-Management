import fs from 'fs';
import { parse } from 'csv-parse';
import Sale from '../models/Sale.js';

/**
 * Stream parse a CSV file and upsert records into the Sale collection using batched bulkWrite.
 * This implementation avoids accumulating promises for every row and uses bulk ops to reduce memory.
 * @param {string} filePath
 * @param {object} options - { batchSize: number }
 * @returns {Promise<{importedOps: number, totalRows: number, errors: Array}>}
 */
export const importCsvToSales = async (filePath, options = {}) => {
  const batchSize = options.batchSize || 500;
  const errors = [];
  let totalRows = 0;
  let totalOps = 0;

  // Create parser stream
  const parser = parse({ columns: true, skip_empty_lines: true, relax_quotes: true, trim: true });
  const stream = fs.createReadStream(filePath);
  stream.pipe(parser);

  const batchOps = [];

  const getField = (record, keys) => {
    for (const k of keys) {
      if (Object.prototype.hasOwnProperty.call(record, k) && record[k] !== undefined) return record[k];
    }
    return undefined;
  };

  // Helper to flush batch
  const flush = async () => {
    if (batchOps.length === 0) return;
    try {
      const res = await Sale.bulkWrite(batchOps, { ordered: false });
      totalOps += (res.upsertedCount || 0) + (res.modifiedCount || 0) + (res.insertedCount || 0) || 0;
    } catch (err) {
      // record the error and continue
      errors.push({ error: err.message });
    } finally {
      batchOps.length = 0;
    }
  };

  try {
    for await (const record of parser) {
      totalRows++;

      const transactionId = String(getField(record, ['Transaction ID', 'TransactionID', 'Transaction Id', 'Transaction_Id', 'Transaction'] ) || '').trim();
      if (!transactionId) {
        errors.push({ row: totalRows, error: 'Missing transactionId' });
        continue;
      }

      const doc = {
        transactionId,
        date: getField(record, ['Date']) ? new Date(getField(record, ['Date'])) : undefined,
        externalCustomerId: getField(record, ['Customer ID', 'CustomerID', 'Customer Id']),
        customerName: getField(record, ['Customer Name', 'CustomerName', 'Name']),
        phoneNumber: getField(record, ['Phone Number', 'PhoneNumber', 'Phone']),
        gender: getField(record, ['Gender']),
        age: Number(getField(record, ['Age'])) || undefined,
        customerRegion: getField(record, ['Customer Region', 'Region']),
        customerType: getField(record, ['Customer Type', 'CustomerType']),
        externalProductId: getField(record, ['Product ID', 'ProductID', 'Product Id']),
        productName: getField(record, ['Product Name', 'ProductName']),
        brand: getField(record, ['Brand', 'Manufacturer']),
        productCategory: getField(record, ['Product Category', 'Category']),
        tags: (getField(record, ['Tags']) || '').toString().split(',').map(t => t.trim()).filter(Boolean),
        quantity: Number(getField(record, ['Quantity'])) || 0,
        pricePerUnit: Number(getField(record, ['Price per Unit', 'PricePerUnit', 'Price'])) || 0,
        discountPercentage: Number(getField(record, ['Discount Percentage', 'Discount'])) || 0,
        totalAmount: Number(getField(record, ['Total Amount', 'TotalAmount'])) || 0,
        finalAmount: Number(getField(record, ['Final Amount', 'FinalAmount'])) || 0,
        paymentMethod: getField(record, ['Payment Method', 'PaymentMethod']),
        orderStatus: getField(record, ['Order Status', 'OrderStatus']),
        deliveryType: getField(record, ['Delivery Type', 'DeliveryType']),
        storeId: getField(record, ['Store ID', 'StoreID']),
        storeLocation: getField(record, ['Store Location', 'StoreLocation']),
        employeeId: getField(record, ['Salesperson ID', 'SalespersonID', 'Salesperson Id']),
        employeeName: getField(record, ['Employee Name', 'EmployeeName'])
      };

      // Prepare bulk upsert operation
      batchOps.push({
        updateOne: {
          filter: { transactionId: doc.transactionId },
          update: { $set: doc },
          upsert: true
        }
      });

      if (batchOps.length >= batchSize) {
        // flush batch
        await flush();
      }
    }

    // flush remaining
    await flush();

    return { importedOps: totalOps, totalRows, errors };
  } catch (err) {
    // fatal parser or IO error
    throw err;
  }
};

export default importCsvToSales;
