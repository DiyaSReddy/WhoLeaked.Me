import React, { useState, useCallback } from 'react';
import { Page, Breach, UserProfile } from './types';
import { getBreachDataFromAI } from './services/geminiService';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DarkWebMonitor from './components/DarkWebMonitor';
import PasswordSafety from './components/PasswordSafety';
import TakedownCenter from './components/TakedownCenter';
import AIAssistant from './components/AIAssistant';
import Resources from './components/Resources';
import Account from './components/Account';
import HomePage from './components/HomePage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [breachData, setBreachData] = useState<Breach[] | null>(null);
  const [scannedItem, setScannedItem] = useState<string>('');
  const [notification, setNotification] = useState<string>('');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Alex Johnson',
    notifications: {
      email: true,
      browser: false,
    },
  });

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification('');
    }, 3000);
  };

  const handleProfileUpdate = (name: string, notifications: { email: boolean; browser: boolean; }) => {
    setUserProfile({ name, notifications });
  };

  const handleScan = useCallback(async (item: string) => {
    setIsLoading(true);
    setScannedItem(item);
    try {
      const breaches = await getBreachDataFromAI(item);
      setBreachData(breaches);
      setIsAuthenticated(true);
      setCurrentPage('Dashboard');
    } catch (error) {
      console.error("Failed to fetch breach data:", error);
      // Optionally show an error notification to the user
      showNotification("Failed to scan. Please try again.");
      setBreachData([]); // Reset to a safe state
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleSignOut = useCallback(() => {
    setIsAuthenticated(false);
    setBreachData(null);
    setScannedItem('');
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard breaches={breachData || []} scannedItem={scannedItem} />;
      case 'Dark Web Monitor':
        return <DarkWebMonitor setCurrentPage={setCurrentPage} />;
      case 'Password Safety':
        return <PasswordSafety />;
      case 'Takedown Center':
        return <TakedownCenter />;
      case 'AI Privacy Assistant':
        return <AIAssistant />;
      case 'Resources':
        return <Resources />;
      case 'Account':
        return <Account 
                  onSignOut={handleSignOut} 
                  showNotification={showNotification} 
                  userProfile={userProfile}
                  onProfileUpdate={handleProfileUpdate}
                />;
      default:
        return <Dashboard breaches={breachData || []} scannedItem={scannedItem} />;
    }
  };

  if (!isAuthenticated) {
    return <HomePage onScan={handleScan} isLoading={isLoading} />;
  }

  return (
    <div className="flex h-screen bg-dark-900 font-sans">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header notification={notification} userProfile={userProfile} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-dark-900 p-4 sm:p-6 md:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;