import React, { useEffect, useState } from "react";
import { Plus, Search, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import SnippetCard from "../Components/SnippetCard";

const Home = () => {
    const [darkMode, setDarkMode] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")
    const [snippet, setSnippet] = useState([])
    const decodedKey = atob(process.env.REACT_APP_API_KEY_BASE64);
  

    useEffect(() => {
        const fetchSnippets = async () => {
            try {
                const response = await fetch("https://api.jsonbin.io/v3/b/68ef8e8b43b1c97be969651e", {
                    headers: {
                        "X-Master-Key": decodedKey
                    }
                });
                const data = await response.json();
                setSnippet(data.record.snippets || []);
            } catch (error) {
                console.error("Error fetching snippets:", error);
            }
        };
        fetchSnippets();
        console.log(".env file key", decodedKey)
    }, []);

    const filteredSnippets = snippet.filter(snippet =>
        snippet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        snippet.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())
        ))

    return (
        <div className={`${darkMode ? "bg-[#0f172a] text-gray-100" : "bg-white text-gray-800"} min-h-screen`}>
            <header className="flex flex-wrap items-center justify-between px-6 py-4 border-b border-gray-700">
                <h1 className="text-2xl font-bold tracking-wide">SnippetVault</h1>

                <div className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-xl w-1/3">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search snippets..."
                        className="bg-transparent w-full outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => alert("Add Snippet modal coming soon")}
                        className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg font-medium"
                    >
                        <Link to="/snippet-form">
                            <Plus className="inline-block mr-1" size={16} /> Add Snippet
                        </Link>
                    </button>

                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600"
                    >
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>
            </header>

            {/* Snippet Grid */}
            <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredSnippets.length > 0 ? (
                    filteredSnippets.map((snippet) => (
                        <SnippetCard key={snippet.id} snippet={snippet} darkMode={darkMode} />
                    ))
                ) : (
                    <p className="col-span-full text-center opacity-70">No snippets found.</p>
                )}
            </main>
        </div>
    )
}

export default Home
