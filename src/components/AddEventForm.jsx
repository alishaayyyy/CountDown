import { useState } from 'react';
import { addEvent } from '../firebase/firestoreService';
import { auth } from '../firebase/firebaseConfig';
import { toast } from 'react-toastify';

const AddEventForm = () => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addEvent(auth.currentUser.uid, { title, date, description });
      toast.success("Event added successfully!");
      setTitle(''); 
      setDate(''); 
      setDescription('');
    } catch (error) {
      toast.error("Failed to save event. Please try again.");
    }
  };

  return (
   <div className="w-full p-6 bg-zinc-900 border border-zinc-800 rounded-2xl"> 
      <h3 className="text-xl font-bold text-white mb-6">Add New Event</h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input 
          type="text" placeholder="Event Title" 
          value={title} onChange={(e) => setTitle(e.target.value)}
          className="bg-zinc-950 border border-zinc-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
          required 
        />
        <input 
          type="date" 
          value={date} onChange={(e) => setDate(e.target.value)}
          className="bg-zinc-950 border border-zinc-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
          required 
        />
        <textarea 
          placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)}
          className="bg-zinc-950 border border-zinc-700 text-white p-3 rounded-lg h-24 focus:ring-2 focus:ring-emerald-500 outline-none"
        />
        <button 
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg transition"
        >
          Save Event
        </button>
      </form>
    </div>
  );
};

export default AddEventForm;