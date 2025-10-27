import React from 'react';
import { Breach } from '../types';
import CheckCircleIcon from './icons/CheckCircleIcon';
import RiskGauge from './RiskGauge';
import { PRIVACY_GRADE_INFO } from '../constants';
import {
    ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';

interface DashboardProps {
    breaches: Breach[];
    scannedItem: string;
}

const DATA_TYPE_WEIGHTS: Record<string, number> = {
    'Password': 15,
    'SSN': 20,
    'Aadhaar': 20,
    'Credit Card': 18,
    'Phone Number': 8,
    'Address': 7,
    'Email': 5,
    'Full Name': 4,
    'Username': 3,
};

const calculateDynamicRiskScore = (breaches: Breach[]) => {
    if (breaches.length === 0) {
        return { score: 5 }; // Very Low risk
    }

    let totalRiskPoints = 0;
    const currentYear = new Date().getFullYear();

    breaches.forEach(breach => {
        let breachRisk = 0;
        
        breach.dataTypes.forEach(type => {
            const weightKey = Object.keys(DATA_TYPE_WEIGHTS).find(key => type.toLowerCase().includes(key.toLowerCase()));
            breachRisk += weightKey ? DATA_TYPE_WEIGHTS[weightKey] : 2;
        });

        const breachYear = new Date(breach.date).getFullYear();
        const yearsAgo = Math.max(0, currentYear - breachYear);
        const recencyMultiplier = Math.pow(0.85, yearsAgo); 

        totalRiskPoints += breachRisk * recencyMultiplier;
    });

    const score = Math.min(100, Math.round(totalRiskPoints));
    
    return { score };
};

const calculatePrivacyGrade = (score: number): keyof typeof PRIVACY_GRADE_INFO => {
    if (score <= 10) return 'A';
    if (score <= 30) return 'B';
    if (score <= 50) return 'C';
    if (score <= 70) return 'D';
    return 'F';
};

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`bg-dark-800/80 p-6 rounded-xl border border-dark-700 ${className}`} style={{ backdropFilter: 'blur(10px)' }}>
        {children}
    </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-700 p-2 border border-dark-600 rounded-md text-sm">
          <p className="label text-text-light">{`${label} : ${payload[0].value}`}</p>
        </div>
      );
    }
  
    return null;
  };

