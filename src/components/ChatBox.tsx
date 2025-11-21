import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Heart, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface QAPair {
  question: string;
  answer: string;
  keywords: string[];
}

const ChatBox: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Chào anh yêu! Anh có thể hỏi em về câu chuyện tình yêu của chúng ta. Em sẽ trả lời tất cả những gì anh muốn biết! ❤️",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const qaDatabase: QAPair[] = [
    { question: "Em có yêu anh không?", answer: "Em có yêu anh lắm! 💕", keywords: ["yêu", "có yêu"] },
    { question: "Em yêu ai nhất?", answer: "Yêu chó. Chó TonDat 🐶", keywords: ["yêu ai", "ai nhất"] },
    { question: "Em đang làm gì thế?", answer: "Đang đi chơi với thằng khác nè, đi chung không? 😏", keywords: ["làm gì", "đang làm"] },
    { question: "Em thích ăn gì nhất?", answer: "Ăn anh hehee 😋💕", keywords: ["thích ăn", "ăn gì"] },
    { question: "Hôm nay em mệt không?", answer: "Có chứ, hnao em chả mệt. Anh cũng làm em mệt huuhu 😴💔", keywords: ["mệt", "hôm nay"] },
    { question: "Em ăn cơm chưa?", answer: "Em chưa, em giảm cân cho xứng đôi vừa lứa với anh 🍚💪", keywords: ["ăn cơm", "chưa ăn"] },
    { question: "Em có nhớ anh không?", answer: "Em khồng hahahah 😂", keywords: ["nhớ", "có nhớ"] },
    { question: "Em có người yêu chưa?", answer: "Em chưa, em còn đang sợ ế đây này 😢💔", keywords: ["người yêu", "có người yêu"] },
    { question: "Đẻ với anh không?", answer: "Biến 🏃‍♀️💨", keywords: ["đẻ", "sinh con"] }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const findBestAnswer = (userInput: string): string => {
    const lowercaseInput = userInput.toLowerCase();
    
    // Tìm câu trả lời phù hợp nhất dựa trên keywords
    let bestMatch = { score: 0, answer: "" };
    
    qaDatabase.forEach(qa => {
      let score = 0;
      qa.keywords.forEach(keyword => {
        if (lowercaseInput.includes(keyword.toLowerCase())) {
          score += 1;
        }
      });
      
      if (score > bestMatch.score) {
        bestMatch = { score, answer: qa.answer };
      }
    });

    // Nếu không tìm thấy câu trả lời phù hợp
    if (bestMatch.score === 0) {
      const defaultResponses = [
        "Em chưa hiểu ý anh lắm. Anh có thể hỏi về chuyện tình yêu của chúng ta không? 💕",
        "Anh thử hỏi về kỷ niệm của đôi ta đi! Em có thể kể rất nhiều 🥰",
        "Em có thể trả lời về cuộc sống và tình yêu của chúng ta. Anh hỏi gì khác đi nhé! ❤️",
        "Hmm, em không chắc hiểu ý anh. Thử hỏi về những ngày đầu yêu nhau nhé! 💖"
      ];
      return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    return bestMatch.answer;
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: findBestAnswer(inputText),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setInputText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      >
        <MessageCircle className="w-8 h-8 group-hover:animate-bounce" />
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold animate-pulse">
          <Heart className="w-3 h-3" fill="currentColor" />
        </div>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-pink-100 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Mai Bot 💕</h3>
            <p className="text-xs opacity-90">Em trả lời mọi câu hỏi của anh!</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="w-8 h-8 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-pink-50/30">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
              message.isUser
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                : 'bg-white shadow-md border border-pink-100'
            }`}>
              <div className="flex items-start space-x-2">
                {!message.isUser && (
                  <Heart className="w-4 h-4 text-pink-500 mt-1 flex-shrink-0" fill="currentColor" />
                )}
                <p className="text-sm leading-relaxed">{message.text}</p>
                {message.isUser && (
                  <User className="w-4 h-4 text-white/80 mt-1 flex-shrink-0" />
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-pink-100 bg-white">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Hỏi anh về chúng ta đi..."
            className="flex-1 px-4 py-2 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;