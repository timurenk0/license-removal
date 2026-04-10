import FileUpload from "./components/FileUpload";
import Logger from "./components/Logger";
import SecretUpload from "./components/SecretUpload";

export default function App() {
  return (
    <>
      <SecretUpload />
      <FileUpload />
      <Logger />
    </>
  )
}
