import { Route, Routes } from "react-router-dom";
import { Login, Signup } from "./components";
import Home from './Home';
import AdminHome from "./AdminHome";
import CreateUser from "./components/CreateUser";
import CreateProject from "./components/CreateProject";
import Collections from "./components/Collections";
import CollectionDetails from './components/CollectionDetails';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home/*" element={<Home />} />
        <Route path="/create-project" element={<CreateProject />} />
        <Route path="/adminhome" element={<AdminHome />} />
        <Route path="/create-user" element={<CreateUser />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/collections/:collectionName" element={<CollectionDetails />} />
      </Routes>
    </div>
  );
}

export default App;