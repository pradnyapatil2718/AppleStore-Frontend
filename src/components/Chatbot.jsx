
import { useState } from "react"
import axios from "axios"
import "./Chatbot.css"
import animeBot from "../assets/anime.png"
import API_BASE_URL from "../Config"

function Chatbot() {
    const [open, setOpen] = useState(false)
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "Hello! Welcome to Apple Store. How can I help you?"
        }
    ])

    async function sendMessage() {
        if (!message.trim() || loading) return

        let userMessage = message.trim()

        setMessages(prev => [
            ...prev,
            {
                sender: "user",
                text: userMessage
            }
        ])

        setMessage("")
        setLoading(true)

        try {
            let token = localStorage.getItem("access")

            let response = await axios.post(
                `${API_BASE_URL}/api/chat/`,
                {
                    message: userMessage
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setMessages(prev => [
                ...prev,
                {
                    sender: "bot",
                    text: response.data.reply
                }
            ])

        } catch (error) {
            setMessages(prev => [
                ...prev,
                {
                    sender: "bot",
                    text: error.response?.data?.reply ||
                        "Unable to connect. Please try again."
                }
            ])

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="chatbot-container">
            {open && (
                <div className="chat-window">
                    <div className="chat-header">
                        <div>
                            <h5>Apple Store Assistant</h5>
                            <small>Customer Support</small>
                        </div>

                        <button onClick={() => setOpen(false)}>
                            ×
                        </button>
                    </div>

                    <div className="chat-messages">
                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={
                                    item.sender === "user"
                                        ? "message user-message"
                                        : "message bot-message"
                                }
                            >
                                {item.text}
                            </div>
                        ))}

                        {loading && (
                            <div className="message bot-message">
                                Typing...
                            </div>
                        )}
                    </div>

                    <div className="chat-input">
                        <input
                            type="text"
                            placeholder="Ask about products or orders..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") sendMessage()
                            }}
                        />

                        <button
                            onClick={sendMessage}
                            disabled={loading || !message.trim()}
                        >
                            Send
                        </button>
                    </div>
                </div>
            )}

            <button
                className="chat-toggle"
                onClick={() => setOpen(!open)}
            >
                {open ? "×" : <img src={animeBot} alt="AI Assistant" />}
            </button>
        </div>
    )
}

export default Chatbot
