import React, { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const SnippetForm = () => {
  const BIN_URL = "https://api.jsonbin.io/v3/b/68ef8e8b43b1c97be969651e"

  const [darkMode, setDarkMode] = useState(true)
  const [formData, setFormData] = useState({
    title: "",
    code: "",
    tags: "",
    language: ""
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const decodedKey = atob(process.env.REACT_APP_API_KEY_BASE64);

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch(BIN_URL, {
        headers: { "X-Master-Key": decodedKey }
      })
      const data = await res.json()
      const existingSnippets = data.record.snippets || []

      const newSnippet = {
        id: Date.now(),
        title: formData.title,
        code: formData.code,
        language: formData.language,
        tags: formData.tags.split(',').map(tag => tag.trim())
      }

      const updatedSnippets = [...existingSnippets, newSnippet]
      await fetch(BIN_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Master-Key": decodedKey
        },
        body: JSON.stringify({ snippets: updatedSnippets })
      })

      alert("Snippet saved successfully!")
      setFormData({ title: "", code: "", tags: "", language: "" })
      navigate("/")

    } catch (err) {
      console.error(err)
      alert("Failed to save snippet.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`${darkMode ? "bg-[#0f172a] text-gray-100" : "bg-white text-gray-800"} min-h-screen p-6`}>
      {/*  Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 mb-6"
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/*  Form */}
      <div className={`${darkMode ? "bg-gray-800 text-gray-900" : "bg-white text-gray-900"} shadow-lg rounded-lg p-8 w-full max-w-md mx-auto`}>
        <h1 className="text-xl font-bold mb-4">Add Snippet</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="border p-2 rounded"
            type="text"
            placeholder="Title"
            required
          />
          <input
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="border p-2 rounded"
            type="text"
            placeholder="Language (e.g., JavaScript)"
            required
          />
          <input
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            className="border p-2 rounded"
            type="text"
            placeholder="Tags (comma-separated)"
          />
          <textarea
            name="code"
            value={formData.code}
            onChange={handleChange}
            className="border p-2 rounded h-32 font-mono"
            placeholder="Your code here..."
            required
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className={`bg-purple-600 hover:bg-purple-700 text-white py-2 rounded transition ${loading && "opacity-50 cursor-not-allowed"}`}
          >
            {loading ? "Saving..." : "Save Snippet"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default SnippetForm
