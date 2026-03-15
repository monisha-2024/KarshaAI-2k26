import React, { useState } from 'react';
import Header from './components/Header';
import { FaBell } from 'react-icons/fa';
import Sidebar from './components/Sidebar';
import Weather from './components/Weather';
import Chatbot from './components/Chatbot';
import SoilTest from './components/SoilTest';
import AdminWeather from './components/AdminWeather';
import FieldMap from './components/FieldMap';
import PlantDiagnosis from './components/PlantDiagnosis';
import GovernmentSchemes from './components/GovernmentSchemes';
import UserProfile from './components/UserProfile';
import CropManagement from './components/CropManagement';
import Settings from './components/Settings';
import Login from './pages/Login';

function App() {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('karsha_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error("Auth state parse error:", e);
      return null;
    }
  });
  const [language, setLanguage] = useState('en');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [aiInitialPrompt, setAiInitialPrompt] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const liveVideoUrl = "https://cdn.pixabay.com/video/2016/09/5462-183492576_tiny.mp4"; // Close up plant/leaves
  const fallbackImg = "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000";
  const [currentNotifIndex, setCurrentNotifIndex] = useState(0);

  const notifications = [
    {
      id: 1,
      type: 'urgent',
      en: "PM-KISAN Installment released! Apply now in the Schemes section.",
      hi: "पीएम-किसान किस्त जारी! अभी योजना अनुभाग में आवेदन करें।",
      te: "PM-KISAN విడత విడుదలయింది! ఇప్పుడే పథకాల విభాగంలో దరఖాస్తు చేయండి.",
      tn: "PM-KISAN தவணை வெளியிடப்பட்டது! திட்டங்கள் பிரிவில் இப்போதே விண்ணப்பிக்கவும்.",
      action: 'schemes'
    },
    {
      id: 2,
      type: 'market',
      en: "Turmeric Market Alert: Prices in Erode Mandi reaching seasonal highs (₹14,500/qtl).",
      hi: "हल्दी बाजार अलर्ट: इरोड मंडी में कीमतें मौसमी ऊंचाई (₹14,500/क्विंटल) पर पहुंच रही हैं।",
      te: "పసుపు మార్కెట్ హెచ్చరిక: ఈరోడ్ మండిలో ధరలు సీజనల్ గరిష్ట స్థాయికి (₹14,500/క్వింటాల్) చేరుకుంటున్నాయి.",
      tn: "மஞ்சள் சந்தை எச்சரிக்கை: ஈரோடு மண்டியில் விலைகள் பருவகால உயர்வை (₹14,500/qtl) எட்டுகின்றன.",
      action: 'ai-assistant'
    },
    {
      id: 3,
      type: 'weather',
      en: "Erode Weather Update: High humidity detected. Monitor Turmeric/Banana for Leaf Spot.",
      hi: "इरोड मौसम अपडेट: उच्च आर्द्रता का पता चला। लीफ स्पॉट के लिए हल्दी/केले की निगरानी करें।",
      te: "ఈరోడ్ వాతావరణ అప్‌డేట్: అధిక తేమ గుర్తించబడింది. లీఫ్ స్పాట్ కోసం పసుపు/అరటిని పర్యవేక్షించండి.",
      tn: "ஈரோடு வானிலை அறிவிப்பு: அதிக ஈரப்பதம் கண்டறியப்பட்டுள்ளது. மஞ்சள்/வாழை இலையில் இலைப்புள்ளியை கண்காணியுங்கள்.",
      action: 'diagnosis'
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentNotifIndex(prev => (prev + 1) % notifications.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('karsha_user', JSON.stringify(userData));
    setActiveSection('dashboard');
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('karsha_user', JSON.stringify(updatedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('karsha_user');
    setActiveSection('dashboard');
  };

  const handleTalkToAi = (prompt) => {
    setAiInitialPrompt(prompt);
    setActiveSection('ai-assistant');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex relative overflow-hidden bg-transparent">
      {/* Permanent Plant Background Fallback */}
      <img
        src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=2000"
        className="static-plant-bg"
        alt="Plant Background"
      />

      {/* Live Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="video-bg"
        onCanPlayThrough={(e) => e.target.play()}
      >
        <source src={liveVideoUrl} type="video/mp4" />
      </video>
      <div className="bg-overlay" />

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden animate-in fade-in duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        user={user}
        onLogout={handleLogout}
        language={language}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col">
        <Header
          language={language}
          setLanguage={setLanguage}
          user={user}
          onProfileClick={() => setActiveSection('profile')}
          setSidebarOpen={setSidebarOpen}
          notifications={notifications}
          setActiveSection={setActiveSection}
        />

        <main className={`p-4 md:p-8 md:ml-64 transition-all duration-500 ${sidebarOpen ? 'blur-md md:blur-none opacity-50' : 'opacity-100'}`}>
          {activeSection === 'dashboard' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <header className="mb-8 relative transition-all duration-500">
                <div className="mb-6 animate-in slide-in-from-top-4 duration-1200 relative h-[88px]">
                  {notifications.map((notif, idx) => (
                    <div
                      key={notif.id}
                      className={`absolute inset-0 transition-all duration-1000 transform ${idx === currentNotifIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                        }`}
                    >
                      <div className={`bg-gradient-to-r ${notif.type === 'urgent' ? 'from-red-600 to-red-500 border-red-700/30' :
                        notif.type === 'market' ? 'from-amber-600 to-amber-500 border-amber-700/30' :
                          'from-blue-600 to-blue-500 border-blue-700/30'
                        } text-white px-6 py-4 rounded-2xl shadow-xl flex items-center justify-between border-b-4`}>
                        <div className="flex items-center gap-4">
                          <div className="bg-white/20 p-2 rounded-lg animate-pulse">
                            <FaBell className="text-xl" />
                          </div>
                          <div>
                            <p className="text-[10px] font-black underline uppercase tracking-widest opacity-80">
                              {notif.type === 'urgent' ? (language === 'en' ? "Urgent Alert" : language === 'hi' ? "अति आवश्यक" : language === 'te' ? "అత్యవసర" : "அவசர அறிவிப்பு") :
                                notif.type === 'market' ? (language === 'en' ? "Market Intelligence" : language === 'hi' ? "बाजार की जानकारी" : language === 'te' ? "మార్కెట్ సమాచారం" : "சந்தை நுண்ணறிவு") :
                                  (language === 'en' ? "Environmental Warning" : language === 'hi' ? "पर्यावरण की चेतावनी" : language === 'te' ? "పర్యావరణ హెచ్చరిక" : "சுற்றுச்சூழல் எச்சரிக்கை")}
                            </p>
                            <h4 className="font-bold text-sm leading-tight">
                              {notif[language] || notif.en}
                            </h4>
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveSection(notif.action)}
                          className="bg-white text-emerald-900 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg whitespace-nowrap ml-4"
                        >
                          {language === 'en' ? "Take Action" :
                            language === 'hi' ? "कार्रवाई करें" :
                              language === 'te' ? "చర్య తీసుకోండి" : "நடவடிக்கை எடு"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <h1 className="text-3xl font-bold text-emerald-900">
                  {language === 'en' ? "Agriculture Overview" :
                    language === 'hi' ? "कृषि अवलोकन" :
                      language === 'te' ? "వ్యవసాయ అవలోకనం" : "விவசாயக் கண்ணோட்டம்"}
                </h1>
                <p className="text-emerald-600 mt-2 font-medium">
                  {language === 'en' ? "Monitoring your farm's health and productivity." :
                    language === 'hi' ? "अपने खेत के स्वास्थ्य और उत्पादकता की निगरानी करें।" :
                      language === 'te' ? "మీ పొలం ఆరోగ్యం మరియు ఉత్పాదకతను పర్యవేక్షించడం." : "உங்கள் பண்ணையின் ஆரோக்கியம் மற்றும் உற்பத்தியைக் கண்காணித்தல்."}
                </p>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 nature-card p-6 min-h-[400px]">
                  <Weather language={language} />
                </div>
                <div className="lg:col-span-2 nature-card p-4 overflow-hidden">
                  <Chatbot language={language} />
                </div>
              </div>

              <div className="nature-card p-8">
                <SoilTest language={language} />
              </div>
            </div>
          )}

          {activeSection === 'weather' && (
            <div className="max-w-2xl mx-auto py-12">
              <Weather language={language} />
            </div>
          )}

          {activeSection === 'ai-assistant' && (
            <div className="max-w-4xl mx-auto h-[600px]">
              <Chatbot
                language={language}
                initialPrompt={aiInitialPrompt}
                onPromptProcessed={() => setAiInitialPrompt('')}
              />
            </div>
          )}

          {activeSection === 'soil-test' && (
            <div className="max-w-3xl mx-auto py-12">
              <SoilTest language={language} />
            </div>
          )}

          {activeSection === 'map' && (
            <FieldMap language={language} />
          )}

          {activeSection === 'diagnosis' && (
            <PlantDiagnosis language={language} />
          )}

          {activeSection === 'schemes' && (
            <div className="max-w-5xl mx-auto py-8">
              <GovernmentSchemes
                language={language}
                onTalkToAi={handleTalkToAi}
              />
            </div>
          )}

          {activeSection === 'crops' && (
            <div className="max-w-6xl mx-auto py-8">
              <CropManagement language={language} />
            </div>
          )}

          {activeSection === 'profile' && (
            <UserProfile
              user={user}
              updateUser={handleUpdateUser}
              language={language}
            />
          )}

          {activeSection === 'admin-insights' && user.isAdmin && (
            <div className="max-w-6xl mx-auto py-8">
              <AdminWeather language={language} />
            </div>
          )}

          {activeSection === 'settings' && (
            <Settings
              language={language}
              setLanguage={setLanguage}
              onProfileClick={() => setActiveSection('profile')}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
