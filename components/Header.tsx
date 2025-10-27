import React from 'react';
import { UserProfile } from '../types';
import BellIcon from './icons/BellIcon';
import SearchIcon from './icons/SearchIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';

interface HeaderProps {
  notification: string;
  userProfile: UserProfile;
}

const Header: React.FC<HeaderProps> = ({ notification, userProfile }) => {
  return (
    <header className="relative flex-shrink-0 bg-dark-800 border-b border-border-color">
      <div className="flex items-center justify-between p-4">
        <div className="relative w-full max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
            <SearchIcon className="h-5 w-5 text-text-light" />
          </div>
          <input
            type="text"
            className="block w-full bg-dark-900 rounded-lg border border-dark-700 pl-10 pr-3 py-2 text-text-main placeholder-text-light focus:bg-dark-800 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Search..."
          />
        </div>
        <div className="flex items-center space-x-4 ml-4">
            <button className="relative p-2 rounded-full hover:bg-dark-700 text-text-light hover:text-text-main">
                <BellIcon className="h-6 w-6"/>
                <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-dark-800"></span>
            </button>
            <div className="flex items-center">
                <img className="h-9 w-9 rounded-full object-cover" src="https://picsum.photos/100" alt="User" />
                <div className="ml-3 hidden md:block">
                    <p className="text-sm font-medium text-text-main">{userProfile.name}</p>
                    <p className="text-xs text-text-light">Premium User</p>
                </div>
                <button className="ml-2 p-1 rounded-full hover:bg-dark-700">
                    <ChevronDownIcon className="h-5 w-5 text-text-light" />
                </button>
            </div>
        </div>
      </div>
      {notification && (
        <div 
            key={Date.now()}
            className="absolute top-4 right-4 z-50 flex items-center bg-green-500/90 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg animate-fade-in-down"
            style={{ backdropFilter: 'blur(5px)' }}
        >
          <CheckCircleIcon className="w-5 h-5 mr-2" />
          {notification}
        </div>
      )}
    </header>
  );
};

export default Header;
