import React, { useState } from 'react';
import LockIcon from './icons/LockIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';
import XCircleIcon from './icons/XCircleIcon';

const PWNED_PASSWORDS = new Set([
  '123456', 'password', '12345678', 'qwerty', '123456789',
  '12345', '111111', '1234567', 'sunshine', 'iloveyou',
  'princess', 'admin', 'welcome', 'test', '123',
]);

const PasswordSafety: React.FC = () => {
    const [password, setPassword] = useState('');
    const [result, setResult] = useState<'safe' | 'pwned' | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const checkPassword = () => {
        if (!password) return;
        setIsLoading(true);
        setTimeout(() => {
            // Simulate k-anonymity check against a list of common pwned passwords
            if (PWNED_PASSWORDS.has(password.toLowerCase())) {
                setResult('pwned');
            } else {
                setResult('safe');
            }
            setIsLoading(false);
        }, 1000);
    };

    const getStrength = () => {
        const pass = password || '';
        if (pass.length === 0) return 0;
        if (pass.length < 8) return 1;
    
        let score = 2; // Base score for 8+ characters
        if (/[A-Z]/.test(pass)) score++; // Has uppercase
        if (/[0-9]/.test(pass)) score++; // Has numbers
        if (/[^A-Za-z0-9]/.test(pass)) score++; // Has symbols
        
        return Math.min(score, 5);
    };

    const strength = getStrength();
    
    const strengthConfig = [
        { text: '', color: 'bg-dark-600' }, // score 0
        { text: 'Very Weak', color: 'bg-red-500' }, // score 1
        { text: 'Weak', color: 'bg-orange-500' }, // score 2
        { text: 'Medium', color: 'bg-yellow-500' }, // score 3
        { text: 'Strong', color: 'bg-lime-500' }, // score 4
        { text: 'Very Strong', color: 'bg-green-500' }, // score 5
    ];

    const currentStrength = strengthConfig[strength];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-text-main">Password Safety</h1>

            <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
                <h2 className="text-xl font-bold text-text-main mb-2">Password Leak Checker</h2>
                <p className="text-text-light mb-4">Check if your password has appeared in a data breach using k-anonymity, which keeps your password private.</p>
                <div className="flex items-center space-x-2">
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setResult(null); }}
                        placeholder="Enter a password to check"
                        className="flex-grow p-3 bg-dark-900 border border-dark-700 rounded-lg focus:ring-primary focus:border-primary text-text-main"
                    />
                    <button
                        onClick={checkPassword}
                        disabled={isLoading || !password}
                        className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-teal-600 disabled:bg-primary/50"
                    >
                        {isLoading ? (
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        ) : 'Check'}
                    </button>
                </div>
                {result && (
                    <div className={`mt-4 p-4 rounded-lg flex items-center ${result === 'safe' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                        {result === 'safe' ? <CheckCircleIcon className="h-6 w-6 mr-3" /> : <XCircleIcon className="h-6 w-6 mr-3" />}
                        <p className="font-semibold">
                            {result === 'safe' ? 'Good news! This password was not found in any known data breaches.' : 'Oh no! This password has been found in a data breach. Do not use it.'}
                        </p>
                    </div>
                )}
                 <div className="mt-4">
                    <h3 className="text-text-light font-medium mb-2">Password Strength</h3>
                    <div className="flex items-center space-x-2">
                        <div className="w-full bg-dark-600 rounded-full h-2.5">
                            <div className={`h-2.5 rounded-full transition-all duration-300 ${currentStrength.color}`} style={{ width: `${(strength / 5) * 100}%` }}></div>
                        </div>
                        <span className="text-sm font-semibold text-text-light w-24 text-right">{currentStrength.text}</span>
                    </div>
                </div>
            </div>

            <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
                <h2 className="text-xl font-bold text-text-main mb-4">Reused Passwords</h2>
                <p className="text-text-light mb-4">Using the same password across multiple sites is risky. If one site is breached, all your accounts are vulnerable.</p>
                <ul className="space-y-3">
                    <li className="flex items-center p-3 bg-red-500/10 rounded-lg">
                        <div className="h-8 w-8 rounded-full bg-red-500/20 flex items-center justify-center mr-4">
                            <LockIcon className="h-5 w-5 text-red-400"/>
                        </div>
                        <div>
                            <p className="font-semibold text-text-main">Password for <span className="text-red-400">SocialConnect</span></p>
                            <p className="text-sm text-text-light">Reused on 2 other sites (E-Shop, GamingVerse)</p>
                        </div>
                        <button className="ml-auto px-4 py-2 text-sm border border-dark-700 font-semibold rounded-lg hover:bg-dark-700">Change Password</button>
                    </li>
                     <li className="flex items-center p-3 bg-dark-700/50 rounded-lg">
                        <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center mr-4">
                            <LockIcon className="h-5 w-5 text-green-400"/>
                        </div>
                        <div>
                            <p className="font-semibold text-text-main">Password for <span className="text-green-400">SecureBank</span></p>
                            <p className="text-sm text-text-light">Unique and strong password</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default PasswordSafety;