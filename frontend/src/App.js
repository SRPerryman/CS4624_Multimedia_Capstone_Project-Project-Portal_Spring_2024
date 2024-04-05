import { Route, Routes } from "react-router-dom";
import { Login, Signup } from "./components";
import Home from './Home';
import ClientView from "./ClientView";
import AdminHome from "./AdminHome";
import CreateUser from "./components/CreateUser";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home/*" element={<Home />} />
        <Route path="/clientview" element={<ClientView />} />
        <Route path="/adminhome" element={<AdminHome />} />
        <Route path="/create-user" element={<CreateUser />} />
      </Routes>
    </div>
  );
}

export default App;