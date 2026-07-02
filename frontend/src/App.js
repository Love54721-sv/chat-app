import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState("");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // login
  const login = async () => {
    const res = await axios.post("http://localhost:5000/login", {
      username,
      password
    });

    if (res.data.success) {
      setLoggedIn(true);
      setCurrentUser(res.data.username);
    } else {
      alert("Wrong credentials");
    }
  };

  // get messages
  const getMessages = async () => {
    const res = await axios.get("http://localhost:5000/messages");
    setMessages(res.data);
  };

  // send message
  const sendMessage = async () => {
    if (message === "") return;

    await axios.post("http://localhost:5000/send", {
      username: currentUser,
      text: message
    });

    setMessage("");
    getMessages();
  };

  // auto refresh
  useEffect(() => {
    if (loggedIn) {
      getMessages();

      const interval = setInterval(() => {
        getMessages();
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [loggedIn]);

  // login screen
  if (!loggedIn) {
    return (
      <div className="login-box">
        <h2>Chat Login</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>Login</button>

      </div>
    );
  }

  // chat screen
  return (
    <div className="chat-container">
      <h2>Welcome {currentUser}</h2>

      <div className="messages-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.username === currentUser
                ? "my-message"
                : "other-message"
            }
          >
            <strong>{msg.username}</strong>
            <p>{msg.text}</p>
            <small>{msg.time}</small>
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          value={message}
          placeholder="Type message..."
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;