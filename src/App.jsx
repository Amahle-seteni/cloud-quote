// src/App.jsx
import HireMeBanner from './components/HireMeBanner';
// ...
<HireMeBanner />
import React, { useState } from 'react';
import ComparisonTable from './components/ComparisonTable';
import BarChart from './components/BarChart';
import InputForm from './components/InputForm';
import AnimatedBackground from './components/AnimatedBackground';
import { getCloudQuotes } from './services/pricingService';

function App() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleQuoteClick = (input) => {
    setIsLoading(true);
    setResults([]);

    setTimeout(() => {
      const newResults = getCloudQuotes(input);
      setResults(newResults);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="relative min-h-screen bg-gray-100 p-8 flex items-center justify-center">
      <AnimatedBackground />
      <div className="relative bg-white p-10 rounded-xl shadow-2xl w-full max-w-4xl transform transition-all duration-300 hover:scale-105">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800">Cloud Quote</h1>
          <p className="text-gray-500 mt-2 text-xl">
            Compare cloud costs. Make smart choices.
          </p>
        </div>

        <InputForm onRunComparison={handleQuoteClick} />

        {results.length > 0 && (
          <div className="mt-12 animate-fade-in-up">
            <h2 className="text-2xl font-bold text-gray-700 mb-6">Your Estimated Costs</h2>
            
            <div className="mb-10 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <BarChart data={results} />
            </div>
            
            <ComparisonTable data={results} />
          </div>
        )}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Thank you for using Cloud Quote! Made for the hackathon.</p>
        </div>
      </div>
    </div>
  );
};

export default App;
import Footer from './components/Footer';
// ...
<Footer />