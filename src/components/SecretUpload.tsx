import { useEffect, useState } from "react";
import readEnv from "../utils/readEnv";


function _checkEnv(): boolean {
  return !!localStorage.getItem("CLIENT_ID") && !!localStorage.getItem("CLIENT_SECRET") && !!localStorage.getItem("TENANT_ID")
}

export default function SecretUpload() {
  const [ env, setEnv ] = useState<File | null>(null);
  const [ isEnv, setIsEnv ] = useState(() => _checkEnv());

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setEnv(e.target.files[0]);
    }
  }

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!env) {
      alert("Please upload a CSV file first!");
      return;
    }

    const [, error] = await readEnv(env);
    if (error) {
      alert(error);
      return;
    }
    setIsEnv(() => _checkEnv());
  }

  return (
    <div className="flex items-center gap-4">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col w-80">
            <label htmlFor="env-upload">Upload secrets file*</label>
            <input type="file" accept=".env" id="env-upload" className="border" onChange={handleFileChange} />
            <button className="bg-green-200 rounded mt-2 hover:bg-green-400 cursor-pointer">Submit</button>
          </div>
        </form>
        {isEnv && (
            <h1>✅ Secrets uploaded</h1>
        )}
    </div>
  )
}
