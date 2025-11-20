import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

test.describe("Verify Monthly Prices Tab", () => {

    const records = parse(fs.readFileSync(path.join(__dirname, './data.csv')), {
        columns: true,
        skip_empty_lines: true
    });

    // Example: Skip the first 3 rows
    const dataAfterSkipping = records.slice(3);

    // Example: Use specific row (e.g., row 2)
    const specificRow = records[1]; // index starts at 0

    //Example: Use 1st 3 rows (e.g., row 2)
    const firstThreeRows = records.slice(0, 3);
});