import React, { useState } from 'react';

const CeraVeWireframe = () => {
  const [screen, setScreen] = useState('onboarding'); // onboarding, daily, weekly, recommendations
  const [skinType, setSkinType] = useState(null);
  const [skinConcern, setSkinConcern] = useState(null);
  const [checklist, setChecklist] = useState({ am: { cleanser: false, moisturizer: false, sunscreen: false }, pm: { cleanser: false, moisturizer: false, treatment: false } });
  const [mood, setMood] = useState(null);
  const [newConcerns, setNewConcerns] = useState('');

  const handleOnboardingSubmit = () => {
    if (skinType && skinConcern) {
      setScreen('daily');
    }
  };

  const handleChecklistToggle = (time, item) => {
    setChecklist(prev => ({ ...prev, [time]: { ...prev[time], [item]: !prev[time][item] } }));
  };

  const getRecommendations = () => {
    const recommendations = [];
    if (skinType === 'Dry') {
      recommendations.push({ name: 'Hydrating Cleanser', reason: 'For your dry skin, this cleanser helps to hydrate and restore the skin barrier.' });
    } else {
      recommendations.push({ name: 'Foaming Facial Cleanser', reason: 'A gentle, foaming cleanser for normal to oily skin.' });
    }

    if (skinConcern === 'Acne') {
      recommendations.push({ name: 'Acne Control Gel', reason: 'To target your acne concerns, this gel helps to clear blemishes.' });
    } else {
        recommendations.push({ name: 'Daily Moisturizing Lotion', reason: 'A lightweight, oil-free moisturizer for daily use.' });
    }
    
    recommendations.push({ name: 'AM Facial Moisturizing Lotion with Sunscreen SPF 30', reason: 'A daily moisturizer that provides UV protection.' });

    return recommendations.slice(0, 3 + Math.floor(Math.random() * 2));
  };

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-center mb-6" style={{ color: '#0a58b6' }}>Welcome to CeraVe</h1>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">What is your skin type?</label>
                <select onChange={(e) => setSkinType(e.target.value)} className="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                  <option>Select...</option>
                  <option>Normal</option>
                  <option>Dry</option>
                  <option>Oily</option>
                  <option>Combination</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">What is your top skin concern?</label>
                <select onChange={(e) => setSkinConcern(e.target.value)} className="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                  <option>Select...</option>
                  <option>Acne</option>
                  <option>Dryness</option>
                  <option>Redness</option>
                  <option>Fine Lines</option>
                </select>
              </div>
              <button onClick={handleOnboardingSubmit} className="w-full text-white p-3 rounded-md mt-4" style={{ backgroundColor: '#0a58b6' }}>Generate my daily checklist</button>
            </div>
          </div>
        );
      case 'daily':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-center mb-6" style={{ color: '#0a58b6' }}>Today's Checklist</h1>
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold">AM Routine</h2>
                {Object.keys(checklist.am).map(item => (
                  <div key={item} className="flex items-center justify-between mt-2 p-3 bg-white rounded-lg border border-gray-200">
                    <span className="capitalize">{item}</span>
                    <input type="checkbox" checked={checklist.am[item]} onChange={() => handleChecklistToggle('am', item)} className="h-5 w-5 rounded text-blue-500" />
                  </div>
                ))}
              </div>
              <div>
                <h2 className="text-lg font-semibold">PM Routine</h2>
                {Object.keys(checklist.pm).map(item => (
                  <div key={item} className="flex items-center justify-between mt-2 p-3 bg-white rounded-lg border border-gray-200">
                    <span className="capitalize">{item}</span>
                    <input type="checkbox" checked={checklist.pm[item]} onChange={() => handleChecklistToggle('pm', item)} className="h-5 w-5 rounded text-blue-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'weekly':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-center mb-6" style={{ color: '#0a58b6' }}>Weekly Check-In</h1>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">How is your skin feeling?</label>
                <div className="flex justify-around mt-2">
                  {['😊', '😐', '😞'].map(emoji => (
                    <button key={emoji} onClick={() => setMood(emoji)} className={`p-3 rounded-full text-2xl ${mood === emoji ? 'bg-blue-200' : 'bg-gray-100'}`}>{emoji}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Any new concerns?</label>
                <input type="text" value={newConcerns} onChange={(e) => setNewConcerns(e.target.value)} placeholder="e.g., dryness, breakouts" className="mt-1 block w-full p-2 border border-gray-300 rounded-md" />
              </div>
              <button onClick={() => setScreen('recommendations')} className="w-full text-white p-3 rounded-md mt-4" style={{ backgroundColor: '#0a58b6' }}>See product suggestions</button>
            </div>
          </div>
        );
      case 'recommendations':
        return (
            <div className="p-6">
                <h1 className="text-2xl font-bold text-center mb-6" style={{ color: '#0a58b6' }}>Product Recommendations</h1>
                <div className="space-y-4">
                    {getRecommendations().map(rec => (
                        <div key={rec.name} className="p-4 bg-white rounded-lg border border-gray-200">
                            <h3 className="font-bold">{rec.name}</h3>
                            <p className="text-sm text-gray-600">{rec.reason}</p>
                        </div>
                    ))}
                </div>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-white rounded-lg shadow-lg overflow-hidden" style={{ minHeight: '80vh', border: '1px solid #e2e8f0' }}>
      <div className="flex-grow">
        {renderScreen()}
      </div>
      {screen !== 'onboarding' && (
        <div className="flex justify-around p-2 bg-gray-100 border-t border-gray-200">
          <button onClick={() => setScreen('onboarding')} className={`p-2 rounded-lg ${screen === 'onboarding' ? 'text-blue-600' : ''}`}>Setup</button>
          <button onClick={() => setScreen('daily')} className={`p-2 rounded-lg ${screen === 'daily' ? 'text-blue-600' : ''}`}>Today</button>
          <button onClick={() => setScreen('weekly')} className={`p-2 rounded-lg ${screen === 'weekly' ? 'text-blue-600' : ''}`}>Weekly</button>
        </div>
      )}
    </div>
  );
};

export default CeraVeWireframe;
