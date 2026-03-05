import { Navbar } from "@/components/Navbar";

const messages = [
    { id: 1, sender: "Alice", text: "Hey! How are you?", time: "10:30 AM" },
    { id: 2, sender: "You", text: "I'm good! How about you?", time: "10:31 AM" },
    { id: 3, sender: "Alice", text: "Doing great! Want to grab coffee later?", time: "10:32 AM" },
    { id: 4, sender: "You", text: "Sure! Around 3 PM works for me", time: "10:33 AM" },
    { id: 5, sender: "Alice", text: "Perfect! See you then 😊", time: "10:34 AM" },
    { id: 6, sender: "You", text: "Looking forward to it! ☕", time: "10:35 AM" },
    { id: 7, sender: "Alice", text: "Me too! It's been a while since we caught up.", time: "10:36 AM" },
    { id: 8, sender: "You", text: "Yeah, we should do this more often!", time: "10:37 AM" },
    { id: 9, sender: "Alice", text: "Agreed! Let's make it a regular thing.", time: "10:38 AM" },
    { id: 10, sender: "You", text: "Sounds like a plan! See you at 3!", time: "10:39 AM" },
    { id: 11, sender: "Alice", text: "See you! 😊", time: "10:40 AM" },
    { id: 12, sender: "You", text: "Bye for now!", time: "10:41 AM" },
    { id: 13, sender: "Alice", text: "Take care!", time: "10:42 AM" },
    { id: 14, sender: "You", text: "You too! Talk soon!", time: "10:43 AM" }
];

const friends = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank", "Alice", "Bob", "Charlie", "David", "Eve", "Frank", "Alice", "Bob", "Charlie", "David", "Eve", "Frank"];

export default function chat() {
    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-100 flex flex-row">
                {/* Left Sidebar - Friend List */}
                <div className="w-48 bg-gray-200 p-4 border-r border-gray-300 flex flex-col items-start h-[calc(100vh-4rem)]">
                    <h2 className="text-white font-bold text-center text-lg mb-4 bg-gray-600 p-2 rounded w-full">Friends</h2>
                    <ul className="space-y-2 w-full overflow-y-auto flex-1">
                        {friends.map((friend, idx) => (
                            <li key={idx} className="p-3 bg-white rounded-lg hover:bg-blue-100 text-black cursor-pointer transition">
                                {friend}
                            </li>
                        ))}
                    </ul>
                </div>
                {/* Right Side - Chat Area */}
                <div className="flex-1 bg-gray-50 ml-2 mr-2 mb-2 rounded-lg flex flex-col">
                    <div className="fixed top-16 left-48 right-2 bg-white border-b-2 border-gray-300 p-4 flex flex-row justify-between items-center rounded-t-lg shadow-sm z-40">
                        <h1 className="text-black font-bold text-lg">Chat with Alice</h1>
                        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold transition">
                            Call
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="pt-32 pb-24 px-4 overflow-y-auto flex-1">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`mb-4 flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-xs px-4 py-2 rounded-lg ${msg.sender === "You" ? "bg-blue-500 text-white" : "bg-gray-300 text-black"}`}>
                                    <p className="text-sm">{msg.text}</p>
                                    <span className={`text-xs ${msg.sender === "You" ? "text-blue-100" : "text-gray-600"}`}>{msg.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Fixed Input Area */}
                    <div className="fixed bottom-2 left-50 right-2 bg-white border-t-2 border-gray-300 p-4 flex flex-row gap-2 rounded-b-lg">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="flex-1 px-4 text-black py-2 border border-gray-300 rounded-lg focus:outline-none focus:bg-blue-50"
                        />
                        <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition">
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}