import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store/useStore';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Habits from './pages/Habits';
import Journal from './pages/Journal';
import Analytics from './pages/Analytics';
import Calendar from './pages/Calendar';
import Notes from './pages/Notes';
import Dsa from './pages/Dsa';
import DsaTopicView from './pages/DsaTopicView';
import DsaDifficultyView from './pages/DsaDifficultyView';
import DsaProblemDetail from './pages/DsaProblemDetail';
import Build from './pages/Build';
import Body from './pages/Body';
import People from './pages/People';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/habits" element={<Habits />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/dsa" element={<Dsa />} />
            <Route path="/dsa/:topicId" element={<DsaTopicView />} />
            <Route path="/dsa/:topicId/:difficulty" element={<DsaDifficultyView />} />
            <Route path="/dsa/:topicId/:difficulty/:problemId" element={<DsaProblemDetail />} />
            <Route path="/build" element={<Build />} />
            <Route path="/body" element={<Body />} />
            <Route path="/people" element={<People />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
