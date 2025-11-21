import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Form from "./pages/Form";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <nav>
        <Link to="/">Home</Link> | <Link to="/new">Nuevo</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<Form />} />
        <Route path="/edit/:id" element={<Form />} />
      </Routes>
    </div>
  );
}

export default App;

