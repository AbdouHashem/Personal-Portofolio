import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { type ReactNode } from 'react';
import { ErrorBoundary } from '@/components/error-boundary';
import { ThemeProvider } from '@/lib/theme';
import { Layout } from '@/components/site/layout';
import Home from '@/pages/home';
import WorkPage from '@/pages/work';
import ProjectsPage from '@/pages/projects';
import NotFound from '@/pages/not-found';
import '@/i18n';

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Layout>
          <RoutedErrorBoundary>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<ProjectsPage />} />
              <Route path="/work/:slug" element={<WorkPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </RoutedErrorBoundary>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
