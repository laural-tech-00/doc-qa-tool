import ReactMarkdown from 'react-markdown';

export default function ChatWindow({ messages }) {
  return (
    <div className="chat-window">
      {messages.length === 0 && (
        <p className="empty-state">Ask a question about your document!</p>
      )}
      {messages.map((msg, i) => (
        <div key={i} className={`message ${msg.role}`}>
          <span className="role">{msg.role === 'user' ? 'You' : 'AI'}</span>
          {msg.role === 'assistant' ? (
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          ) : (
            <p>{msg.content}</p>
          )}
        </div>
      ))}
    </div>
  );
}