const Dashboard: React.FC<DashboardProps> = ({ breaches, scannedItem }) => {
    const risk = calculateDynamicRiskScore(breaches);
    const grade = calculatePrivacyGrade(risk.score);
    const gradeInfo = PRIVACY_GRADE_INFO[grade];

    // Prepare data for charts
    const breachesByYear = breaches.reduce((acc: Record<string, number>, breach) => {
        const year = new Date(breach.date).getFullYear().toString();
        acc[year] = (acc[year] || 0) + 1;
        return acc;
    }, {});
    const timelineData = Object.keys(breachesByYear).sort().map(year => ({ year, breaches: breachesByYear[year] }));

    const dataTypesCount = breaches.flatMap(b => b.dataTypes).reduce((acc: Record<string, number>, type) => {
        acc[type] = (acc[type] || 0) + 1;
        return acc;
    }, {});
    const pieData = Object.keys(dataTypesCount).map(name => ({ name, value: dataTypesCount[name] }));
    const PIE_COLORS = ['#2dd4bf', '#34d399', '#f59e0b', '#ef4444', '#a855f7', '#6366f1', '#f472b6'];

    
    return (
        <div 
            className="relative space-y-6 rounded-lg -m-4 sm:-m-6 md:-m-8 p-4 sm:p-6 md:p-8 min-h-full"
        >
            <div className="absolute inset-0 bg-cover bg-center bg-fixed -z-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop')" }}></div>
            <div className="absolute inset-0 bg-dark-900/60 -z-10"></div> {/* Overlay */}
            
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-text-main">Scan Results for <span className="text-primary">{scannedItem}</span></h1>
                <p className="text-text-light mt-1">Here's a summary of your data exposure based on public breach records.</p>
                
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
                    <div className="lg:col-span-2">
                        <Card className="flex flex-col items-center justify-center h-full">
                            <h2 className="text-lg font-semibold text-text-light mb-4 w-full text-center">Privacy Risk Score</h2>
                            <RiskGauge score={risk.score} />
                        </Card>
                    </div>
                     <div className="lg:col-span-2">
                        <Card className="h-full">
                            <h2 className="text-lg font-semibold text-text-light mb-4">Recommended Actions</h2>
                            <ul className="space-y-4">
                                <li className="p-4 rounded-lg border border-dark-600 hover:bg-dark-700/50 transition-colors">
                                    <h3 className="font-semibold text-text-main">Review Your Financial Statements</h3>
                                    <p className="text-sm text-text-light">Since financial information may have been exposed, carefully check your bank and credit card statements for any suspicious activity.</p>
                                </li>
                                <li className="p-4 rounded-lg border border-dark-600 hover:bg-dark-700/50 transition-colors">
                                    <h3 className="font-semibold text-text-main">Revoke Old Sessions</h3>
                                    <p className="text-sm text-text-light">Log out of all devices and sessions for the affected account to ensure any unauthorized access is cut off.</p>
                                </li>
                                <li className="p-4 rounded-lg border border-dark-600 hover:bg-dark-700/50 transition-colors">
                                    <h3 className="font-semibold text-text-main">Request Data Takedown</h3>
                                    <p className="text-sm text-text-light">Use GDPR/CCPA rights to request the breached company to delete your personal data from their systems.</p>
                                </li>
                            </ul>
                        </Card>
                    </div>
                     <div className="lg:col-span-1">
                        <Card className="flex flex-col items-center justify-center h-full text-center">
                             <h2 className="text-lg font-semibold text-text-light mb-4 w-full text-center">Privacy Grade</h2>
                             <div className="w-32 h-32 rounded-full border-4 border-primary flex items-center justify-center">
                                <span className="text-7xl font-bold text-primary">{grade}</span>
                             </div>
                             <p className="mt-4 text-text-light text-sm">{gradeInfo}</p>
                        </Card>
                    </div>
                </div>

                 <div className="mt-6">
                    <Card>
                        <h2 className="text-xl font-bold text-text-main mb-4">Breach Details ({breaches.length} found)</h2>
                        {breaches.length > 0 ? (
                            <div className="space-y-4">
                                {breaches.map((breach, index) => (
                                    <div key={index} className="bg-dark-900/50 p-4 rounded-lg border border-dark-600">
                                        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                                            <p className="font-bold text-lg text-text-main">{breach.site}</p>
                                            <p className="text-sm text-text-light mt-1 sm:mt-0">Breach Date: {breach.date}</p>
                                        </div>
                                        <p className="text-sm text-text-light mt-2">{breach.description}</p>
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            <p className="text-sm font-semibold text-text-light mr-2">Exposed Data:</p>
                                            {breach.dataTypes.map(type => (
                                                <span key={type} className="px-2 py-1 text-xs font-medium text-red-300 bg-red-500/20 rounded-full">{type}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto mb-3"/>
                                <h3 className="text-lg font-bold text-text-main">No Breaches Found</h3>
                                <p className="text-text-light">We didn't find any known data breaches associated with this identifier.</p>
                            </div>
                        )}
                    </Card>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <h2 className="text-xl font-bold text-text-main mb-4">Breach Timeline</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={timelineData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
                                <XAxis dataKey="year" stroke="#8b949e" fontSize={12} />
                                <YAxis allowDecimals={false} stroke="#8b949e" fontSize={12}/>
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#30363d80' }}/>
                                <Bar dataKey="breaches" fill="#2dd4bf" barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                     <Card>
                        <h2 className="text-xl font-bold text-text-main mb-4">Exposed Data Breakdown</h2>
                         <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                    nameKey="name"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend iconSize={10} wrapperStyle={{ fontSize: '12px', color: '#e6edf3' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;