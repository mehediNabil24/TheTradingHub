/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import axios from "axios";

const BASE_URL = process.env.GOOGLE_SHEET_URL as string;

export function parseGoogleSheetResponse(responseText: string) {
  // Remove the Google wrapper
  const json = JSON.parse(responseText.substring(47).slice(0, -2));
  const rows = json.table.rows;

  if (!rows.length) return [];

  const headerCells = rows[0].c.map((cell: any) => cell?.v || "");
  const dataRows = rows.slice(1);

  return dataRows.map((row: any) => {
    const obj: Record<string, any> = {};
    row.c.forEach((cell: any, index: number) => {
      const key = headerCells[index]?.toLowerCase() || `col_${index + 1}`;
      const value = cell?.v ?? null;
      if (value !== null && value !== "") obj[key] = value;
    });
    return obj;
  });
}

export async function fetchSheet(sheetName: string) {
  const url = `${BASE_URL}&sheet=${sheetName}`;
  const res = await axios.get(url);
  return parseGoogleSheetResponse(res.data);
}
