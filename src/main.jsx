import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

function ResumeRedirect() {
  useEffect(() => {
    window.location.replace('/resume.pdf');
  }, []);
  return null;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/resume" element={<ResumeRedirect />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
