import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import ValidatePage from './pages/ValidatePage';
import UpdatePage from './pages/UpdatePage';
import SuccessPage from './pages/SuccessPage';
import FailurePage from './pages/FailurePage';

const AnimatedRoutes = () => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<HomePage />} />
                <Route path="/validate" element={<ValidatePage />} />
                <Route path="/update" element={<UpdatePage />} />
                <Route path="/success" element={<SuccessPage />} />
                <Route path="/failure" element={<FailurePage />} />
            </Routes>
        </AnimatePresence>
    );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
