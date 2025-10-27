
import React, { useState } from 'react';
import { Page } from '../types';
import HomeIcon from './icons/HomeIcon';
import ShieldIcon from './icons/ShieldIcon';
import LockIcon from './icons/LockIcon';
import MailIcon from './icons/MailIcon';
import BotIcon from './icons/BotIcon';
import BookIcon from './icons/BookIcon';
import UserIcon from './icons/UserIcon';
import LogoIcon from './icons/LogoIcon';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const navItems: { name: Page; icon: React.FC<React.SVGProps<SVGSVGElement>> }[] = [
  { name: 'Dashboard', icon: HomeIcon },
  { name: 'Dark Web Monitor', icon: ShieldIcon },
  { name: 'Password Safety', icon: LockIcon },
  { name: 'Takedown Center', icon: MailIcon },
  { name: 'AI Privacy Assistant', icon: BotIcon },
  { name: 'Resources', icon: BookIcon },
  { name: 'Account', icon: UserIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <nav className={`bg-dark-800 text-text-main flex flex-col border-r border-border-color transition-all duration-300 ${isExpanded ? 'w-64' : 'w-20'}`}>
      <div className={`flex items-center p-4 border-b border-border-color h-16 ${isExpanded ? 'justify-between' : 'justify-center'}`}>
         {isExpanded && (
            <div className="flex items-center gap-2">
                <LogoIcon className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-primary">WhoLeaked.me?</span>
            </div>
         )}
        <button onClick={() => setIsExpanded(!isExpanded)} className="p-2 rounded-lg hover:bg-dark-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isExpanded ? "M15 19l-7-7 7-7" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
      <ul className="flex-1 px-2 py-4">
        {navItems.map((item) => (
          <li key={item.name}>
            <button
              onClick={() => setCurrentPage(item.name)}
              className={`flex items-center w-full my-1 p-3 text-left rounded-lg transition-colors ${
                currentPage === item.name
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'hover:bg-dark-700 hover:text-text-main'
              } ${!isExpanded ? 'justify-center' : ''}`}
            >
              <item.icon className={`h-6 w-6 ${isExpanded ? 'mr-3' : ''}`} />
              {isExpanded && <span>{item.name}</span>}
              {item.name === 'Dark Web Monitor' && isExpanded && <span className="ml-auto text-xs bg-yellow-500/20 text-yellow-300 font-bold px-2 py-0.5 rounded-full">PRO</span>}
            </button>
          </li>
        ))}
      </ul>
      <div className={`p-4 border-t border-border-color ${!isExpanded ? 'hidden' : ''}`}>
        <div className="bg-dark-700 p-4 rounded-lg text-center">
            <h4 className="font-bold text-text-main">Upgrade to Pro</h4>
            <p className="text-sm text-text-light mt-1 mb-3">Unlock all features and get comprehensive protection.</p>
            <button onClick={() => setCurrentPage('Account')} className="w-full bg-primary text-white font-semibold py-2 rounded-lg hover:bg-teal-600 transition-colors">Upgrade</button>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;