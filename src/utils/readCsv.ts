import Papa from "papaparse";

export default async function readCsv(file: File): Promise<string[][]> {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            complete: (res) => {
                resolve(res.data as string[][]);
            },
            error: (err) => {
                reject(err);
            }
        })
    })
}