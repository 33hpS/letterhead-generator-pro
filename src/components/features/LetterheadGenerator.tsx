import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { Upload, Download, RotateCcw, Sun, Moon, Skull, Globe, Palette, FileText, Building2, Mail, Phone, MapPin, Eye, EyeOff } from 'lucide-react';

// Современная архитектура состояния с типизацией
interface LetterheadState {
  company: {
    name: string;
    tagline: string;
    logo: string | null;
    address: string;
    phone: string;
    email: string;
    website: string;
    taxId: string;
    regNumber: string;
  };
  letter: {
    recipient: string;
    subject: string;
    greeting: string;
    content: string;
  };
  design: {
    template: 'modern' | 'classic' | 'minimal';
    primaryColor: string;
    secondaryColor: string;
    paperColor: string;
    paddingVertical: number;
    paddingHorizontal: number;
  };
  visibility: {
    company: boolean;
    logo: boolean;
    contacts: boolean;
    letterDetails: boolean;
    recipient: boolean;
    subject: boolean;
    greeting: boolean;
    requisites: boolean;
    customPaper: boolean;
  };
  ui: {
    theme: 'light' | 'dark' | 'brutal';
    language: 'en' | 'ru' | 'kg';
  };
}

// Система переводов с типизацией
const translations = {
  en: {
    title: 'Corporate Generator',
    templateModern: 'Modern',
    templateClassic: 'Classic',
    templateMinimal: 'Minimal',
    companyName: 'Company Name',
    tagline: 'Tagline',
    uploadLogo: 'Upload Logo',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    website: 'Website',
    letterContent: 'Letter Content',
    print: 'Print',
    reset: 'Reset',
    date: 'Date',
    to: 'To',
    re: 'Re',
    sincerely: 'Sincerely',
    dear: 'Dear',
    respected: 'Respected',
    esteemed: 'Esteemed'
  },
  ru: {
    title: 'Генератор Бланков',
    templateModern: 'Современный',
    templateClassic: 'Классический',
    templateMinimal: 'Минимализм',
    companyName: 'Название Компании',
    tagline: 'Слоган',
    uploadLogo: 'Загрузить Логотип',
    address: 'Адрес',
    phone: 'Телефон',
    email: 'Эл. почта',
    website: 'Веб-сайт',
    letterContent: 'Текст Письма',
    print: 'Печать',
    reset: 'Сброс',
    date: 'Дата',
    to: 'Кому',
    re: 'Тема',
    sincerely: 'С уважением',
    dear: 'Уважаемый',
    respected: 'Глубокоуважаемый',
    esteemed: 'Достопочтенный'
  },
  kg: {
    title: 'Бланк Генератору',
    templateModern: 'Заманбап',
    templateClassic: 'Классикалык',
    templateMinimal: 'Минималдык',
    companyName: 'Компаниянын Аты',
    tagline: 'Ураан',
    uploadLogo: 'Логотип Жүктөө',
    address: 'Дарек',
    phone: 'Телефон',
    email: 'Эл. почта',
    website: 'Веб-сайт',
    letterContent: 'Каттын Тексти',
    print: 'Басып Чыгаруу',
    reset: 'Баштапкы Абалга',
    date: 'Дата',
    to: 'Кимге',
    re: 'Тема',
    sincerely: 'Урматтоо менен',
    dear: 'Урматтуу',
    respected: 'Аябай урматтуу',
    esteemed: 'Кадырлуу'
  }
};

