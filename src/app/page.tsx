import Header from '@/components/Header';
import CalculatorForm from '@/components/CalculatorForm';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <CalculatorForm />
      </main>

      <footer className="w-full text-center py-8 text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Stock Ratio Calculator. For educational purposes only.</p>
      </footer>
    </div>
  );
}
