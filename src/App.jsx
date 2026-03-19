import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { SunoGuide } from './pages/SunoGuide';
import { AvatarGuide } from './pages/AvatarGuide';
import { VeoGuide } from './pages/VeoGuide';
import { ConsistencyGuide } from './pages/ConsistencyGuide';
import { PromptTerms } from './pages/PromptTerms';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/suno" element={<SunoGuide />} />
          <Route path="/avatar" element={<AvatarGuide />} />
          <Route path="/veo" element={<VeoGuide />} />
          <Route path="/consistency" element={<ConsistencyGuide />} />
          <Route path="/terms" element={<PromptTerms />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
