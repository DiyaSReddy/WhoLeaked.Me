import React, { useState } from 'react';

// New interface for a resource, content is now JSX
interface Resource {
  title: string;
  description: string;
  category: string;
  content: React.ReactNode;
}

// Static resource content, no external dependencies
const resources: Resource[] = [
  {
    title: 'How to Create a Strong, Unique Password',
    description: 'Learn the principles of creating passwords that are hard to crack and easy to remember.',
    category: 'Password Security',
    content: (
      <div className="space-y-4 text-text-light">
        <p>A strong password is your first line of defense. Here's how to create one:</p>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li><strong className="text-text-main">Length is Key:</strong> Aim for at least 12 characters. The longer, the better.</li>
          <li><strong className="text-text-main">Mix It Up:</strong> Use a combination of uppercase letters, lowercase letters, numbers, and symbols (e.g., !@#$%).</li>
          <li><strong className="text-text-main">Avoid the Obvious:</strong> Don't use personal information like your name, birthday, or common words like "password" or "123456".</li>
          <li><strong className="text-text-main">Be Unique:</strong> Use a different password for every single account. This prevents a breach on one site from compromising your other accounts.</li>
          <li><strong className="text-text-main">Use a Password Manager:</strong> Tools like Bitwarden or 1Password can generate and store complex, unique passwords for you, so you only have to remember one master password.</li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Understanding Two-Factor Authentication (2FA)',
    description: 'A deep dive into what 2FA is, why you need it, and how to set it up on your accounts.',
    category: 'Account Security',
    content: (
        <div className="space-y-4 text-text-light">
            <p>Two-Factor Authentication adds a critical second layer of security to your accounts. It requires two types of verification before granting access:</p>
            <ol className="list-decimal list-inside space-y-2 pl-4">
                <li>Something you <strong className="text-text-main">know</strong> (your password).</li>
                <li>Something you <strong className="text-text-main">have</strong> (a code from your phone or a physical key).</li>
            </ol>
            <h4 className="text-lg font-bold text-text-main pt-2">Types of 2FA:</h4>
             <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong className="text-text-main">SMS Codes:</strong> Convenient, but vulnerable to SIM-swapping attacks.</li>
                <li><strong className="text-text-main">Authenticator Apps:</strong> More secure. Apps like Google Authenticator or Authy generate time-sensitive codes on your device.</li>
                <li><strong className="text-text-main">Hardware Keys:</strong> The most secure option. A physical device (like a YubiKey) that you plug into your computer to authenticate.</li>
            </ul>
            <p>Enable 2FA on all your important accounts, especially email, banking, and social media.</p>
        </div>
    ),
  },
  {
    title: 'Recognizing Phishing Scams',
    description: 'Spot the red flags of phishing emails, texts, and calls to protect your sensitive information.',
    category: 'Threats',
    content: (
        <div className="space-y-4 text-text-light">
            <p>Phishing is a fraudulent attempt to trick you into revealing sensitive information. Watch for these red flags:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong className="text-text-main">Sense of Urgency:</strong> Messages that create panic, threatening to close your account or demanding immediate action.</li>
                <li><strong className="text-text-main">Generic Greetings:</strong> Vague greetings like "Dear Customer" instead of your name.</li>
                <li><strong className="text-text-main">Suspicious Links & Attachments:</strong> Hover over links to see the actual URL before clicking. Never open unexpected attachments.</li>
                <li><strong className="text-text-main">Poor Grammar & Spelling:</strong> Professional companies usually proofread their emails.</li>
                <li><strong className="text-text-main">Mismatched Email Address:</strong> Check if the sender's email address matches the company they claim to be from.</li>
            </ul>
            <p>If you're unsure, don't click anything. Go directly to the company's official website or contact them through a known, trusted channel.</p>
        </div>
    ),
  },
   {
    title: 'What Are Data Brokers and How to Opt Out',
    description: 'An explainer on the data broker industry and steps you can take to remove your data.',
    category: 'Data Privacy',
    content: (
        <div className="space-y-4 text-text-light">
            <p>Data brokers are companies that collect your personal information from various sources (public records, social media, purchasing history) and sell it to other companies for marketing, verification, and other purposes.</p>
            <h4 className="text-lg font-bold text-text-main pt-2">Why is this a risk?</h4>
            <p>Your data could be used for targeted advertising, sold to scammers, or exposed in a data breach, increasing your risk of identity theft.</p>
            <h4 className="text-lg font-bold text-text-main pt-2">How to Opt Out:</h4>
            <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong className="text-text-main">Manual Removal:</strong> Most data brokers have an opt-out page on their website, but the process can be tedious and time-consuming.</li>
                <li><strong className="text-text-main">Use a Service:</strong> Paid services can automate the removal process for you, sending requests to hundreds of brokers on your behalf. Our Takedown Center can help with this.</li>
            </ul>
        </div>
    ),
  },
  {
    title: 'A Guide to VPNs for Beginners',
    description: 'Discover how Virtual Private Networks (VPNs) can enhance your online privacy and security.',
    category: 'Tools',
    content: (
        <div className="space-y-4 text-text-light">
            <p>A VPN (Virtual Private Network) creates a secure, encrypted connection between your device and the internet. It routes your traffic through a server run by the VPN provider, hiding your IP address and encrypting your data.</p>
             <h4 className="text-lg font-bold text-text-main pt-2">Key Benefits:</h4>
            <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong className="text-text-main">Public Wi-Fi Security:</strong> Protects your data from being intercepted on unsecured networks (like at cafes or airports).</li>
                <li><strong className="text-text-main">Privacy from your ISP:</strong> Prevents your Internet Service Provider from seeing which websites you visit.</li>
                <li><strong className="text-text-main">Access Geo-restricted Content:</strong> By connecting to a server in another country, you can access content that's only available there.</li>
            </ul>
            <p>Choose a reputable, paid VPN provider with a strict no-logs policy. Free VPNs often have security risks and may sell your data.</p>
        </div>
    ),
  },
  {
    title: 'Securing Your Home Wi-Fi Network',
    description: 'Follow these essential steps to make sure your home network is secure from intruders.',
    category: 'Network Security',
    content: (
        <div className="space-y-4 text-text-light">
            <p>Your home router is the gateway to all your connected devices. Securing it is crucial.</p>
             <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong className="text-text-main">Change Default Credentials:</strong> Immediately change the default admin username and password for your router's settings.</li>
                <li><strong className="text-text-main">Use Strong Encryption:</strong> Ensure your network is using WPA3 or, at minimum, WPA2 encryption. Avoid outdated WEP.</li>
                <li><strong className="text-text-main">Create a Strong Wi-Fi Password:</strong> Use the same principles as creating any other strong password.</li>
                <li><strong className="text-text-main">Enable a Guest Network:</strong> If your router supports it, create a separate network for visitors to keep them off your main network.</li>
                <li><strong className="text-text-main">Keep Firmware Updated:</strong> Router manufacturers release updates to patch security vulnerabilities. Check for updates regularly.</li>
             </ul>
        </div>
    ),
  },
];

const ResourceCard: React.FC<{ resource: Resource; onReadMore: () => void; }> = ({ resource, onReadMore }) => (
  <div className="bg-dark-800 rounded-xl border border-dark-700 flex flex-col justify-between transform hover:-translate-y-1 transition-transform duration-300">
    <div className="p-6">
      <p className="text-sm font-semibold text-primary mb-1">{resource.category}</p>
      <h3 className="text-lg font-bold text-text-main mb-2">{resource.title}</h3>
      <p className="text-sm text-text-light">{resource.description}</p>
    </div>
    <div className="p-6 pt-0">
        <button onClick={onReadMore} className="font-semibold text-primary hover:underline">Read More &rarr;</button>
    </div>
  </div>
);

const ResourceModal: React.FC<{ resource: Resource; onClose: () => void; }> = ({ resource, onClose }) => (
    <div 
        className="fixed inset-0 bg-dark-900/80 z-50 flex items-center justify-center p-4"
        onClick={onClose}
        style={{ backdropFilter: 'blur(5px)' }}
    >
        <div 
            className="bg-dark-800 rounded-xl border border-dark-700 max-w-2xl w-full max-h-[90vh] flex flex-col animate-fade-in-down"
            onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
        >
            <div className="p-6 border-b border-border-color">
                <h2 className="text-2xl font-bold text-text-main">{resource.title}</h2>
                <p className="text-md text-primary font-semibold">{resource.category}</p>
            </div>
            <div className="p-6 overflow-y-auto">
                {resource.content}
            </div>
            <div className="p-4 border-t border-border-color text-right">
                <button 
                    onClick={onClose}
                    className="px-5 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-teal-600"
                >
                    Close
                </button>
            </div>
        </div>
    </div>
)

const Resources: React.FC = () => {
    const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-text-main">Resources</h1>
      <p className="text-text-light">Expand your knowledge on digital privacy and cybersecurity with our guides and articles.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource, index) => (
          <ResourceCard key={index} resource={resource} onReadMore={() => setSelectedResource(resource)} />
        ))}
      </div>
      {selectedResource && <ResourceModal resource={selectedResource} onClose={() => setSelectedResource(null)} />}
    </div>
  );
};

export default Resources;
