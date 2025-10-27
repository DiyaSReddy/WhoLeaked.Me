import React, { useState } from 'react';
import { DataBroker, TakedownStatus } from '../types';
import { MOCK_DATA_BROKERS } from '../constants';
import MailIcon from './icons/MailIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';
import ClockIcon from './icons/ClockIcon';
import SendIcon from './icons/SendIcon';

const TakedownCenter: React.FC = () => {
    const [brokers, setBrokers] = useState<DataBroker[]>(MOCK_DATA_BROKERS);

    const handleRequest = (brokerName: string) => {
        setBrokers(brokers.map(b => b.name === brokerName ? { ...b, status: 'Sent' } : b));
    };

    const StatusBadge: React.FC<{ status: TakedownStatus }> = ({ status }) => {
        const baseClasses = "flex items-center text-xs font-bold px-2.5 py-1 rounded-full";
        switch (status) {
            case 'Completed':
                return <span className={`${baseClasses} bg-green-500/20 text-green-300`}><CheckCircleIcon className="w-3 h-3 mr-1.5"/>Completed</span>;
            case 'Sent':
                return <span className={`${baseClasses} bg-blue-500/20 text-blue-300`}><SendIcon className="w-3 h-3 mr-1.5"/>Sent</span>;
            case 'Pending':
                return <span className={`${baseClasses} bg-yellow-500/20 text-yellow-300`}><ClockIcon className="w-3 h-3 mr-1.5"/>Pending</span>;
            case 'Not Started':
                return <span className={`${baseClasses} bg-dark-600 text-text-light`}>Not Started</span>;
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-text-main">Takedown Center</h1>
            
            <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-text-main">Automated Data Removal</h2>
                        <p className="text-text-light mt-1">Send removal requests to data brokers who may be selling your information.</p>
                    </div>
                    <button className="mt-3 md:mt-0 px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-teal-600 flex items-center">
                        <MailIcon className="w-5 h-5 mr-2" />
                        Send All Requests
                        <span className="ml-2 text-xs bg-yellow-500/20 text-yellow-300 font-bold px-2 py-0.5 rounded-full">PRO</span>
                    </button>
                </div>
            </div>

            <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
                <div className="p-6">
                    <h3 className="text-lg font-bold text-text-main">Data Broker List</h3>
                    <p className="text-text-light text-sm">We've identified these data brokers that may have your profile.</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-dark-900/50">
                            <tr>
                                <th className="p-4 text-left text-sm font-semibold text-text-light">Broker Name</th>
                                <th className="p-4 text-left text-sm font-semibold text-text-light">Status</th>
                                <th className="p-4 text-left text-sm font-semibold text-text-light">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-color">
                            {brokers.map((broker) => (
                                <tr key={broker.name}>
                                    <td className="p-4">
                                        <p className="font-semibold text-text-main">{broker.name}</p>
                                        <p className="text-sm text-text-light hidden sm:block">{broker.description}</p>
                                    </td>
                                    <td className="p-4">
                                        <StatusBadge status={broker.status} />
                                    </td>
                                    <td className="p-4">
                                        <button 
                                            onClick={() => handleRequest(broker.name)}
                                            disabled={broker.status !== 'Not Started'}
                                            className="px-4 py-2 border border-dark-700 font-semibold rounded-lg text-text-main hover:bg-dark-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                        >
                                            Request Removal
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
             <div className="bg-dark-800 p-6 rounded-xl border border-dark-700">
                <h2 className="text-xl font-bold text-text-main mb-2">Generate Takedown Template</h2>
                <p className="text-text-light mb-4">Manually send GDPR/CCPA removal requests using these templates.</p>
                <div className="space-y-2 sm:space-y-0 sm:space-x-2">
                    <button className="px-4 py-2 border border-dark-700 font-semibold rounded-lg hover:bg-dark-700 text-text-main">Generate GDPR Template</button>
                    <button className="px-4 py-2 border border-dark-700 font-semibold rounded-lg hover:bg-dark-700 text-text-main">Generate CCPA Template</button>
                </div>
            </div>
        </div>
    );
};

export default TakedownCenter;