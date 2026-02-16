
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Segmentation from './components/Segmentation';
import MarketingEngine from './components/MarketingEngine';
import LeadScoring from './components/LeadScoring';
import MarketIntel from './components/MarketIntel';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'segmentation': return <Segmentation />;
      case 'marketing': return <MarketingEngine />;
      case 'leads': return <LeadScoring />;
      case 'intel': return <MarketIntel />;
      case 'chat': return <AIChat />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
