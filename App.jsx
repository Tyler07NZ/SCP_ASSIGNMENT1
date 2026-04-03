import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import SCPPage from "./SCPPage";
import "./styles.css";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/scp/:id" element={<SCPPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;