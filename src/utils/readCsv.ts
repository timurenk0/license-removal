export default function readCsv(file: File) {
    const reader = new FileReader();
    reader.readAsText(file);

    return reader.readyState;
}