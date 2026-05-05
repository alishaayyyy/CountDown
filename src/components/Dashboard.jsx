import AddEventForm from './AddEventForm';
import EventsList from './EventsList';
import NotificationPrompt from './NotificationPrompt';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

const Dashboard = ({ user }) => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6 md:p-12">
      {/* Header */}
      <div className="max-w-5xl mx-auto flex justify-between items-center mb-12">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            <span className="text-emerald-500">Event</span> Dashboard
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Manage your upcoming milestones</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 font-bold">
            {user?.email?.charAt(0).toUpperCase() || "U"}
          </div>
          <button 
            onClick={() => signOut(auth)}
            className="text-zinc-400 hover:text-white text-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto">
        
        {/* Soft Notification Prompt */}
        <NotificationPrompt />

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <AddEventForm />
          <EventsList />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;