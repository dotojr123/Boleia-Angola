import React, { useState, useEffect, useRef } from 'react';
import { Search, PlusCircle, User, MapPin, Calendar, ArrowRight, ChevronLeft, CarFront, Star, Menu, X, CheckCircle, Shield, Facebook, Twitter, Instagram, Mail, Lock, Phone, MessageCircle, Send, Loader2 } from 'lucide-react';
import { MOCK_RIDES, CITIES } from './constants';
import { Ride, ViewState, ChatSession, Message, User as UserType } from './types';
import { Button } from './components/Button';
import { RideCard } from './components/RideCard';
import { ProposalView } from './components/ProposalView';

// --- Mock Data for Chat ---
const MOCK_CHATS: ChatSession[] = [
  {
    id: 'c1',
    partner: MOCK_RIDES[0].driver,
    lastMessage: 'Combinado, estarei lá às 08:00.',
    unreadCount: 1,
    messages: [
      { id: 'm1', senderId: 'me', text: 'Olá Paulo, ainda tem lugar?', timestamp: new Date(Date.now() - 3600000), isMe: true },
      { id: 'm2', senderId: 'd1', text: 'Olá! Sim, tenho 3 lugares disponíveis.', timestamp: new Date(Date.now() - 3500000), isMe: false },
      { id: 'm3', senderId: 'me', text: 'Ótimo, vou reservar um agora.', timestamp: new Date(Date.now() - 3400000), isMe: true },
      { id: 'm4', senderId: 'd1', text: 'Combinado, estarei lá às 08:00.', timestamp: new Date(Date.now() - 10000), isMe: false },
    ]
  }
];

// --- Helper Functions ---
const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};

// --- Shared Components ---

