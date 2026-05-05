import { useEffect, useState } from 'react';
import { db, auth } from '../firebase/firebaseConfig';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { deleteEvent, updateEventStatus, snoozeEvent } from '../firebase/firestoreService';
import { toast } from 'react-toastify';

const EventsList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleDelete = async (id) => {
    try {
      await deleteEvent(id);
      toast.success("Event deleted!");
    } catch (error) {
      toast.error("Failed to delete event.");
    }
  };

  const handleDismiss = async (id) => {
    try {
      await updateEventStatus(id, "dismissed");
      toast.info("Event marked as done!");
    } catch (error) {
      toast.error("Could not update event.");
    }
  };

  const handleSnooze = async (id) => {
    try {
      await snoozeEvent(id, 60); // 1 hour snooze
      toast.warn("Event snoozed for 1 hour!");
    } catch (error) {
      toast.error("Failed to snooze event.");
    }
  };

  const getEventStatus = (dateString) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffTime = eventDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: "Expired", color: "text-rose-400 bg-rose-500/10 border-rose-500/20" };
    if (diffDays === 0) return { text: "Due Today", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" };
    return { text: `${diffDays} days left`, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
  };

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        const q = query(collection(db, "events"), where("ownerId", "==", user.uid));
        const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
          const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setEvents(data);
          setLoading(false);
        });
        return () => unsubscribeSnapshot();
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  // Sirf woh events dikhao jinka status 'dismissed' nahi hai
  const activeEvents = events.filter(e => e.status !== 'dismissed');

  if (loading) return <div className="text-zinc-500 animate-pulse">Loading events...</div>;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-end mb-2">
        <h2 className="text-xl font-bold text-white">Your Events</h2>
        <span className="text-zinc-500 text-xs font-mono">{activeEvents.length} Active</span>
      </div>

      {activeEvents.length === 0 ? (
        <div className="border border-dashed border-zinc-800 p-8 rounded-2xl text-center bg-zinc-900/20 text-zinc-600">
          <p>No active events. Everything is cleared!</p>
        </div>
      ) : (
        activeEvents.map(event => {
          const status = getEventStatus(event.date);
          return (
            <div key={event.id} className="group relative bg-zinc-900/40 backdrop-blur-md border border-zinc-800 p-5 rounded-2xl transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/60">
              <div className="relative flex justify-between items-start">
                <div className="overflow-hidden">
                  <h3 className="text-lg font-semibold text-white mb-1 truncate">{event.title}</h3>
                  <p className="text-zinc-500 text-sm line-clamp-2">{event.description}</p>
                </div>
                <div className={`flex-shrink-0 ml-4 px-3 py-1 rounded-full text-xs font-mono border ${status.color}`}>
                  {status.text}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="absolute right-4 bottom-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {/* Snooze Button */}
                <button onClick={() => handleSnooze(event.id)} className="p-2 text-zinc-500 hover:text-amber-500 hover:bg-amber-500/10 rounded-lg" title="Snooze 1 Hour">
                   <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </button>
                {/* Dismiss Button */}
                <button onClick={() => handleDismiss(event.id)} className="p-2 text-zinc-500 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-lg" title="Mark as Done">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </button>
                {/* Delete Button */}
                <button onClick={() => handleDelete(event.id)} className="p-2 text-zinc-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg" title="Delete">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default EventsList;