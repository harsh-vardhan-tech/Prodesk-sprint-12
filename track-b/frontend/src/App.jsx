import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const DEFAULT_SOCKET_URL = import.meta.env.PROD
  ? "https://sprint12-chat-server.onrender.com"
  : "http://localhost:5000";
const SOCKET_URL = (import.meta.env.VITE_SOCKET_URL || DEFAULT_SOCKET_URL).replace(
  /\/+$/,
  ""
);
const ROOMS = ["General", "Tech Support", "Random"];

function formatTime(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatTypingText(users) {
  if (users.length === 0) return "";
  if (users.length === 1) return `${users[0]} is typing...`;
  if (users.length === 2) return `${users[0]} and ${users[1]} are typing...`;
  return `${users[0]} and ${users.length - 1} others are typing...`;
}

export default function App() {
  const [nameInput, setNameInput] = useState("");
  const [selectedInitialRoom, setSelectedInitialRoom] = useState("General");
  const [username, setUsername] = useState("");
  const [activeRoom, setActiveRoom] = useState("General");
  const [status, setStatus] = useState("disconnected");
  const [messagesByRoom, setMessagesByRoom] = useState({
    General: [],
    "Tech Support": [],
    Random: []
  });
  const [roomUsers, setRoomUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [draft, setDraft] = useState("");

  const socketRef = useRef(null);
  const activeRoomRef = useRef(activeRoom);
  const typingTimerRef = useRef(null);
  const isTypingRef = useRef(false);
  const feedEndRef = useRef(null);

  useEffect(() => {
    activeRoomRef.current = activeRoom;
  }, [activeRoom]);

  useEffect(() => {
    if (!username) return;

    setStatus("connecting");
    const socket = io(SOCKET_URL, {
      transports: ["websocket", "polling"]
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      setStatus("connected");
      socket.emit("join_room", {
        username,
        room: activeRoomRef.current
      });
    });

    socket.on("disconnect", () => {
      setStatus("disconnected");
    });

    socket.on("connect_error", () => {
      setStatus("error");
    });

    socket.on("receive_message", (payload) => {
      setMessagesByRoom((prev) => ({
        ...prev,
        [payload.room]: [...(prev[payload.room] || []), { ...payload, type: "chat" }]
      }));
    });

    socket.on("system_message", (payload) => {
      setMessagesByRoom((prev) => ({
        ...prev,
        [payload.room]: [...(prev[payload.room] || []), { ...payload, type: "system" }]
      }));
    });

    socket.on("room_users", (users) => {
      setRoomUsers(users);
    });

    socket.on("user_typing", ({ username: typingName, isTyping }) => {
      if (!typingName || typingName === username) return;

      setTypingUsers((prev) => {
        if (isTyping) {
          return prev.includes(typingName) ? prev : [...prev, typingName];
        }
        return prev.filter((name) => name !== typingName);
      });
    });

    return () => {
      clearTimeout(typingTimerRef.current);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [username]);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messagesByRoom, activeRoom, typingUsers]);

  function handleJoin(event) {
    event.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    setActiveRoom(selectedInitialRoom);
    setUsername(cleaned);
  }

  function handleRoomSwitch(room) {
    if (room === activeRoom) return;

    if (isTypingRef.current && socketRef.current) {
      socketRef.current.emit("typing_stop");
      isTypingRef.current = false;
      clearTimeout(typingTimerRef.current);
    }

    setTypingUsers([]);
    setActiveRoom(room);

    if (socketRef.current?.connected) {
      socketRef.current.emit("join_room", { username, room });
    }
  }

  function handleDraftChange(event) {
    const value = event.target.value;
    setDraft(value);

    const socket = socketRef.current;
    if (!socket?.connected) return;

    if (value.trim()) {
      if (!isTypingRef.current) {
        socket.emit("typing_start");
        isTypingRef.current = true;
      }

      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = setTimeout(() => {
        socket.emit("typing_stop");
        isTypingRef.current = false;
      }, 1500);
    } else if (isTypingRef.current) {
      clearTimeout(typingTimerRef.current);
      socket.emit("typing_stop");
      isTypingRef.current = false;
    }
  }

  function handleSendMessage(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !socketRef.current?.connected) return;

    clearTimeout(typingTimerRef.current);
    if (isTypingRef.current) {
      socketRef.current.emit("typing_stop");
      isTypingRef.current = false;
    }

    socketRef.current.emit("send_message", { text });
    setDraft("");
  }

  function handleLeave() {
    setUsername("");
    setTypingUsers([]);
    setRoomUsers([]);
    setDraft("");
  }

  if (!username) {
    return (
      <main className="auth-shell">
        <form className="join-card" onSubmit={handleJoin}>
          <h1>Join Chat Room</h1>
          <p className="muted">Enter a display name and choose a channel to start.</p>

          <label>
            Your name
            <input
              required
              maxLength={32}
              placeholder="e.g. Nakul"
              value={nameInput}
              onChange={(event) => setNameInput(event.target.value)}
            />
          </label>

          <label>
            Channel
            <select
              value={selectedInitialRoom}
              onChange={(event) => setSelectedInitialRoom(event.target.value)}
            >
              {ROOMS.map((room) => (
                <option key={room} value={room}>
                  {room}
                </option>
              ))}
            </select>
          </label>

          <button type="submit">Enter Room</button>
          <a className="switch-link" href="/">
            &lt;- Open Storybook (Track A)
          </a>
        </form>
      </main>
    );
  }

  const currentMessages = messagesByRoom[activeRoom] || [];

  return (
    <main className="chat-shell">
      <aside className="sidebar">
        <div className="brand">
          <h2>Channels</h2>
          <span className={`status-pill status-pill--${status}`}>{status}</span>
        </div>

        <nav className="room-list" aria-label="Chat rooms">
          {ROOMS.map((room) => (
            <button
              key={room}
              type="button"
              className={`room-btn ${room === activeRoom ? "room-btn--active" : ""}`}
              onClick={() => handleRoomSwitch(room)}
            >
              # {room}
            </button>
          ))}
        </nav>

        <div className="members-box">
          <h3>Online in #{activeRoom}</h3>
          {roomUsers.length === 0 ? (
            <p className="muted">No active users</p>
          ) : (
            <ul>
              {roomUsers.map((member, index) => (
                <li key={`${member}-${index}`}>
                  {member}
                  {member === username ? " (you)" : ""}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button type="button" className="leave-btn" onClick={handleLeave}>
          Change User
        </button>
        <a className="switch-link" href="/">
          &lt;- Open Storybook (Track A)
        </a>
      </aside>

      <section className="chat-panel">
        <header className="chat-header">
          <div>
            <h1># {activeRoom}</h1>
            <p className="muted">Signed in as {username}</p>
          </div>
          {status === "error" && (
            <span className="warn-text">Cannot reach WebSocket server</span>
          )}
        </header>

        <div className="message-feed" role="log" aria-live="polite">
          {currentMessages.length === 0 ? (
            <p className="empty-state">No messages in #{activeRoom} yet. Say hello!</p>
          ) : (
            currentMessages.map((item) =>
              item.type === "system" ? (
                <p key={item.id} className="system-line">
                  {item.text}
                </p>
              ) : (
                <div
                  key={item.id}
                  className={`message-row ${
                    item.username === username ? "message-row--self" : ""
                  }`}
                >
                  <div className="message-bubble">
                    <span className="message-text">
                      <strong>[{item.username}]:</strong> {item.text}
                    </span>
                    <time className="message-time">{formatTime(item.timestamp)}</time>
                  </div>
                </div>
              )
            )
          )}
          <div ref={feedEndRef} />
        </div>

        <div className="typing-bar" aria-live="polite">
          {formatTypingText(typingUsers)}
        </div>

        <form className="composer" onSubmit={handleSendMessage}>
          <input
            type="text"
            placeholder={`Message #${activeRoom}...`}
            value={draft}
            onChange={handleDraftChange}
            disabled={status !== "connected"}
          />
          <button type="submit" disabled={status !== "connected" || !draft.trim()}>
            Send
          </button>
        </form>
      </section>
    </main>
  );
}
