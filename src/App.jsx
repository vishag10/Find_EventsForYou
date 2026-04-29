import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedEvents from './components/FeaturedEvents';
import CategorySection from './components/CategorySection';
import EventGrid from './components/EventGrid';
import EventDetail from './components/EventDetail';
import MapView from './components/MapView';
import SubmitEvent from './components/SubmitEvent';
import Footer from './components/Footer';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedEvents />
      <CategorySection />
      <EventGrid />
    </>
  );
}

function AppLayout() {
  const { pathname } = useLocation();
  const isMapPage = pathname === '/map';

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/event/:id" element={<EventDetail />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/submit" element={<SubmitEvent />} />
        </Routes>
      </main>
      {!isMapPage && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
