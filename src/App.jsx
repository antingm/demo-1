import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import StickyMobileFooter from './components/StickyMobileFooter';

function App() {
  return (
    <>
      {/* 頂部導航列 */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="text-xl font-bold text-orange-500">
              潔淨管家
            </a>
          </div>
        </div>
      </header>

      {/* 主要內容 */}
      <main className="pt-16">
        <Hero />
        <PainPoints />
        <Pricing />
        <Testimonials />
        <FAQ />
      </main>

      <StickyMobileFooter />
    </>
  );
}

export default App;

