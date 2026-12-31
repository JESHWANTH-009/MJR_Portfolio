import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { NeuralBackground } from '@/components/layout/NeuralBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { FloatingChatbot } from '@/components/chatbot/FloatingChatbot';
import { Home } from '@/pages/Home';
import { ProjectPage } from '@/pages/ProjectPage';
import { AILabPage } from '@/pages/AILab';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen text-ink-primary">
        <NeuralBackground />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/ai-lab" element={<AILabPage />} />
        </Routes>
        <Footer />
        <BackToTop />
        <FloatingChatbot />
      </div>
    </BrowserRouter>
  );
};

export default App;
