
export type Page =
  | 'Dashboard'
  | 'Dark Web Monitor'
  | 'Password Safety'
  | 'Takedown Center'
  | 'AI Privacy Assistant'
  | 'Resources'
  | 'Account';

export interface Breach {
  site: string;
  date: string;
  dataTypes: string[];
  description: string;
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export type TakedownStatus = 'Not Started' | 'Sent' | 'Pending' | 'Completed';

export interface DataBroker {
    name: string;
    description: string;
    status: TakedownStatus;
}

export interface UserProfile {
  name: string;
  notifications: {
    email: boolean;
    browser: boolean;
  };
}
