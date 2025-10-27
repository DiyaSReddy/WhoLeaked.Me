
import React, { useState } from 'react';
import LogoIcon from './icons/LogoIcon';
import SearchIcon from './icons/SearchIcon';

interface HomePageProps {
  onScan: (item: string) => void;
  isLoading: boolean;
}

const HomePage: React.FC<HomePageProps> = ({ onScan, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleScanClick = () => {
    if (!inputValue.trim()) {
      setError('Please enter an email, phone number, or username.');
      return;
    }
    setError('');
    onScan(inputValue);
  };

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col justify-center items-center p-4 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="inline-block mb-4">
          <LogoIcon className="w-24 h-24 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-text-main">
          WhoLeaked.me?
        </h1>
        <p className="mt-4 text-lg text-text-light">
          Take control of your digital footprint. Instantly check if your personal information has been exposed in data breaches and get actionable steps to secure your accounts.
        </p>
      </div>

      <div className="mt-10 w-full max-w-lg">
        <div className="relative rounded-lg">
          <div className="pointer-events-none absolute inset-y-0 left-0 pl-4 flex items-center">
            <SearchIcon className="h-5 w-5 text-text-light" />
          </div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleScanClick()}
            className="block w-full rounded-lg bg-dark-800 border border-dark-700 pl-12 pr-32 py-4 text-lg text-text-main placeholder-text-light focus:border-primary focus:ring-primary"
            placeholder="Enter email, phone, or username"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            <button
              onClick={handleScanClick}
              disabled={isLoading}
              className="px-6 py-2.5 bg-primary text-white font-semibold rounded-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-800 focus:ring-primary disabled:bg-primary/50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                'Scan Now'
              )}
            </button>
          </div>
        </div>
        {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
      </div>
      <p className="mt-6 text-sm text-gray-500">
        We respect your privacy. Your data is never stored.
      </p>
    </div>
  );
};

export default HomePage;