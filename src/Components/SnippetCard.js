import React from 'react'
import { Copy } from 'lucide-react'

const SnippetCard = ({ snippet, darkMode }) => {
    const handleCopy = () => {
        navigator.clipboard.writeText(snippet.code);
        alert("Snippet copied")
    }

    return (
        <div
            className={`p-4 rounded-2xl shadow-md border ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
                }`}
        >
            <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold text-lg">{snippet.title}</h2>
                <button onClick={handleCopy}>
                    <Copy size={16} className="opacity-70 hover:opacity-100" />
                </button>
            </div>

            <textarea
                className={` ${darkMode ? "bg-gray-800 text-gray-200" : "bg-white !text-gray-700"}text-sm w-full h-[15rem] p-3 rounded-lg overflow-x-auto`}
                value={snippet.code}
            >
                {/* <code>{snippet.code}</code> */}
            </textarea>

            <div className="flex flex-wrap gap-2 mt-3">
                {snippet.tags.map((tag, index) => (
                    <span
                        key={index}
                        className="text-xs bg-indigo-600 px-2 py-1 rounded-md"
                    >
                        #{tag}
                    </span>
                ))}
            </div>
        </div>
    )
}

export default SnippetCard
