import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, X, Building2, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  hasMenu?: boolean;
  menuItems?: any[];
}

const Chatbot = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour ! Comment puis-je vous aider ?',
      sender: 'bot',
      timestamp: new Date(),
      hasMenu: true,
      menuItems: [
        {
          text: 'Voir nos biens',
          icon: <Building2 className="h-4 w-4" />,
          action: 'navigate',
          target: '/nos-biens'
        },
        {
          text: 'Nous contacter',
          icon: <Phone className="h-4 w-4" />,
          action: 'navigate',
          target: '/contact'
        }
      ]
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Base de connaissances simplifiée
  const knowledgeBase: any = {
    'biens': {
      keywords: ['bien', 'biens', 'appartement', 'maison', 'propriété'],
      response: 'Découvrez notre sélection de biens immobiliers de standing.',
      hasMenu: true,
      menuItems: [
        {
          text: 'Voir nos biens',
          icon: <Building2 className="h-4 w-4" />,
          action: 'navigate',
          target: '/nos-biens'
        }
      ]
    },
    'contact': {
      keywords: ['contact', 'contacter', 'téléphone', 'email', 'adresse'],
      response: 'Nous sommes là pour vous accompagner.',
      hasMenu: true,
      menuItems: [
        {
          text: 'Nous contacter',
          icon: <Phone className="h-4 w-4" />,
          action: 'navigate',
          target: '/contact'
        }
      ]
    },
    'prix': {
      keywords: ['prix', 'tarif', 'coût', 'combien'],
      response: 'Nos prix varient selon le type de bien. Contactez-nous pour un devis personnalisé.',
      hasMenu: true,
      menuItems: [
        {
          text: 'Nous contacter',
          icon: <Phone className="h-4 w-4" />,
          action: 'navigate',
          target: '/contact'
        }
      ]
    },
    'services': {
      keywords: ['service', 'services', 'offre'],
      response: 'Nous proposons des services immobiliers complets : vente, achat, location et gestion.',
      hasMenu: true,
      menuItems: [
        {
          text: 'Voir nos biens',
          icon: <Building2 className="h-4 w-4" />,
          action: 'navigate',
          target: '/nos-biens'
        }
      ]
    }
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const generateResponse = (userMessage: string): { text: string; hasMenu?: boolean; menuItems?: any[] } => {
    const message = userMessage.toLowerCase();

    // Vérifier la base de connaissances
    for (const [category, data] of Object.entries(knowledgeBase)) {
      const knowledgeData = data as any;
      if (knowledgeData.keywords.some((keyword: string) => message.includes(keyword))) {
        return {
          text: knowledgeData.response,
          hasMenu: knowledgeData.hasMenu,
          menuItems: knowledgeData.menuItems
        };
      }
    }

    // Réponses simples par défaut
    if (message.includes('bonjour') || message.includes('salut')) {
      return {
        text: 'Bonjour ! Comment puis-je vous aider ?',
        hasMenu: true,
        menuItems: messages[0].menuItems
      };
    }

    if (message.includes('merci')) {
      return {
        text: 'Je vous en prie !',
        hasMenu: true,
        menuItems: messages[0].menuItems
      };
    }

    // Réponse par défaut
    return {
      text: 'Je peux vous aider à découvrir nos biens ou nous contacter.',
      hasMenu: true,
      menuItems: messages[0].menuItems
    };
  };

  const handleMenuAction = (item: any) => {
    if (item.action === 'navigate' && item.target) {
      navigate(item.target);
      addBotMessage('Je vous redirige...');
    }
  };

  const addBotMessage = (text: string, hasMenu = false, menuItems?: any[]) => {
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      hasMenu,
      menuItems
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const botResponse = generateResponse(userMessage.text);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse.text,
        sender: 'bot',
        timestamp: new Date(),
        hasMenu: botResponse.hasMenu,
        menuItems: botResponse.menuItems
      };

      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Bouton du chatbot */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 h-12 w-12 rounded-full shadow-lg transition-all duration-300 z-50",
          "bg-secondary hover:bg-secondary/90 text-black",
          "hover:scale-110 active:scale-95"
        )}
        size="icon"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </Button>

      {/* Fenêtre du chatbot */}
      <div
        className={cn(
          "fixed bottom-20 right-6 w-80 h-96 transition-all duration-300 z-40",
          "transform origin-bottom-right",
          isOpen
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-0 opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <Card className="h-full flex flex-col shadow-xl border-border bg-card">
          {/* Header simplifié */}
          <div className="flex items-center p-3 bg-card border-b border-border">
            <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center mr-2">
              <MessageCircle className="h-3 w-3 text-black" />
            </div>
            <span className="font-medium text-sm">Assistant</span>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-3" ref={scrollAreaRef}>
            <div className="space-y-3">
              {messages.map((message) => (
                <div key={message.id}>
                  <div
                    className={cn(
                      "flex animate-in slide-in-from-bottom-2 duration-300",
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[75%] rounded-lg px-3 py-2 text-sm",
                        message.sender === 'user'
                          ? "bg-secondary text-black"
                          : "bg-muted text-foreground"
                      )}
                    >
                      <p className="whitespace-pre-wrap">{message.text}</p>
                    </div>
                  </div>

                  {/* Menu simplifié */}
                  {message.sender === 'bot' && message.hasMenu && message.menuItems && (
                    <div className="flex flex-wrap gap-2 mt-2 ml-0">
                      {message.menuItems.map((item, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          onClick={() => handleMenuAction(item)}
                          className="text-xs bg-secondary/10 hover:bg-secondary/20 border-secondary/30 text-secondary"
                        >
                          {item.text}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Indicateur de chargement */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted text-foreground rounded-lg px-3 py-2 text-sm">
                    <span>...</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input simplifié */}
          <div className="p-3 border-t border-border">
            <div className="flex space-x-2">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Votre message..."
                disabled={isLoading}
                className="flex-1 text-sm focus:ring-1 focus:ring-secondary"
              />
              <Button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                size="sm"
                className="bg-secondary hover:bg-secondary/90 text-black"
              >
                <Send className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

export default Chatbot;