import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getAIAssistantResponse } from '../services/geminiService';
import BotIcon from './icons/BotIcon';
import SendIcon from './icons/SendIcon';
import UserIcon from './icons/UserIcon';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      parts: [{ text: "Hello! I'm the AI assistant for WhoLeaked.me?. How can I help you with your digital privacy today? You can ask me about data breaches, how to secure your accounts, or for general cybersecurity tips." }],
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages;
      const responseText = await getAIAssistantResponse(history, input);
      const modelMessage: ChatMessage = { role: 'model', parts: [{ text: responseText }] };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { role: 'model', parts: [{ text: "Sorry, I'm having trouble connecting right now. Please try again later." }] };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-dark-800 rounded-xl border border-dark-700">
      <div className="p-4 border-b border-border-color">
        <h1 className="text-xl font-bold text-text-main flex items-center">
            <BotIcon className="w-6 h-6 mr-2 text-primary"/>
            AI Privacy Assistant
        </h1>
      </div>
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center flex-shrink-0">
                <BotIcon className="w-5 h-5 text-primary" />
              </div>
            )}
            <div className={`p-3 rounded-lg max-w-lg ${msg.role === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-dark-700 text-text-main rounded-bl-none'}`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.parts[0].text}</p>
            </div>
             {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-dark-600 flex items-center justify-center flex-shrink-0">
                <UserIcon className="w-5 h-5 text-text-light" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
            <div className="flex items-start gap-3">
                 <div className="w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center flex-shrink-0">
                    <BotIcon className="w-5 h-5 text-primary" />
                </div>
                <div className="p-3 rounded-lg bg-dark-700 text-text-main rounded-bl-none">
                    <div className="flex items-center space-x-1">
                        <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-75"></span>
                        <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-150"></span>
                        <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-300"></span>
                    </div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-border-color bg-dark-800 rounded-b-xl">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question about privacy..."
            className="w-full p-3 pr-12 bg-dark-700 border border-dark-600 rounded-lg text-text-main focus:ring-primary focus:border-primary"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute inset-y-0 right-0 flex items-center justify-center w-10 h-full text-text-light hover:text-primary disabled:text-gray-500"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;