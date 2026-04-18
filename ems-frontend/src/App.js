import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ListEmployee from './components/ListEmployee';
import CreateEmployee from './components/CreateEmployee';
import Login from './components/Login';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ListEmployee />} />
        <Route path="/add-employee" element={<CreateEmployee />} />
        <Route path="/edit-employee/:id" element={<CreateEmployee />} />
      </Routes>
    </Router>
  );
}
export default App;