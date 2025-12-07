import { useState } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { rfpApi } from '../services/api';

const RfpChat = ({ onRfpCreated }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I can help you create an RFP. Please describe what you need to procure in natural language. For example: 'I need to procure laptops and monitors for our new office. Budget is $50,000 total. Need delivery within 30 days.'"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Send to AI for parsing and RFP creation
      const response = await rfpApi.createRfp(input);
      const rfpId = response.data.data;

      const aiMessage = {
        id: messages.length + 2,
        type: 'ai',
        content: `✅ I've created an RFP based on your requirements! The RFP has been structured and saved with ID: ${rfpId}. You can now proceed to select vendors and send this RFP.`
      };

      setMessages(prev => [...prev, aiMessage]);
      
      if (onRfpCreated) {
        onRfpCreated(rfpId);
      }
    } catch (error) {
      const errorMessage = {
        id: messages.length + 2,
        type: 'ai',
        content: "❌ Sorry, there was an error creating your RFP. Please try again."
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] sm:h-[650px] lg:h-[700px] bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Chat Header */}
      <div className="bg-blue-600 text-white p-3 sm:p-4">
        <div className="flex items-center space-x-2">
          <Bot className="w-5 h-5 sm:w-6 sm:h-6" />
          <h2 className="text-base sm:text-lg font-semibold">RFP Creation Assistant</h2>
        </div>
        <p className="text-xs sm:text-sm text-blue-100 mt-1">
          Describe your procurement needs in plain English
        </p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-3 sm:p-4 ${
                message.type === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-gray-100 text-gray-800 rounded-bl-none'
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                {message.type === 'ai' ? (
                  <Bot className="w-3 h-3 sm:w-4 sm:h-4" />
                ) : (
                  <User className="w-3 h-3 sm:w-4 sm:h-4" />
                )}
                <span className="text-xs sm:text-sm font-medium">
                  {message.type === 'ai' ? 'AI Assistant' : 'You'}
                </span>
              </div>
              <p className="text-sm sm:text-base whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl rounded-bl-none p-3 sm:p-4">
              <div className="flex items-center space-x-2">
                <Bot className="w-3 h-3 sm:w-4 sm:h-4" />
                <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                <span className="text-xs sm:text-sm">Processing your request...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t p-3 sm:p-4">
        <div className="flex space-x-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Describe what you need to procure..."
            className="flex-1 input-field min-h-[60px] max-h-[120px] resize-none text-sm sm:text-base"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="btn-primary self-end px-3 sm:px-4 py-2 sm:py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 hidden sm:block">
          Example: "I need 20 laptops with 16GB RAM and 15 monitors, 27-inch. Budget: $50,000. Delivery within 30 days."
        </p>
        <p className="text-xs text-gray-500 mt-2 sm:hidden">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  );
};

export default RfpChat;