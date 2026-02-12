import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { AiPlanner } from './components/AiPlanner';
import { Works } from './components/Works';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import CategoryPage from './CategoryPage'; // 作成したページを読み込み

function App() {
  return (
    <Routes>
      {/* トップページの設定 */}
      <Route path="/" element={
        <div className="font-sans antialiased bg-wood-50 text-wood-900 selection:bg-wood-300 selection:text-wood-900">
          <Header />
          <main>
            <Hero />
            <About />
            <Services />
            <AiPlanner />
            <Works />
            <Contact />
          </main>
          <Footer />
        </div>
      } />

      {/* 詳細ページ（CategoryPage）の設定 */}
      <Route path="/category/:categoryId" element={<CategoryPage />} />
    </Routes>
  );
}

export default App;