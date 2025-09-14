import React, { Component } from 'react';
import './UserChat.css';

export default class UserChat extends Component {
  constructor(props) {
    super(props);
    this.state = {
      serverUrl: 'ws://localhost:8080/chat',
      isOpen: false,
      selectedCategory: 'electronics',
      message: '',
      connection: null
    };
  }

  componentDidMount() {
    this.setupConnection();
    console.log('UserChat component mounted - setting up connection');
  }

  componentDidUpdate(prevProps, prevState) {
    // Check if serverUrl or selectedCategory has changed
    if (prevState.serverUrl !== this.state.serverUrl || 
        prevState.selectedCategory !== this.state.selectedCategory) {
      console.log('Connection parameters changed - destroying old connection and setting up new one');
      this.destroyConnection();
      this.setupConnection();
    }
  }

  componentWillUnmount() {
    console.log('UserChat component unmounting - destroying connection');
    this.destroyConnection();
  }

  setupConnection = () => {
    // Simulate connection setup (since we're not using actual API)
    const connection = {
      url: this.state.serverUrl,
      category: this.state.selectedCategory,
      connected: true,
      connectTime: new Date().toISOString()
    };
    
    this.setState({ connection });
    console.log('Chat connection established:', {
      serverUrl: connection.url,
      category: connection.category,
      connected: connection.connected,
      connectTime: connection.connectTime
    });
  };

  destroyConnection = () => {
    if (this.state.connection) {
      console.log('Destroying chat connection:', this.state.connection);
      this.setState({ connection: null });
    }
  };

  handleCategoryChange = (e) => {
    this.setState({ selectedCategory: e.target.value });
  };

  handleMessageChange = (e) => {
    this.setState({ message: e.target.value });
  };

  handleSendMessage = () => {
    if (this.state.message.trim()) {
      console.log('Chat request sent:', {
        category: this.state.selectedCategory,
        message: this.state.message,
        timestamp: new Date().toISOString()
      });
      this.setState({ message: '' });
    }
  };

  toggleChat = () => {
    this.setState(prevState => ({ isOpen: !prevState.isOpen }));
  };

  render() {
    const { isOpen, selectedCategory, message, connection } = this.state;

    return (
      <div className={`user-chat ${isOpen ? 'open' : ''}`}>
        {!isOpen ? (
          <button className="chat-toggle-btn" onClick={this.toggleChat}>
            💬 Chat
          </button>
        ) : (
          <div className="chat-window">
            <div className="chat-header">
              <h4>User Marketplace Chat</h4>
              <button className="close-btn" onClick={this.toggleChat}>×</button>
            </div>
            
            <div className="chat-content">
              <div className="category-selector">
                <label htmlFor="category">Product Category:</label>
                <select 
                  id="category" 
                  value={selectedCategory} 
                  onChange={this.handleCategoryChange}
                >
                  <option value="electronics">Electronics</option>
                  <option value="furniture">Furniture</option>
                  <option value="books">Books</option>
                  <option value="clothing">Clothing</option>
                  <option value="sports">Sports</option>
                  <option value="home">Home & Garden</option>
                </select>
              </div>

              <div className="connection-status">
                <span className={`status-indicator ${connection ? 'connected' : 'disconnected'}`}>
                  {connection ? '🟢 Connected' : '🔴 Disconnected'}
                </span>
                {connection && (
                  <small>Category: {connection.category}</small>
                )}
              </div>

              <div className="message-input">
                <textarea
                  value={message}
                  onChange={this.handleMessageChange}
                  placeholder="Type your message here..."
                  rows="3"
                />
                <button onClick={this.handleSendMessage} disabled={!message.trim()}>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

