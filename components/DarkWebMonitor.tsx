import React, { useState } from 'react';
import ShieldIcon from './icons/ShieldIcon';
import { Page } from '../types';

interface DarkWebMonitorProps {
  setCurrentPage: (page: Page) => void;
}

const DarkWebMonitor: React.FC<DarkWebMonitorProps> = ({ setCurrentPage }) => {
  const [isMonitoring, setIsMonitoring] = useState(false);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-text-main">Dark Web Monitor</h1>
      
      <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-text-main flex items-center">
              <ShieldIcon className="w-6 h-6 mr-2 text-primary" />
              Real-Time Dark Web Monitoring
              <span className="ml-3 text-sm bg-yellow-500/20 text-yellow-300 font-bold px-2.5 py-1 rounded-full">PRO</span>
            </h2>
            <p className="text-text-light mt-2">
              We continuously scan dark web marketplaces, forums, and data dumps for your leaked credentials and personal information.
            </p>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className={`font-semibold ${isMonitoring ? 'text-green-400' : 'text-text-light'}`}>
              {isMonitoring ? 'Monitoring Active' : 'Inactive'}
            </span>
            <button
              onClick={() => setIsMonitoring(!isMonitoring)}
              className={`relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-800 focus:ring-primary ${
                isMonitoring ? 'bg-primary' : 'bg-dark-600'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200 ${
                  isMonitoring ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
      
      {!isMonitoring && (
          <div className="bg-primary/10 border-l-4 border-primary text-teal-300 p-4 rounded-r-lg">
            <div className="flex">
                <div className="py-1">
                    <svg className="h-6 w-6 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div className="ml-3">
                    <p className="font-bold text-teal-200">This is a premium feature.</p>
                    <p className="text-sm">Upgrade to a Pro plan to enable continuous dark web monitoring and receive instant alerts.</p>
                     <button onClick={() => setCurrentPage('Account')} className="mt-2 px-4 py-2 bg-primary text-white font-semibold rounded-md hover:bg-teal-600">Upgrade Now</button>
                </div>
            </div>
          </div>
      )}

      <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
        <h3 className="text-lg font-bold text-text-main mb-4">Monitoring Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center mr-4">
                <ShieldIcon className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <p className="font-semibold text-text-main">Initial Scan Completed</p>
              <p className="text-sm text-text-light">2 days ago</p>
            </div>
            <p className="ml-auto text-sm font-medium text-green-400">No Threats Found</p>
          </div>
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                <ShieldIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-text-main">Monitoring Enabled</p>
              <p className="text-sm text-text-light">2 days ago</p>
            </div>
          </div>
           <div className="flex items-center opacity-60">
            <div className="h-8 w-8 rounded-full bg-red-500/20 flex items-center justify-center mr-4">
                <ShieldIcon className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <p className="font-semibold text-text-main">New Breach Alert (SocialConnect)</p>
              <p className="text-sm text-text-light">Upcoming Scan</p>
            </div>
             <p className="ml-auto text-sm font-medium text-red-400">Potential Threat</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DarkWebMonitor;