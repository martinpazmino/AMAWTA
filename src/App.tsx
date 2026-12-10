import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { LexiconPage } from '@/pages/LexiconPage';
import { ConstellationPage } from '@/pages/ConstellationPage';
import { LibraryPage } from '@/pages/LibraryPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/lexico" element={<LexiconPage />} />
          <Route path="/constelacion" element={<ConstellationPage />} />
          <Route path="/biblioteca" element={<LibraryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
