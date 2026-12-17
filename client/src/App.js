import { useContext, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import UserContext, { UserProvider} from './context/UserContext';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import AboutChurch from './components/AboutChurch';
import OurStory from './components/OurStory';
import OurBeliefs from './components/OurBeliefs';
import Events from './components/Events';
import Ministries from './components/Ministries';
import Children from './components/Children';
import Youth from './components/Youth';
import YoungAdult from './components/YoungAdult';
import Men from './components/Men';
import Women from './components/Women';
import Marriage from './components/Marriage';
import Sermons from './components/Sermons';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ForgotPassword from './components/ForgotPassword';
import Prayer from './components/Prayer';
import Announcements from './components/Announcements';
import AdminDashboard from './components/AdminDashboard';
import AnnouncementForm from './components/AnnouncementForm';
import SiteTextEditor from './components/SiteTextEditor';
import './styling/global.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}

function AppContent() {
  const { user, isLoading } = useContext(UserContext)

  return (
    <Router>
      <ScrollToTop />
      <Header />
      <div className="App">
        {user ? (
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/about/church" element={<AboutChurch />} />
            <Route path="/about/us" element={<Navigate to="/about" replace />} />
            <Route path="/about/story" element={<OurStory />} />
            <Route path="/about/beliefs" element={<OurBeliefs />} />
            <Route path="/events" element={<Events />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/ministries/children" element={<Children />} />
            <Route path="/ministries/youth" element={<Youth />} />
            <Route path="/ministries/young-adult" element={<YoungAdult />} />
            <Route path="/ministries/men" element={<Men />} />
            <Route path="/ministries/women" element={<Women />} />
            <Route path="/ministries/marriage" element={<Marriage />} />
            <Route path="/sermons" element={<Sermons />} />
            <Route path="/prayer" element={<Prayer />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/announcements/new" element={<AnnouncementForm />} />
            <Route
              path="/admin"
              element={user.is_admin || user.is_staff ? <AdminDashboard /> : <Navigate to="/home" replace />}
            />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>          
        ) : (
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/about/church" element={<AboutChurch />} />
            <Route path="/about/us" element={<Navigate to="/about" replace />} />
            <Route path="/about/story" element={<OurStory />} />
            <Route path="/about/beliefs" element={<OurBeliefs />} />
            <Route path="/events" element={<Events />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/ministries/children" element={<Children />} />
            <Route path="/ministries/youth" element={<Youth />} />
            <Route path="/ministries/young-adult" element={<YoungAdult />} />
            <Route path="/ministries/men" element={<Men />} />
            <Route path="/ministries/women" element={<Women />} />
            <Route path="/ministries/marriage" element={<Marriage />} />
            <Route path="/sermons" element={<Sermons />} />
            <Route path="/prayer" element={<Prayer />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/announcements/new" element={<AnnouncementForm />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/SignUp" element={<SignUp />} />
            <Route
              path="/admin"
              element={isLoading ? <div>Loading...</div> : <Navigate to="/home" replace />}
            />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        )}       
      </div>
      <Contact />
      <Footer />
      <SiteTextEditor />
    </Router>
  )
}

function App() {
  return (
    <LanguageProvider>
      <UserProvider>
        <AppContent/>
      </UserProvider>      
    </LanguageProvider>
  );
}

export default App;
