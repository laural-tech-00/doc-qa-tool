import { useState } from 'react';
import UploadZone from './components/UploadZone';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import { useChat } from './hooks/useChat';

export default function App() {
  const [documentText, setDocumentText] = useState(null);
  const { messages, sendMessage, loading } = useChat(documentText);

  return (
    <div className="app">
      {!documentText ? (
        <UploadZone onUpload={setDocumentText} />
      ) : (
        <div className="chat-layout">
          <ChatWindow messages={messages} />
          <ChatInput onSend={sendMessage} disabled={loading} />
        </div>
      )}
    </div>
  );
}