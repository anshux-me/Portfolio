import { StrictMode, Suspense, lazy, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

const TravelPage = lazy(() => import('./pages/TravelPage.jsx'));

function ResumeRedirect() {
  useEffect(() => {
    window.location.replace('/resume.pdf');
  }, []);
  return null;
}

function TravelFallback() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#F6F1E6] text-[#283A42]"
      role="status"
      aria-live="polite"
    >
      <p style={{ fontFamily: "'Caveat', cursive" }} className="text-3xl tracking-wide">
        Unfolding the atlas…
      </p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/travel"
          element={
            <Suspense fallback={<TravelFallback />}>
              <TravelPage />
            </Suspense>
          }
        />
        <Route path="/resume" element={<ResumeRedirect />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
