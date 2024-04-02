import { Route, Routes } from "react-router-dom";
import { Login, Signup } from "./components";
import Home from './Home';
import ClientView from "./ClientView";


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/clientview" element={<ClientView />} />
      </Routes>
    </div>
  );
}

export default App;