const Navbar = ({ active, onChange, isLoggedIn, user }: { active: ViewState, onChange: (v: ViewState) => void, isLoggedIn: boolean, user: UserType | null }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavItem = ({ view, label, icon: Icon, primary = false }: any) => (
    <button
      onClick={() => {
        onChange(view);
        setMobileMenuOpen(false);
      }}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors font-medium ${
        primary 
          ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm' 
          : active === view 
            ? 'text-blue-600 bg-blue-50' 
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      {Icon && <Icon size={18} />}
      <span>{label}</span>
    </button>
  );

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Area */}
          <div className="flex items-center cursor-pointer" onClick={() => onChange('HOME')}>
            <div className="bg-blue-600 p-2 rounded-xl mr-3">
              <CarFront className="text-white" size={24} />
            </div>
            <div>
              <span className="text-xl font-bold text-slate-900 tracking-tight block leading-none">Boleia</span>
              <span className="text-xs text-blue-600 font-bold uppercase tracking-wider">Angola</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-2">
            <NavItem view="HOME" label="Início" />
            <NavItem view="SEARCH" label="Buscar" icon={Search} />
            <NavItem view="PROPOSAL" label="Sobre o Projeto" />
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            <NavItem view="PUBLISH" label="Publicar" icon={PlusCircle} primary />
            
            {isLoggedIn ? (
               <>
                <button 
                  onClick={() => onChange('CHAT')}
                  className={`ml-3 p-2 rounded-full relative hover:bg-slate-100 ${active === 'CHAT' ? 'text-blue-600' : 'text-slate-600'}`}
                >
                   <MessageCircle size={24} />
                   <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <button 
                  onClick={() => onChange('PROFILE')}
                  className="ml-2 flex items-center space-x-2 text-slate-600 hover:text-blue-600 group"
                >
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center border border-slate-200 font-bold">
                      {user?.name.charAt(0)}
                  </div>
                </button>
               </>
            ) : (
                <button 
                  onClick={() => onChange('AUTH')}
                  className="ml-4 text-slate-700 font-bold hover:text-blue-600"
                >
                  Entrar
                </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-2 px-4 shadow-lg absolute w-full left-0">
          <div className="flex flex-col space-y-2">
            <NavItem view="HOME" label="Início" />
            <NavItem view="SEARCH" label="Buscar Carona" icon={Search} />
            <NavItem view="PUBLISH" label="Publicar Carona" icon={PlusCircle} />
            <NavItem view="PROPOSAL" label="Sobre o Projeto" />
            {isLoggedIn ? (
               <>
                 <NavItem view="CHAT" label="Mensagens" icon={MessageCircle} />
                 <NavItem view="PROFILE" label="Meu Perfil" icon={User} />
               </>
            ) : (
               <NavItem view="AUTH" label="Entrar / Cadastrar" icon={User} />
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center text-white mb-4">
          <CarFront className="mr-2" />
          <span className="font-bold text-lg">Boleia Angola</span>
        </div>
        <p className="text-sm leading-relaxed">
          Conectando cidades, unindo pessoas. A plataforma de caronas interurbanas mais confiável de Angola.
        </p>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4">Empresa</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="hover:text-blue-400">Sobre nós</a></li>
          <li><a href="#" className="hover:text-blue-400">Carreiras</a></li>
          <li><a href="#" className="hover:text-blue-400">Imprensa</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4">Suporte</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="hover:text-blue-400">Central de Ajuda</a></li>
          <li><a href="#" className="hover:text-blue-400">Segurança</a></li>
          <li><a href="#" className="hover:text-blue-400">Termos de Uso</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-4">Social</h4>
        <div className="flex space-x-4">
          <Facebook className="hover:text-white cursor-pointer" />
          <Twitter className="hover:text-white cursor-pointer" />
          <Instagram className="hover:text-white cursor-pointer" />
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs">
      © 2024 Boleia Angola. Todos os direitos reservados. MVP para demonstração.
    </div>
  </footer>
);

const InputGroup = ({ icon: Icon, label, value, placeholder, type = "text", min, className = "", onChange }: any) => (
  <div className={`relative ${className}`}>
    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide hidden md:block">{label}</label>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon className="text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
      </div>
      <input
        type={type}
        defaultValue={value}
        onChange={onChange}
        min={min}
        className="block w-full pl-10 pr-3 py-3 md:py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium"
        placeholder={placeholder}
      />
    </div>
  </div>
);

const CityAutocomplete = ({ label, placeholder, value, onChange }: { label: string, placeholder: string, value?: string, onChange?: (val: string) => void }) => {
  const [inputValue, setInputValue] = useState(value || '');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Close suggestions if clicked outside
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    if (onChange) onChange(val);

    if (val.length > 0) {
      const filtered = CITIES.filter(city => 
        city.toLowerCase().includes(val.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSelect = (city: string) => {
    setInputValue(city);
    if (onChange) onChange(city);
    setShowSuggestions(false);
  };

  return (
    <div className="relative" ref={wrapperRef}>
       <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide hidden md:block">{label}</label>
       <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MapPin className="text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          </div>
          <input
            type="text"
            value={inputValue}
            onChange={handleChange}
            onFocus={() => inputValue.length > 0 && setShowSuggestions(true)}
            className="block w-full pl-10 pr-3 py-3 md:py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium"
            placeholder={placeholder}
          />
       </div>
       
       {showSuggestions && suggestions.length > 0 && (
         <ul className="absolute z-50 w-full bg-white mt-1 rounded-xl shadow-lg max-h-60 overflow-y-auto border border-slate-100">
            {suggestions.map((city, index) => (
              <li 
                key={index}
                onClick={() => handleSelect(city)}
                className="px-4 py-3 hover:bg-blue-50 cursor-pointer text-slate-700 font-medium flex items-center"
              >
                <MapPin size={14} className="mr-2 text-slate-400" />
                {city}
              </li>
            ))}
         </ul>
       )}
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);

  const handleRideSelect = (ride: Ride) => {
    setSelectedRide(ride);
    setCurrentView('RIDE_DETAILS');
    window.scrollTo(0, 0);
  };

  const handleSearch = () => {
    setCurrentView('SEARCH');
    window.scrollTo(0, 0);
  };

  const handleLogin = (userData: UserType) => {
      setUser(userData);
      setIsLoggedIn(true);
      setCurrentView('HOME');
  };

  // --- Views ---

  const AuthView = () => {
    const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            handleLogin({
                id: 'u1',
                name: formData.name || 'João da Silva',
                rating: 0,
                reviewsCount: 0,
                avatarUrl: 'https://ui-avatars.com/api/?name=Joao+Silva&background=0D8ABC&color=fff',
                isVerified: false,
                type: 'PASSENGER'
            });
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 flex justify-center items-center">
            <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
                <div className="text-center mb-8">
                    <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white">
                        <CarFront size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        {mode === 'LOGIN' ? 'Bem-vindo de volta' : 'Crie sua conta'}
                    </h2>
                    <p className="text-slate-500 mt-2">
                        {mode === 'LOGIN' ? 'Entre para gerenciar suas caronas.' : 'Junte-se à comunidade de caronas de Angola.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {mode === 'REGISTER' && (
                        <InputGroup 
                            icon={User} 
                            placeholder="Nome completo" 
                            label="Nome"
                            onChange={(e: any) => setFormData({...formData, name: e.target.value})}
                        />
                    )}
                    <InputGroup 
                        icon={Mail} 
                        placeholder="Seu melhor email" 
                        type="email" 
                        label="Email" 
                        onChange={(e: any) => setFormData({...formData, email: e.target.value})}
                    />
                    {mode === 'REGISTER' && (
                         <InputGroup 
                            icon={Phone} 
                            placeholder="Número de telefone" 
                            type="tel" 
                            label="Telefone"
                            onChange={(e: any) => setFormData({...formData, phone: e.target.value})}
                         />
                    )}
                    <InputGroup icon={Lock} placeholder="Sua senha" type="password" label="Senha" />

                    <Button fullWidth disabled={loading} className="mt-4 h-12 text-lg">
                        {loading ? (
                            <span className="flex items-center"><Loader2 className="animate-spin mr-2" /> Processando...</span>
                        ) : (
                            mode === 'LOGIN' ? 'Entrar' : 'Criar Conta Grátis'
                        )}
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-sm text-slate-600">
                        {mode === 'LOGIN' ? 'Não tem uma conta?' : 'Já tem uma conta?'}
                        <button 
                            onClick={() => setMode(mode === 'LOGIN' ? 'REGISTER' : 'LOGIN')}
                            className="text-blue-600 font-bold ml-1 hover:underline focus:outline-none"
                        >
                            {mode === 'LOGIN' ? 'Cadastre-se' : 'Entrar'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
  };

  const ChatView = () => {
    const [activeChat, setActiveChat] = useState<ChatSession | null>(MOCK_CHATS[0]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [activeChat?.messages]);

    const handleSend = () => {
        if (!newMessage.trim() || !activeChat) return;
        
        const msg: Message = {
            id: Date.now().toString(),
            senderId: 'me',
            text: newMessage,
            timestamp: new Date(),
            isMe: true
        };

        const updatedChat = {
            ...activeChat,
            messages: [...activeChat.messages, msg],
            lastMessage: newMessage
        };

        setActiveChat(updatedChat);
        setNewMessage('');

        // Simulate reply
        setTimeout(() => {
            const reply: Message = {
                id: (Date.now() + 1).toString(),
                senderId: 'partner',
                text: "Entendido! Obrigado pela mensagem.",
                timestamp: new Date(),
                isMe: false
            };
             setActiveChat(prev => prev ? ({
                ...prev,
                messages: [...prev.messages, reply],
                lastMessage: reply.text
            }) : null);
        }, 2000);
    };

    return (
        <div className="bg-slate-50 min-h-[calc(100vh-80px)] flex">
            <div className="max-w-7xl mx-auto w-full grid md:grid-cols-3 gap-0 md:gap-8 p-0 md:p-6">
                
                {/* Chat List */}
                <div className={`${activeChat ? 'hidden md:block' : 'block'} md:col-span-1 bg-white md:rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-[calc(100vh-80px)] md:h-[600px] flex flex-col`}>
                    <div className="p-4 border-b border-slate-100 bg-slate-50">
                        <h2 className="font-bold text-lg text-slate-800">Mensagens</h2>
                    </div>
                    <div className="overflow-y-auto flex-1">
                        {MOCK_CHATS.map(chat => (
                            <div 
                                key={chat.id} 
                                onClick={() => setActiveChat(chat)}
                                className={`p-4 border-b border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors ${activeChat?.id === chat.id ? 'bg-blue-50/50' : ''}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="relative">
                                        <img src={chat.partner.avatarUrl} alt={chat.partner.name} className="w-12 h-12 rounded-full object-cover" />
                                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-slate-900 truncate">{chat.partner.name}</h3>
                                            <span className="text-xs text-slate-400">08:00</span>
                                        </div>
                                        <p className="text-sm text-slate-500 truncate">{chat.lastMessage}</p>
                                    </div>
                                    {chat.unreadCount > 0 && (
                                        <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-xs text-white font-bold">
                                            {chat.unreadCount}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className={`${!activeChat ? 'hidden md:flex' : 'flex'} md:col-span-2 bg-white md:rounded-2xl shadow-sm border border-slate-200 h-[calc(100vh-80px)] md:h-[600px] flex-col`}>
                    {activeChat ? (
                        <>
                            {/* Header */}
                            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 md:rounded-t-2xl">
                                <div className="flex items-center space-x-3">
                                    <button className="md:hidden" onClick={() => setActiveChat(null)}>
                                        <ChevronLeft className="text-slate-600" />
                                    </button>
                                    <img src={activeChat.partner.avatarUrl} alt="" className="w-10 h-10 rounded-full" />
                                    <div>
                                        <h3 className="font-bold text-slate-900">{activeChat.partner.name}</h3>
                                        <span className="text-xs text-slate-500 flex items-center">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span> Online agora
                                        </span>
                                    </div>
                                </div>
                                <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100">
                                    <Phone size={20} />
                                </button>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                                {activeChat.messages.map(msg => (
                                    <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[75%] rounded-2xl p-4 ${msg.isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'}`}>
                                            <p className="text-sm leading-relaxed">{msg.text}</p>
                                            <span className={`text-[10px] mt-1 block opacity-70 ${msg.isMe ? 'text-blue-100' : 'text-slate-400'}`}>
                                                {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input */}
                            <div className="p-4 bg-white border-t border-slate-100 md:rounded-b-2xl">
                                <div className="flex items-center space-x-2">
                                    <input 
                                        type="text" 
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                        placeholder="Digite uma mensagem..." 
                                        className="flex-1 bg-slate-100 border-0 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                    <button 
                                        onClick={handleSend}
                                        disabled={!newMessage.trim()}
                                        className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <Send size={20} />
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                            <MessageCircle size={64} className="mb-4 opacity-20" />
                            <p>Selecione uma conversa para começar</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
  };

  const HomeView = () => (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 pt-16 pb-32 md:pb-48 px-4 sm:px-6 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/3 -translate-y-1/3">
            <CarFront size={600} className="text-white" />
        </div>
        <div className="absolute bottom-0 left-0 opacity-5 transform -translate-x-10 translate-y-10">
            <div className="w-96 h-96 rounded-full bg-white blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left grid md:grid-cols-2 gap-12 items-center">
            <div>
                <span className="inline-block py-1 px-3 rounded-full bg-blue-500/30 text-blue-50 text-xs font-bold mb-4 border border-blue-400/30">
                    MVP Fase 1 • Angola
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                Viaje melhor,<br/> pague menos.
                </h1>
                <p className="text-blue-100 mb-8 font-medium text-lg md:text-xl max-w-lg mx-auto md:mx-0">
                A plataforma segura que conecta motoristas com assentos vazios a passageiros indo para o mesmo destino.
                </p>
                <div className="hidden md:flex space-x-4">
                    <button onClick={() => setCurrentView('PROPOSAL')} className="bg-white text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-xl font-bold transition-colors">
                        Ver Proposta Comercial
                    </button>
                    <button className="bg-transparent border-2 border-blue-400 text-white hover:bg-blue-600 px-6 py-3 rounded-xl font-bold transition-colors">
                        Saiba mais
                    </button>
                </div>
            </div>
            {/* Image placeholder for desktop visual balance */}
            <div className="hidden md:block relative">
                 {/* Can put a hero illustration here if needed */}
            </div>
        </div>
      </div>

      {/* Main Search Bar (Floating) */}
      <div className="max-w-5xl mx-auto px-4 -mt-24 relative z-20 mb-16">
        <div className="bg-white rounded-3xl p-4 md:p-6 shadow-xl shadow-blue-900/10 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4">
                 <CityAutocomplete label="De onde?" placeholder="Ex: Luanda" />
            </div>
            <div className="md:col-span-4">
                 <CityAutocomplete label="Para onde?" placeholder="Ex: Benguela" />
            </div>
            <div className="md:col-span-2">
                 <InputGroup icon={Calendar} label="Data" placeholder="Hoje" type="date" min={getTodayDate()} />
            </div>
            <div className="md:col-span-2">
                <Button fullWidth onClick={handleSearch} className="h-[50px] md:h-[54px] text-lg font-bold shadow-lg shadow-blue-500/30">
                Buscar
                </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Value Props & Routes */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Por que usar a Boleia Angola?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Segurança, economia e conforto para suas viagens interprovinciais.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
                { icon: User, title: "Comunidade Verificada", desc: "Todos os membros têm perfis verificados e avaliações reais." },
                { icon: Shield, title: "Viagem Segura", desc: "Monitore sua rota e compartilhe sua localização com familiares." },
                { icon: Star, title: "Economia Real", desc: "Poupe até 70% comparado a transportes tradicionais ou táxis." }
            ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all text-center">
                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <item.icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
            ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-slate-200 pb-4">
           <div>
             <h2 className="text-2xl font-bold text-slate-900">Rotas Populares esta semana</h2>
             <p className="text-slate-500">As melhores ofertas para os destinos mais procurados.</p>
           </div>
           <button onClick={handleSearch} className="text-blue-600 font-bold hover:underline mt-4 md:mt-0 flex items-center">
             Ver todas as rotas <ArrowRight size={16} className="ml-2" />
           </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
            {[
                { from: 'Luanda', to: 'Benguela', price: '8.000' },
                { from: 'Huambo', to: 'Luanda', price: '12.000' },
                { from: 'Lobito', to: 'Lubango', price: '9.500' },
                { from: 'Luanda', to: 'Malanje', price: '6.000' },
                { from: 'Sumbe', to: 'Luanda', price: '4.500' },
                { from: 'Namibe', to: 'Lubango', price: '3.000' },
            ].map((route, idx) => (
                <div key={idx} onClick={handleSearch} className="bg-white p-6 rounded-xl border border-slate-100 flex justify-between items-center shadow-sm cursor-pointer hover:border-blue-300 hover:shadow-md transition-all group">
                    <div className="flex items-center space-x-4">
                        <div className="bg-slate-50 p-3 rounded-lg text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <div className="font-bold text-slate-800 text-lg group-hover:text-blue-700 transition-colors">
                                {route.from} <span className="text-slate-300 mx-1">→</span> {route.to}
                            </div>
                            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">Hoje • 3 saídas</div>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="block text-sm text-slate-400">a partir de</span>
                        <span className="text-xl font-bold text-green-600">{route.price} Kz</span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );

  const SearchResultsView = () => (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Search Filter Header */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-40 shadow-sm">
         <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                    <button onClick={() => setCurrentView('HOME')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 mr-2">
                        <ChevronLeft />
                    </button>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 flex items-center">
                            Luanda <ArrowRight size={16} className="mx-2 text-slate-400" /> Benguela
                        </h2>
                        <p className="text-sm text-slate-500">Hoje, 15 de Novembro • 1 Passageiro</p>
                    </div>
                </div>
                <div className="flex space-x-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                    <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-slate-200 whitespace-nowrap">Preço: Menor primeiro</button>
                    <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-slate-200 whitespace-nowrap">Horário: Mais cedo</button>
                    <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-slate-200 whitespace-nowrap">Apenas condutores verificados</button>
                </div>
            </div>
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-700">{MOCK_RIDES.length} caronas disponíveis</h3>
            <span className="text-xs text-slate-400">Preços por passageiro</span>
        </div>
        
        <div className="space-y-4">
            {MOCK_RIDES.map(ride => (
            <RideCard key={ride.id} ride={ride} onClick={handleRideSelect} />
            ))}
        </div>

        <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100 text-center">
            <h4 className="font-bold text-blue-900 mb-2">Não encontrou o que procurava?</h4>
            <p className="text-blue-700 text-sm mb-4">Crie um alerta e seja notificado quando uma nova carona aparecer.</p>
            <button className="text-blue-600 font-bold hover:underline">Criar alerta de viagem</button>
        </div>
      </div>
    </div>
  );

  const RideDetailsView = () => {
    const [bookingState, setBookingState] = useState<'IDLE' | 'LOADING' | 'SUCCESS'>('IDLE');
    
    if (!selectedRide) return null;

    const handleBooking = () => {
        if (!isLoggedIn) {
            setCurrentView('AUTH');
            return;
        }

        setBookingState('LOADING');
        // Simulate API delay
        setTimeout(() => {
            setBookingState('SUCCESS');
        }, 1500);
    };

    return (
      <div className="bg-slate-50 min-h-screen py-8 md:py-12">
         {/* Success Modal */}
         {bookingState === 'SUCCESS' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl transform transition-all scale-100">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="text-green-600 w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Reserva Solicitada!</h2>
                    <p className="text-slate-500 mb-8 leading-relaxed">
                        O motorista <strong>{selectedRide.driver.name}</strong> foi notificado. Combine os detalhes do pagamento pelo chat.
                    </p>
                    <Button 
                        fullWidth 
                        onClick={() => {
                            setBookingState('IDLE');
                            setCurrentView('CHAT');
                        }}
                    >
                        Ir para Mensagens
                    </Button>
                    <button 
                        onClick={() => setBookingState('IDLE')}
                        className="mt-4 text-slate-400 text-sm font-medium hover:text-slate-600"
                    >
                        Fechar
                    </button>
                </div>
            </div>
         )}

         <div className="max-w-4xl mx-auto px-4">
            <button 
                onClick={() => setCurrentView('SEARCH')} 
                className="mb-6 flex items-center text-slate-500 hover:text-slate-900 font-medium"
            >
                <ChevronLeft size={20} className="mr-1" /> Voltar para busca
            </button>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h1 className="text-2xl font-bold text-slate-900 mb-1">
                                {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </h1>
                        </div>
                        
                        <div className="p-6 relative">
                            <div className="absolute left-6 top-8 bottom-8 w-1 bg-slate-100 rounded-full"></div>
                            
                            <div className="relative pl-8 mb-8">
                                <div className="absolute left-[-5px] top-1 h-4 w-4 rounded-full border-4 border-white bg-slate-900 shadow-sm"></div>
                                <span className="text-2xl font-bold text-slate-900 block">{selectedRide.time}</span>
                                <span className="text-lg text-slate-600 font-medium">{selectedRide.origin}</span>
                                <p className="text-sm text-slate-400 mt-1">Ponto de encontro: Posto Pumangol</p>
                            </div>

                            <div className="relative pl-8">
                                <div className="absolute left-[-5px] top-1 h-4 w-4 rounded-full border-4 border-white bg-green-500 shadow-sm"></div>
                                <span className="text-xl font-bold text-slate-400 block mb-1">Chegada prevista</span>
                                <span className="text-lg text-slate-900 font-medium">{selectedRide.destination}</span>
                                <div className="inline-flex items-center mt-2 px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600">
                                    {selectedRide.duration} de duração
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
                             <div className="flex items-center gap-4">
                                <span className="flex items-center"><User size={14} className="mr-1"/> Máx. 2 atrás</span>
                                <span className="flex items-center"><CheckCircle size={14} className="mr-1"/> Seguro incluso</span>
                             </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                        <h3 className="font-bold text-slate-900 mb-6 text-lg">Sobre o Condutor</h3>
                        <div className="flex items-start space-x-4">
                            <img 
                                src={selectedRide.driver.avatarUrl} 
                                className="w-16 h-16 rounded-full border-2 border-slate-100 object-cover" 
                                alt="Driver" 
                            />
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-xl text-slate-900">{selectedRide.driver.name}</h4>
                                        <div className="flex items-center text-sm text-slate-500 mt-1">
                                            <Star size={16} className="text-amber-400 fill-current mr-1" />
                                            <span className="font-bold text-slate-700 mr-1">{selectedRide.driver.rating}</span>
                                            <span>/ 5 • {selectedRide.driver.reviewsCount} avaliações</span>
                                        </div>
                                    </div>
                                    {selectedRide.driver.isVerified && (
                                        <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded-md flex items-center">
                                            <Shield size={12} className="mr-1" /> Verificado
                                        </span>
                                    )}
                                </div>
                                <p className="text-slate-600 mt-4 text-sm leading-relaxed">
                                    "Viajo frequentemente para Benguela a trabalho. Gosto de boa música e conversa tranquila. Não permito fumar no carro."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar / Booking Action */}
                <div className="md:col-span-1">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100 sticky top-24">
                        <div className="flex justify-between items-end mb-6 border-b border-slate-100 pb-6">
                            <div>
                                <span className="text-sm text-slate-500">Preço total por lugar</span>
                                <div className="text-3xl font-bold text-slate-900 mt-1">
                                    {selectedRide.price.toLocaleString()} {selectedRide.currency}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Contribuição condutor</span>
                                <span className="font-medium">{selectedRide.price.toLocaleString()} Kz</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Taxa de serviço</span>
                                <span className="font-medium text-green-600">Grátis (MVP)</span>
                            </div>
                        </div>

                        <Button 
                            fullWidth 
                            className="h-14 text-lg font-bold mb-3 shadow-lg shadow-blue-500/20"
                            onClick={handleBooking}
                            disabled={bookingState === 'LOADING'}
                        >
                            {bookingState === 'LOADING' ? (
                                <span className="flex items-center justify-center"><Loader2 className="animate-spin mr-2"/> Processando...</span>
                            ) : (
                                isLoggedIn ? 'Solicitar Reserva' : 'Entrar para Reservar'
                            )}
                        </Button>
                        
                        <p className="text-xs text-slate-400 text-center leading-relaxed">
                            Ao clicar, você será redirecionado para o chat com o motorista para combinar o pagamento em dinheiro ou transferência.
                        </p>
                    </div>
                </div>
            </div>
         </div>
      </div>
    );
  };

  const PublishView = () => (
    <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Publicar uma carona</h1>
                <p className="text-slate-500">Economize combustível dividindo os custos da sua viagem.</p>
            </div>
            
            <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                    <CityAutocomplete label="De onde você sai?" placeholder="Cidade de origem" />
                    <CityAutocomplete label="Para onde você vai?" placeholder="Cidade de destino" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                        <InputGroup icon={Calendar} label="Data da viagem" type="date" min={getTodayDate()} />
                    </div>
                    <InputGroup icon={User} label="Lugares vazios" type="number" placeholder="3" />
                </div>

                <div className="pt-6">
                    <Button fullWidth variant="primary" className="h-14 text-lg" onClick={() => !isLoggedIn && setCurrentView('AUTH')}>
                        {isLoggedIn ? 'Continuar publicação' : 'Entrar para publicar'}
                    </Button>
                </div>
                
                <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl flex items-start space-x-4">
                    <Shield className="text-amber-600 shrink-0 mt-1" />
                    <div>
                        <h4 className="font-bold text-amber-900 text-sm mb-1">Segurança em primeiro lugar</h4>
                        <p className="text-xs text-amber-800 leading-relaxed">
                            Para a segurança da comunidade, revisamos todas as publicações. Certifique-se de ter sua carta de condução válida e o veículo em bom estado.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );

  const ProfileView = () => (
    <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 px-4">
            {/* Sidebar Profile */}
            <div className="md:col-span-1">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
                    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-4 border-4 border-white shadow-sm overflow-hidden">
                        {user?.avatarUrl ? (
                             <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                             <User size={48} />
                        )}
                    </div>
                    <h2 className="font-bold text-xl text-slate-900">{user?.name || 'Visitante'}</h2>
                    <p className="text-sm text-slate-500 mb-6">Membro desde 2023</p>
                    
                    <button className="text-blue-600 text-sm font-bold border border-blue-200 rounded-full px-4 py-2 hover:bg-blue-50 transition-colors">
                        Editar Foto
                    </button>
                    
                    <div className="mt-8 pt-8 border-t border-slate-100 text-left space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Verificação</span>
                            <span className="text-amber-500 font-bold">Pendente</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Avaliação</span>
                            <span className="text-slate-900 font-bold">N/A</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="md:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h3 className="font-bold text-lg text-slate-900">Painel de Controle</h3>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {['Minhas Viagens', 'Solicitações de Reserva', 'Alertas de Preço', 'Veículos Cadastrados'].map((item, i) => (
                            <button key={i} className="w-full flex justify-between items-center p-6 hover:bg-slate-50 transition-colors text-left group">
                                <span className="font-medium text-slate-700 group-hover:text-blue-700">{item}</span>
                                <ArrowRight size={18} className="text-slate-300 group-hover:text-blue-500" />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <h3 className="font-bold text-lg text-slate-900 mb-4">Configurações</h3>
                    <div className="space-y-4">
                        <button className="w-full text-left text-sm font-medium text-slate-600 hover:text-slate-900 p-2 rounded hover:bg-slate-50">Notificações</button>
                        <button className="w-full text-left text-sm font-medium text-slate-600 hover:text-slate-900 p-2 rounded hover:bg-slate-50">Pagamentos e Moeda</button>
                        <button 
                            onClick={() => {
                                setIsLoggedIn(false);
                                setUser(null);
                                setCurrentView('HOME');
                            }}
                            className="w-full text-left text-sm font-medium text-red-600 hover:text-red-700 p-2 rounded hover:bg-red-50"
                        >
                            Sair da conta
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Navbar active={currentView} onChange={setCurrentView} isLoggedIn={isLoggedIn} user={user} />
      
      <main className="flex-grow">
        {currentView === 'HOME' && <HomeView />}
        {currentView === 'SEARCH' && <SearchResultsView />}
        {currentView === 'RIDE_DETAILS' && <RideDetailsView />}
        {currentView === 'PUBLISH' && <PublishView />}
        {currentView === 'PROFILE' && <ProfileView />}
        {currentView === 'PROPOSAL' && <ProposalView />}
        {currentView === 'AUTH' && <AuthView />}
        {currentView === 'CHAT' && <ChatView />}
      </main>

      <Footer />
    </div>
  );
};

export default App;