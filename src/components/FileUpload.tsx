import { useState } from "react"

export default function FileUpload() {
  const [ csv, setCsv ] = useState<File | null>(null);

  console.log(csv);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setCsv(e.target.files[0]);
    }
  }

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!csv) {
      alert("Please upload a CSV file first!");
      return;
    }

    console.log("Uploaded file:", csv);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col w-80">
        <label htmlFor="csv-upload">Upload CSV file</label>
        <input type="file" accept=".csv" id="csv-upload" className="border" onChange={handleFileChange} />
        <button className="bg-green-200 rounded mt-2 hover:bg-green-400 cursor-pointer">Submit</button>
      </div>
    </form>
  )
}
