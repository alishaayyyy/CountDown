// src/components/NotificationPrompt.jsx
import { useState } from 'react';
import { requestNotificationPermission } from '../utils/notifications';

const NotificationPrompt = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleEnable = async () => {
    await requestNotificationPermission();
    setIsVisible(false); // Permission mangne ke baad prompt hata do
  };

  // Agar user ne already allowed kiya hai, toh prompt mat dikhao
  if (Notification.permission === 'granted' || !isVisible) return null;

  return (
    <div className="bg-emerald-900/20 border border-emerald-500/20 p-4 rounded-xl mb-6 flex justify-between items-center animate-in fade-in zoom-in duration-500">
      <div>
        <h4 className="text-emerald-400 font-bold">Enable Reminders</h4>
        <p className="text-zinc-400 text-sm">Get notified about your upcoming events.</p>
      </div>
      <button 
        onClick={handleEnable}
        className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
      >
        Turn On
      </button>
    </div>
  );
};

export default NotificationPrompt;