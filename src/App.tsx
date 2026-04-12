import { useState } from "react";
import FileUpload from "./components/FileUpload";
import Logger from "./components/Logger";
import SecretUpload from "./components/SecretUpload";
import StartButton from "./components/StartButton";

export default function App() {
  const [studentData, setStudentData] = useState<string[]>();
  
  return (
    <>
      <SecretUpload />
      <FileUpload studentSetter={setStudentData}  />
      <StartButton students={studentData} />
      <Logger />
    </>
  )
}
