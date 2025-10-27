import { DataBroker } from './types';

export const MOCK_DATA_BROKERS: DataBroker[] = [
    {
        name: 'PeopleFinder Pro',
        description: 'Aggregates personal information from public records and social media.',
        status: 'Not Started',
    },
    {
        name: 'DataGiant',
        description: 'Sells marketing lists and detailed consumer profiles to businesses.',
        status: 'Sent',
    },
    {
        name: 'InfoTrace',
        description: 'Provides background check services and identity verification.',
        status: 'Pending',
    },
    {
        name: 'ConnectSphere',
        description: 'A professional networking data aggregator that exposed contact lists.',
        status: 'Completed',
    }
]

export const PRIVACY_GRADE_INFO = {
    A: "Excellent. No breaches found and strong privacy practices detected.",
    B: "Good. Only minor issues found, with limited exposure in past breaches.",
    C: "Average. Your information has appeared in a few data breaches. Action is recommended.",
    D: "Poor. Your data has been exposed in multiple significant breaches. Immediate action required.",
    F: "Critical. Your sensitive information is widely exposed and at high risk.",
};