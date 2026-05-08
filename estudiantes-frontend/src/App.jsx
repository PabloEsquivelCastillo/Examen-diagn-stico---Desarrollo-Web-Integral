import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ListarEstudiantes from './components/ListarEstudiantes';
import EstudianteForm from './components/EstudianteForm';

function App() {
  return (
    <Router>
      <div className="container">
        <Routes>
          <Route path="/" element={<ListarEstudiantes />} />
          <Route path="/add-estudiante" element={<EstudianteForm />} />
          <Route path="/edit-estudiante/:id" element={<EstudianteForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;