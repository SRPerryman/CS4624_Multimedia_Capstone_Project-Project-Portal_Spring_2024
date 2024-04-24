import { Route, Routes } from "react-router-dom";
import { Login, Signup } from "./components";
import Home from './Home';
import ClientHome from "./ClientHome";
import AdminHome from "./AdminHome";
import CreateUser from "./components/CreateUser";
import CreateProject from "./components/CreateProject";
import CollectionDetails from './components/CollectionDetails';
import OldCollectionDetails from './components/OldCollectionDetails';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home/*" element={<Home />} />
        <Route path="/create-project" element={<CreateProject />} />
        <Route path="/clienthome" element={<ClientHome />} />
        <Route path="/adminhome" element={<AdminHome />} />
        <Route path="/create-user" element={<CreateUser />} />
        <Route path="/collections/:collectionName" element={<CollectionDetails />} />
        <Route path="/oldcollections/:collectionName" element={<OldCollectionDetails />} />
      </Routes>
    </div>
  );
}

export default App;