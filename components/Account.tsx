import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface AccountProps {
    onSignOut: () => void;
    showNotification: (message: string) => void;
    userProfile: UserProfile;
    onProfileUpdate: (name: string, notifications: { email: boolean, browser: boolean }) => void;
}

const Account: React.FC<AccountProps> = ({ onSignOut, showNotification, userProfile, onProfileUpdate }) => {
  const [name, setName] = useState(userProfile.name);
  const [emailNotifications, setEmailNotifications] = useState(userProfile.notifications.email);
  const [browserNotifications, setBrowserNotifications] = useState(userProfile.notifications.browser);

  useEffect(() => {
    setName(userProfile.name);
    setEmailNotifications(userProfile.notifications.email);
    setBrowserNotifications(userProfile.notifications.browser);
  }, [userProfile]);

  const handleSaveChanges = () => {
    onProfileUpdate(name, { email: emailNotifications, browser: browserNotifications });
    showNotification('Changes saved successfully!');
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
        <div>
            <h1 className="text-3xl font-bold text-text-main">Account Settings</h1>
            <p className="text-text-light mt-1">Manage your profile, notifications, and subscription.</p>
        </div>

      <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
        <h2 className="text-xl font-bold text-text-main border-b border-border-color pb-4 mb-4">Profile Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-sm font-medium text-text-light">Full Name</label>
                <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)} 
                    className="mt-1 block w-full bg-dark-700 text-text-main rounded-lg border-dark-600 focus:border-primary focus:ring-primary" 
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-text-light">Email Address</label>
                <input type="email" defaultValue="alex.j@example.com" disabled className="mt-1 block w-full rounded-lg border-dark-600 bg-dark-700 text-text-light cursor-not-allowed" />
            </div>
        </div>
        <div className="flex items-center mt-6">
            <button onClick={handleSaveChanges} className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-teal-600">Save Changes</button>
        </div>
      </div>
      
       <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
        <h2 className="text-xl font-bold text-text-main border-b border-border-color pb-4 mb-4">Notification Settings</h2>
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="font-semibold text-text-main">Email Notifications</h3>
                    <p className="text-sm text-text-light">Receive alerts for new breaches and security reports.</p>
                </div>
                <button 
                    onClick={() => setEmailNotifications(!emailNotifications)}
                    className={`relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-800 focus:ring-primary ${emailNotifications ? 'bg-primary' : 'bg-dark-600'}`}
                >
                    <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200 ${emailNotifications ? 'translate-x-5' : 'translate-x-0'}`}/>
                </button>
            </div>
             <div className="flex justify-between items-center">
                <div>
                    <h3 className="font-semibold text-text-main">Browser Notifications</h3>
                    <p className="text-sm text-text-light">Get instant alerts directly in your browser.</p>
                </div>
                 <button 
                    onClick={() => setBrowserNotifications(!browserNotifications)}
                    className={`relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-800 focus:ring-primary ${browserNotifications ? 'bg-primary' : 'bg-dark-600'}`}
                >
                    <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200 ${browserNotifications ? 'translate-x-5' : 'translate-x-0'}`}/>
                </button>
            </div>
        </div>
      </div>

       <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
        <h2 className="text-xl font-bold text-text-main border-b border-border-color pb-4 mb-4">Subscription</h2>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
                <p className="text-text-light">Your current plan:</p>
                <p className="text-2xl font-bold text-primary flex items-center">
                    Premium Plan
                    <span className="ml-3 text-sm bg-yellow-500/20 text-yellow-300 font-bold px-2.5 py-1 rounded-full">PRO</span>
                </p>
            </div>
             <button className="mt-4 md:mt-0 px-5 py-2.5 border border-dark-700 text-text-main font-semibold rounded-lg hover:bg-dark-700">Manage Subscription</button>
        </div>
      </div>
      
      <div className="text-center">
          <button 
            onClick={onSignOut}
            className="px-6 py-2 bg-red-500/10 text-red-400 font-semibold rounded-lg hover:bg-red-500/20">
            Sign Out
          </button>
      </div>

    </div>
  );
};

export default Account;