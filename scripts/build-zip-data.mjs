// Rebuilds src/data/houston-zips.json from the US Census ZCTA gazetteer text file:
// https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.html
// Usage: node scripts/build-zip-data.mjs <path to the unzipped *_Gaz_zcta_national.txt>
import { readFileSync, writeFileSync } from 'node:fs';

const OUTPUT_FILE = new URL('../src/data/houston-zips.json', import.meta.url);
const HOUSTON_ZIP_PREFIX = '77';
const GREATER_HOUSTON = { south: 29.0, north: 30.55, west: -96.15, east: -94.6 };
const COORDINATE_DECIMALS = 4;

function isInGreaterHouston({ zip, lat, lng }) {
  const { south, north, west, east } = GREATER_HOUSTON;
  return zip.startsWith(HOUSTON_ZIP_PREFIX) && lat >= south && lat <= north && lng >= west && lng <= east;
}

function readZipCenters(gazetteerPath) {
  const [header, ...rows] = readFileSync(gazetteerPath, 'utf8').trim().split(/\r?\n/);
  const columns = header.split('|').map((column) => column.trim());
  const [zipColumn, latColumn, lngColumn] = ['GEOID', 'INTPTLAT', 'INTPTLONG'].map((name) => {
    const index = columns.indexOf(name);
    if (index === -1) {
      throw new Error(`Column ${name} not found in ${gazetteerPath}`);
    }
    return index;
  });

  return rows.map((row) => {
    const cells = row.split('|');
    return { zip: cells[zipColumn], lat: Number(cells[latColumn]), lng: Number(cells[lngColumn]) };
  });
}

const [gazetteerPath] = process.argv.slice(2);
if (!gazetteerPath) {
  throw new Error('Pass the path to the unzipped gazetteer file.');
}

const lines = readZipCenters(gazetteerPath)
  .filter(isInGreaterHouston)
  .map(({ zip, lat, lng }) => {
    const center = { lat: Number(lat.toFixed(COORDINATE_DECIMALS)), lng: Number(lng.toFixed(COORDINATE_DECIMALS)) };
    return `  "${zip}": ${JSON.stringify(center)}`;
  });
writeFileSync(OUTPUT_FILE, `{\n${lines.join(',\n')}\n}\n`);
console.log(`Wrote ${lines.length} zip codes.`);
