import React, { Component } from 'react';
import './UserChat.css';

export default class Chatbox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      serverUrl: 'https://mychatserver.com',
      isOpen: false,
      messages: [],
      draft: '',
      selectedCategory: 'electronics',
      connection: null,
      isConnected: false
    };
    this.endRef = React.createRef();
  }

  componentDidMount() {
    console.log('Setting up connection to:', this.state.serverUrl);
    
    // Simulate successful connection for demo purposes
    setTimeout(() => {
      console.log('Connected to chatroom server');
      this.setState({ 
        connection: { connected: true, url: this.state.serverUrl }, 
        isConnected: true 
      });
    }, 500);
  }

  componentDidUpdate(prevProps, prevState) {
    // Check if props have changed (category) or state has changed (serverUrl)
    if (prevProps.category !== this.props.category || 
        prevState.selectedCategory !== this.state.selectedCategory ||
        prevState.serverUrl !== this.state.serverUrl) {
      
      console.log('Props/state changed - destroying old connection and setting up new one');
      
      // Destroy old connection
      if (this.state.connection) {
        console.log('Destroying old connection');
        this.setState({ connection: null, isConnected: false });
      }
      
      // Set up new connection
      setTimeout(() => {
        console.log('Setting up new connection for category:', this.state.selectedCategory);
        this.setState({ 
          connection: { connected: true, category: this.state.selectedCategory }, 
          isConnected: true 
        });
      }, 300);
    }

    // Handle scroll behavior
    if (this.endRef.current && (prevState.messages !== this.state.messages || prevState.isOpen !== this.state.isOpen)) {
      this.endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }

  componentWillUnmount() {
    console.log('Chat window closing - destroying connection');
    
    if (this.state.connection) {
      console.log('Destroying chat connection:', this.state.connection);
      // Simulate connection cleanup
      this.setState({ connection: null, isConnected: false });
    }
  }

  handleSend = () => {
    const text = this.state.draft.trim();
    if (!text) return;
    const newMessage = { id: Date.now(), text, ts: new Date().toLocaleTimeString() };
    this.setState(prevState => ({
      messages: [...prevState.messages, newMessage],
      draft: ''
    }));
    console.log('Chat request sent:', {
      category: this.state.selectedCategory,
      message: text,
      timestamp: new Date().toISOString()
    });
  };

  handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.handleSend();
    }
  };

  handleCloseChat = () => {
    console.log('❌ Disconnected from', this.state.serverUrl);
    this.setState({ 
      isOpen: false, 
      connection: null, 
      isConnected: false 
    });
  };

  render() {
    const { isOpen, messages, draft, selectedCategory, isConnected } = this.state;

    return (
      <div className={`user-chat ${isOpen ? 'open' : ''}`}>
        {!isOpen ? (
          <button className="chat-toggle-btn" onClick={() => this.setState({ isOpen: true })}>
            💬 Chat
          </button>
        ) : (
          <div className="chat-window">
            <div className="chat-header">
              <h4>Chat</h4>
              <button 
                className="close-btn" 
                onClick={this.handleCloseChat}
                style={{
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '30px',
                  height: '30px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseOver={(e) => e.target.style.background = '#c82333'}
                onMouseOut={(e) => e.target.style.background = '#dc3545'}
              >
                ×
              </button>
            </div>
            <div className="chat-content" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '12px', color: isConnected ? 'green' : 'red' }}>
                {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
              </div>
              <div className="category-selector">
                <label htmlFor="category">Product Category:</label>
                <select 
                  id="category" 
                  value={selectedCategory} 
                  onChange={(e) => this.setState({ selectedCategory: e.target.value })}
                >
                  <option value="electronics">Electronics</option>
                  <option value="furniture">Furniture</option>
                  <option value="books">Books</option>
                  <option value="clothing">Clothing</option>
                  <option value="sports">Sports</option>
                  <option value="home">Home & Garden</option>
                </select>
              </div>
              <div style={{ maxHeight: 200, overflowY: 'auto', border: '1px solid #eee', borderRadius: 6, padding: 8 }}>
                {messages.map(m => (
                  <div key={m.id} style={{ padding: '6px 8px', background: '#f5f5f5', borderRadius: 6, marginBottom: 6, display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span>{m.text}</span>
                    <small style={{ color: '#6c757d' }}>{m.ts}</small>
                  </div>
                ))}
                <div ref={this.endRef} />
              </div>
              <div className="message-input">
                <textarea
                  value={draft}
                  onChange={e => this.setState({ draft: e.target.value })}
                  onKeyDown={this.handleKeyDown}
                  placeholder="Type a message... (Enter to send, Shift+Enter for newline)"
                  rows={3}
                />
                <button onClick={this.handleSend} disabled={!draft.trim()}>Send</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}
