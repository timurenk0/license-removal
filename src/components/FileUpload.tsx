import { useState } from "react";
import readCsv from "../utils/readCsv";

export default function FileUpload({ studentSetter }: { studentSetter: (data: string[]) => void }) {
  const [ csv, setCsv ] = useState<File | null>(null);
  const [ headers, setHeaders ] = useState<string[] | null>(null);
  const [ values, setValues ] = useState<string[][] | null>(null);
  const [ selectedHeader, setSelectedHeader ] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setCsv(e.target.files[0]);
    }
  }
  
  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!csv) {
      alert("Please upload a CSV file first!");
      return;
    }
    
    const res = await readCsv(csv);

    setHeaders(res[0]);
    setValues(res.slice(1));
  }
  
  return (
    <div className="flex items-center gap-4">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col w-80">
          <label htmlFor="csv-upload">Upload students list file (.csv)*</label>
          <input type="file" id="csv-upload" accept=".csv" className="border" onChange={handleFileChange} />
          <button className="bg-blue-300 roudned mt-2 hover:bg-blue-400 cursor-pointer rounded">Submit</button>
        </div>
      </form>
      { (headers && values) && (
        <>
          <label htmlFor="headers">Student email column name</label>
          <select id="headers" onChange={e => {
              setSelectedHeader((e.target as HTMLSelectElement).value)
              const index = headers.indexOf(e.target.value);
              
              const emailList = [];

              for (let arr of values) {
                emailList.push(arr[index]);
              }

              studentSetter(emailList);
            }}>
            <option value="" disabled>Select a column</option>
            { headers.map((h, i) => (
              <option value={h} key={i}>{h}</option>
            )) } 
          </select>
        </>
      ) }
    </div>
  )
}
