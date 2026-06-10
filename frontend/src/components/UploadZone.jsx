export default function UploadZone({ onUpload }) {
  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch('http://localhost:3001/api/upload', {
      method: 'POST',
      body: formData,
    });

    const { text } = await res.json();
    onUpload(text);
  }

  return (
    <div className="upload-zone">
      <h1>Ask your document anything</h1>
      <p>Upload a PDF or text file to get started</p>
      <label>
        <input type="file" accept=".pdf,.txt" onChange={handleFile} hidden />
        <span className="upload-btn">Choose a file</span>
      </label>
    </div>
  );
}