import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LoginPage } from '../pages/LoginPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ProjectDetailPage } from '../pages/ProjectDetailPage';
import { NewProjectPage } from '../pages/NewProjectPage';
import { useSession } from './providers';
import { AppShell } from '../components/AppShell';

function RequireSession({ children }: { children: React.ReactNode }) {
  const { signedIn } = useSession();
  return signedIn ? <>{children}</> : <Navigate to="/login" replace />;
}

export function AppRouter() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="route-frame" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
        <Routes location={location}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/projects" element={<RequireSession><AppShell><ProjectsPage /></AppShell></RequireSession>} />
          <Route path="/projects/new" element={<RequireSession><AppShell><NewProjectPage /></AppShell></RequireSession>} />
          <Route path="/projects/:projectId" element={<RequireSession><AppShell><ProjectDetailPage /></AppShell></RequireSession>} />
          <Route path="*" element={<Navigate to="/projects" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
