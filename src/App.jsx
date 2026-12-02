import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Movie from './pages/Movie';
import Contact from './pages/Contact';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';

function App() {
  return (
    <Router>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie" element={<Movie/>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/movie-details/:id" element={<MovieDetails />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;