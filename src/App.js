import SnippetForm from "./Components/SnippetForm";
import Home from "./Pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <div>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/snippet-form" element={<SnippetForm />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
