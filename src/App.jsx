import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Users, MessageSquare } from 'lucide-react';
import IntervieweeTab from './components/IntervieweeTab';
import InterviewerTab from './components/InterviewerTab';
import WelcomeBackModal from './components/WelcomeBackModal';
import { setActiveTab, showWelcomeBack } from './store/slices/uiSlice';

function App() {
  const dispatch = useDispatch();
  const { activeTab, showWelcomeBackModal } = useSelector(state => state.ui);
  const { isActive, isPaused, currentCandidate } = useSelector(state => state.interview);

  useEffect(() => {
    // Check if there's an incomplete interview session
    if ((isActive || isPaused) && currentCandidate) {
      dispatch(showWelcomeBack());
    }
  }, [isActive, isPaused, currentCandidate, dispatch]);

  const tabs = [
    {
      id: 'interviewee',
      label: 'Interviewee',
      icon: MessageSquare,
      component: IntervieweeTab
    },
    {
      id: 'interviewer', 
      label: 'Interviewer Dashboard',
      icon: Users,
      component: InterviewerTab
    }
  ];

  const activeTabData = tabs.find(tab => tab.id === activeTab);
  const ActiveComponent = activeTabData?.component;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  AI Interview Assistant
                </h1>
                <p className="text-sm text-gray-600">
                  Powered by Gemini AI
                </p>
              </div>
            </div>
          </div>
          
          {/* Tab Navigation */}
          <nav className="flex space-x-8 -mb-px">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => dispatch(setActiveTab(tab.id))}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    isActive
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {ActiveComponent && <ActiveComponent />}
      </main>

      {/* Welcome Back Modal */}
      {showWelcomeBackModal && <WelcomeBackModal />}
    </div>
  );
}

export default App;
