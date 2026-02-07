import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import StarOfTheKing from './pages/StarOfTheKing';
import TruthAboutTheStar from './pages/TruthAboutTheStar';
import NineWarningSigns from './pages/NineWarningSigns';
import SatansFall from './pages/SatansFall';
import MarkOfTheBeast from './pages/MarkOfTheBeast';
import AgeOfAquarius from './pages/AgeOfAquarius';
import FulfilledProphecies from './pages/FulfilledProphecies';
import JupiterRevealsMessiah from './pages/JupiterRevealsMessiah';
import Livestream from './pages/Livestream';
import Fasting from './pages/Fasting';
import Music from './pages/Music';
import GodsName from './pages/GodsName';
import Contact from './pages/Contact';
import WhenAmericaDividesIsrael from './pages/WhenAmericaDividesIsrael';
import NotFound from './pages/NotFound';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/star-of-the-king" element={<StarOfTheKing />} />
            <Route path="/truth-about-the-star" element={<TruthAboutTheStar />} />
            <Route path="/nine-warning-signs" element={<NineWarningSigns />} />
            <Route path="/satans-fall" element={<SatansFall />} />
            <Route path="/mark-of-the-beast" element={<MarkOfTheBeast />} />
            <Route path="/age-of-aquarius" element={<AgeOfAquarius />} />
            <Route path="/fulfilled-prophecies" element={<FulfilledProphecies />} />
            <Route path="/jupiter-reveals-messiah" element={<JupiterRevealsMessiah />} />
            <Route path="/livestream" element={<Livestream />} />
            <Route path="/fasting" element={<Fasting />} />
            <Route path="/music" element={<Music />} />
            <Route path="/gods-name" element={<GodsName />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/when-america-divides-israel" element={<WhenAmericaDividesIsrael />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <BackToTop />
        </Layout>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