const LetterheadGenerator: React.FC = () => {
  // Реактивное управление состоянием
  const [state, setState] = useState<LetterheadState>({
    company: {
      name: 'WASSER',
      tagline: 'Премиальная мебель для ванных комнат',
      logo: null,
      address: '720000, Бишкек\nул. Льва Толстого, 105А\nБизнес-центр «Аврора»',
      phone: '+996 (312) 88-77-66',
      email: 'info@wasser.kg',
      website: 'www.wasser.kg',
      taxId: '02408202110075',
      regNumber: '162140000125'
    },
    letter: {
      recipient: '',
      subject: '',
      greeting: 'dear',
      content: `Благодарим Вас за интерес к продукции компании WASSER.

Мы рады предложить Вам премиальные решения для обустройства ванных комнат. Наша компания специализируется на производстве и поставке высококачественной мебели для ванных комнат, сочетающей европейский дизайн и функциональность.

Наш ассортимент включает:
• Тумбы под раковину из влагостойких материалов
• Навесные и напольные шкафы с системами плавного закрывания
• Зеркала с LED-подсветкой и антизапотеванием
• Пеналы и колонны для хранения
• Комплектующие и аксессуары премиум-класса
• Индивидуальные решения под заказ

За 15 лет работы на рынке Кыргызстана мы реализовали более 3000 проектов – от компактных решений для городских квартир до роскошных ванных комнат в частных резиденциях.

С уважением и готовностью к сотрудничеству,`
    },
    design: {
      template: 'modern',
      primaryColor: '#004A8F',
      secondaryColor: '#0066CC',
      paperColor: '#ffffff',
      paddingVertical: 15,
      paddingHorizontal: 15
    },
    visibility: {
      company: true,
      logo: true,
      contacts: true,
      letterDetails: true,
      recipient: true,
      subject: true,
      greeting: true,
      requisites: true,
      customPaper: false
    },
    ui: {
      theme: 'light',
      language: 'ru'
    }
  });

  const logoInputRef = useRef<HTMLInputElement>(null);

  // Мемоизированный перевод для производительности
  const t = useMemo(() => translations[state.ui.language], [state.ui.language]);

  // Оптимизированные обновления состояния
  const updateState = useCallback(<T extends keyof LetterheadState>(
    section: T,
    updates: Partial<LetterheadState[T]>
  ) => {
    setState(prev => ({
      ...prev,
      [section]: { ...prev[section], ...updates }
    }));
  }, []);

  // Умная пагинация для A4
  const calculatePages = useCallback(() => {
    const content = state.letter.content;
    const wordsPerPage = 350; // Оптимизированное значение для A4
    const words = content.split(/\s+/).filter(word => word.length > 0);
    
    if (words.length <= wordsPerPage) return [content];
    
    const pages: string[] = [];
    let currentPage: string[] = [];
    let wordCount = 0;
    
    words.forEach(word => {
      if (wordCount >= wordsPerPage && currentPage.length > 0) {
        pages.push(currentPage.join(' '));
        currentPage = [word];
        wordCount = 1;
      } else {
        currentPage.push(word);
        wordCount++;
      }
    });
    
    if (currentPage.length > 0) {
      pages.push(currentPage.join(' '));
    }
    
    return pages;
  }, [state.letter.content]);

  // Форматирование даты с учетом локализации
  const formatDate = useCallback(() => {
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    
    const locales = {
      en: 'en-US',
      ru: 'ru-RU',
      kg: 'ky-KG'
    };
    
    return date.toLocaleDateString(locales[state.ui.language], options);
  }, [state.ui.language]);

  // Обработка загрузки логотипа
  const handleLogoUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    if (file.size > 2 * 1024 * 1024) {
      alert('Размер файла не должен превышать 2MB');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      updateState('company', { logo: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  }, [updateState]);

  // Печать документа
  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  // Сброс формы
  const handleReset = useCallback(() => {
    setState(prev => ({
      ...prev,
      company: {
        name: 'WASSER',
        tagline: 'Премиальная мебель для ванных комнат',
        logo: null,
        address: '720000, Бишкек\nул. Льва Толстого, 105А\nБизнес-центр «Аврора»',
        phone: '+996 (312) 88-77-66',
        email: 'info@wasser.kg',
        website: 'www.wasser.kg',
        taxId: '02408202110075',
        regNumber: '162140000125'
      },
      letter: {
        ...prev.letter,
        recipient: '',
        subject: '',
        content: prev.letter.content // Сохраняем базовый контент
      }
    }));
  }, []);

  // Вычисляем страницы
  const pages = useMemo(() => calculatePages(), [calculatePages]);

  // CSS переменные для темизации
  const themeVars = useMemo(() => {
    const themes = {
      light: {
        '--bg-primary': '#f8f9fa',
        '--bg-secondary': '#ffffff',
        '--text-primary': '#212529',
        '--text-secondary': '#495057',
        '--border-color': '#dee2e6',
        '--accent-primary': state.design.primaryColor,
        '--shadow': '0 4px 12px rgba(0,0,0,0.08)'
      },
      dark: {
        '--bg-primary': '#1a1d23',
        '--bg-secondary': '#22262e',
        '--text-primary': '#e9ecef',
        '--text-secondary': '#adb5bd',
        '--border-color': '#343a40',
        '--accent-primary': state.design.primaryColor,
        '--shadow': '0 4px 12px rgba(0,0,0,0.3)'
      },
      brutal: {
        '--bg-primary': '#0a0a0a',
        '--bg-secondary': '#141414',
        '--text-primary': '#ffffff',
        '--text-secondary': '#b0b0b0',
        '--border-color': '#2a2a2a',
        '--accent-primary': '#dc2626',
        '--shadow': '0 4px 12px rgba(0,0,0,0.6)'
      }
    };
    return themes[state.ui.theme];
  }, [state.ui.theme, state.design.primaryColor]);

  return (
    <div 
      className="min-h-screen transition-all duration-300"
      style={themeVars}
    >
      {/* Стильный хедер с переключателями */}
      <header className="fixed top-0 right-0 z-50 p-4 flex items-center gap-3 bg-opacity-90 backdrop-blur-md rounded-bl-2xl border-l border-b" 
              style={{ 
                backgroundColor: 'var(--bg-secondary)', 
                borderColor: 'var(--border-color)',
                boxShadow: 'var(--shadow)'
              }}>
        {/* Theme Switcher */}
        <div className="flex gap-1 p-1 rounded-lg" style={{ backgroundColor: 'var(--bg-primary)' }}>
          {[
            { theme: 'light' as const, icon: Sun },
            { theme: 'dark' as const, icon: Moon },
            { theme: 'brutal' as const, icon: Skull }
          ].map(({ theme, icon: Icon }) => (
            <button
              key={theme}
              onClick={() => updateState('ui', { theme })}
              className={`p-2 rounded-md transition-all duration-200 ${
                state.ui.theme === theme 
                  ? 'text-white shadow-md' 
                  : 'hover:bg-opacity-10 hover:bg-gray-500'
              }`}
              style={{
                backgroundColor: state.ui.theme === theme ? 'var(--accent-primary)' : 'transparent',
                color: state.ui.theme === theme ? 'white' : 'var(--text-secondary)'
              }}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
        
        {/* Language Switcher */}
        <div className="flex gap-1 p-1 rounded-lg" style={{ backgroundColor: 'var(--bg-primary)' }}>
          {['en', 'ru', 'kg'].map((lang) => (
            <button
              key={lang}
              onClick={() => updateState('ui', { language: lang as any })}
              className={`px-3 py-2 text-xs font-bold uppercase rounded-md transition-all duration-200 ${
                state.ui.language === lang 
                  ? 'text-white shadow-md' 
                  : 'hover:bg-opacity-10 hover:bg-gray-500'
              }`}
              style={{
                backgroundColor: state.ui.language === lang ? 'var(--accent-primary)' : 'transparent',
                color: state.ui.language === lang ? 'white' : 'var(--text-secondary)'
              }}
            >
              {lang}
            </button>
          ))}
        </div>
      </header>

      <div className="flex min-h-screen pt-20">
        {/* Современная боковая панель */}
        <div className="w-96 p-6 overflow-y-auto border-r backdrop-blur-sm" 
             style={{ 
               backgroundColor: 'var(--bg-secondary)', 
               borderColor: 'var(--border-color)',
               boxShadow: 'var(--shadow)'
             }}>
          
          <div className="space-y-6">
            {/* Заголовок */}
            <div className="flex items-center gap-3 pb-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
              <Building2 style={{ color: 'var(--accent-primary)' }} />
              <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {t.title}
              </h1>
            </div>

            {/* Template Selection */}
            <div className="space-y-3">
              <label className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--accent-primary)' }}>
                Template Design
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['modern', 'classic', 'minimal'] as const).map((template) => (
                  <button
                    key={template}
                    onClick={() => updateState('design', { template })}
                    className={`p-2 text-xs font-medium rounded-lg border-2 transition-all duration-200 ${
                      state.design.template === template ? 'border-opacity-100 text-white' : 'border-opacity-20'
                    }`}
                    style={{
                      borderColor: 'var(--accent-primary)',
                      backgroundColor: state.design.template === template ? 'var(--accent-primary)' : 'transparent',
                      color: state.design.template === template ? 'white' : 'var(--text-primary)'
                    }}
                  >
                    {t[`template${template.charAt(0).toUpperCase() + template.slice(1)}` as keyof typeof t]}
                  </button>
                ))}
              </div>
            </div>

            {/* Company Info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--accent-primary)' }}>
                  Company Information
                </label>
                <button
                  onClick={() => updateState('visibility', { company: !state.visibility.company })}
                  className="p-1 rounded hover:bg-opacity-10 hover:bg-gray-500"
                >
                  {state.visibility.company ? 
                    <Eye size={16} style={{ color: 'var(--accent-primary)' }} /> : 
                    <EyeOff size={16} style={{ color: 'var(--text-secondary)' }} />
                  }
                </button>
              </div>
              
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder={t.companyName}
                  value={state.company.name}
                  onChange={(e) => updateState('company', { name: e.target.value })}
                  className="w-full p-3 rounded-lg border-2 transition-all duration-200 focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                />
                
                <input
                  type="text"
                  placeholder={t.tagline}
                  value={state.company.tagline}
                  onChange={(e) => updateState('company', { tagline: e.target.value })}
                  className="w-full p-3 rounded-lg border-2 transition-all duration-200 focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                />

                {/* Logo Upload */}
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <button
                  onClick={() => logoInputRef.current?.click()}
                  className="w-full p-3 rounded-lg border-2 border-dashed transition-all duration-200 hover:border-opacity-60 flex items-center justify-center gap-2"
                  style={{ borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}
                >
                  <Upload size={16} />
                  {t.uploadLogo}
                </button>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--accent-primary)' }}>
                  Contact Details
                </label>
                <button
                  onClick={() => updateState('visibility', { contacts: !state.visibility.contacts })}
                  className="p-1 rounded hover:bg-opacity-10 hover:bg-gray-500"
                >
                  {state.visibility.contacts ? 
                    <Eye size={16} style={{ color: 'var(--accent-primary)' }} /> : 
                    <EyeOff size={16} style={{ color: 'var(--text-secondary)' }} />
                  }
                </button>
              </div>

              <div className="space-y-3">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                  <textarea
                    placeholder={t.address}
                    value={state.company.address}
                    onChange={(e) => updateState('company', { address: e.target.value })}
                    rows={3}
                    className="w-full pl-10 pr-3 py-3 rounded-lg border-2 transition-all duration-200 focus:outline-none resize-none"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <input
                      type="tel"
                      placeholder={t.phone}
                      value={state.company.phone}
                      onChange={(e) => updateState('company', { phone: e.target.value })}
                      className="w-full pl-10 pr-3 py-3 rounded-lg border-2 transition-all duration-200 focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <input
                      type="email"
                      placeholder={t.email}
                      value={state.company.email}
                      onChange={(e) => updateState('company', { email: e.target.value })}
                      className="w-full pl-10 pr-3 py-3 rounded-lg border-2 transition-all duration-200 focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>
                </div>

                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                  <input
                    type="url"
                    placeholder={t.website}
                    value={state.company.website}
                    onChange={(e) => updateState('company', { website: e.target.value })}
                    className="w-full pl-10 pr-3 py-3 rounded-lg border-2 transition-all duration-200 focus:outline-none"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Letter Content */}
            <div className="space-y-3">
              <label className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--accent-primary)' }}>
                {t.letterContent}
              </label>
              <textarea
                value={state.letter.content}
                onChange={(e) => updateState('letter', { content: e.target.value })}
                rows={12}
                className="w-full p-3 rounded-lg border-2 transition-all duration-200 focus:outline-none resize-none font-mono text-sm"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)'
                }}
                placeholder={t.letterContent}
              />
            </div>

            {/* Color Scheme */}
            <div className="space-y-3">
              <label className="text-sm font-semibold uppercase tracking-wide flex items-center gap-2" 
                     style={{ color: 'var(--accent-primary)' }}>
                <Palette size={16} />
                Color Scheme
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Primary</label>
                  <input
                    type="color"
                    value={state.design.primaryColor}
                    onChange={(e) => updateState('design', { primaryColor: e.target.value })}
                    className="w-full h-12 rounded-lg border-2 cursor-pointer"
                    style={{ borderColor: 'var(--border-color)' }}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Secondary</label>
                  <input
                    type="color"
                    value={state.design.secondaryColor}
                    onChange={(e) => updateState('design', { secondaryColor: e.target.value })}
                    className="w-full h-12 rounded-lg border-2 cursor-pointer"
                    style={{ borderColor: 'var(--border-color)' }}
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <button
                onClick={handlePrint}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold text-white transition-all duration-200 hover:shadow-lg active:scale-95"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                <Download size={16} />
                {t.print}
              </button>
              
              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold border-2 transition-all duration-200 hover:bg-opacity-10 hover:bg-gray-500"
                style={{ 
                  borderColor: 'var(--border-color)', 
                  color: 'var(--text-primary)' 
                }}
              >
                <RotateCcw size={16} />
                {t.reset}
              </button>
            </div>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 p-8 overflow-auto" style={{ backgroundColor: 'var(--bg-primary)' }}>
          <div className="max-w-4xl mx-auto space-y-8">
            {pages.map((pageContent, index) => (
              <div
                key={index}
                className="bg-white shadow-2xl rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-[1.02]"
                style={{
                  width: '210mm',
                  minHeight: '297mm',
                  padding: `${state.design.paddingVertical}mm ${state.design.paddingHorizontal}mm`,
                  fontFamily: 'Arial, sans-serif'
                }}
              >
                {/* Header (только на первой странице) */}
                {index === 0 && (
                  <>
                    <div 
                      className="pb-6 mb-8 border-b-4"
                      style={{ borderColor: state.design.primaryColor }}
                    >
                      {state.company.logo && (
                        <img
                          src={state.company.logo}
                          alt="Company Logo"
                          className="max-h-20 max-w-48 mb-4 object-contain"
                        />
                      )}
                      <h1 
                        className="text-3xl font-bold mb-2"
                        style={{ color: state.design.primaryColor }}
                      >
                        {state.company.name}
                      </h1>
                      <p 
                        className="text-sm opacity-80"
                        style={{ color: state.design.secondaryColor }}
                      >
                        {state.company.tagline}
                      </p>
                    </div>

                    {/* Contact Info */}
                    <div className="absolute top-4 right-4 text-right text-xs leading-relaxed text-gray-600">
                      {state.company.address.split('\n').map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                      <div className="mt-2 space-y-1">
                        {state.company.phone && <div>📞 {state.company.phone}</div>}
                        {state.company.email && <div>✉ {state.company.email}</div>}
                        {state.company.website && <div>🌐 {state.company.website}</div>}
                      </div>
                    </div>

                    {/* Letter Header */}
                    <div className="mb-8">
                      <p className="mb-4 font-semibold">{t.date}: {formatDate()}</p>
                      {state.letter.recipient && (
                        <p className="mb-3">
                          {t.to}: <span className="font-semibold">{state.letter.recipient}</span>
                        </p>
                      )}
                      {state.letter.subject && (
                        <p className="mb-6">
                          {t.re}: <span className="font-semibold">{state.letter.subject}</span>
                        </p>
                      )}
                      {state.letter.greeting && state.letter.recipient && (
                        <p className="mb-6">
                          {translations[state.ui.language][state.letter.greeting as keyof typeof translations['ru']]} {state.letter.recipient},
                        </p>
                      )}
                    </div>
                  </>
                )}

                {/* Content */}
                <div className="text-sm leading-relaxed text-gray-800 whitespace-pre-wrap font-sans">
                  {pageContent}
                </div>

                {/* Signature (только на последней странице) */}
                {index === pages.length - 1 && (
                  <div className="mt-12 pt-8">
                    <p className="mb-16">{t.sincerely},</p>
                    <div className="border-b border-gray-400 w-64 mb-2"></div>
                    <p className="text-sm text-gray-600">Должность</p>
                  </div>
                )}

                {/* Footer */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-xs text-gray-500 border-t pt-3">
                  <div>© {new Date().getFullYear()} {state.company.name}. Все права защищены.</div>
                  {state.visibility.requisites && (
                    <div>ИНН: {state.company.taxId} | ОГРН: {state.company.regNumber}</div>
                  )}
                </div>

                {/* Page Number */}
                <div className="absolute bottom-4 right-4 text-xs text-gray-400">
                  {index + 1} / {pages.length}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          
          .letterhead-page, .letterhead-page * {
            visibility: visible;
          }
          
          .letterhead-page {
            position: absolute;
            top: 0;
            left: 0;
            width: 210mm !important;
            height: 297mm !important;
            margin: 0 !important;
            box-shadow: none !important;
            page-break-after: always;
          }
          
          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default LetterheadGenerator;