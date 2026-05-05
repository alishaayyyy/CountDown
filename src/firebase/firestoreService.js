import { db } from "./firebaseConfig";
import { collection, addDoc, serverTimestamp, doc, deleteDoc, updateDoc } from "firebase/firestore";

// --- Create ---
export const addEvent = async (userId, eventData) => {
  if (!userId) throw new Error("User must be logged in to add an event.");
  try {
    const docRef = await addDoc(collection(db, "events"), {
      ...eventData,
      ownerId: userId,
      status: "active", // Default: active
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (e) {
    console.error("Firestore Add Error: ", e);
    throw e;
  }
};

// --- Delete ---
export const deleteEvent = async (eventId) => {
  if (!eventId) throw new Error("No event ID provided.");
  try {
    const eventRef = doc(db, "events", eventId);
    await deleteDoc(eventRef);
  } catch (e) {
    console.error("Firestore Delete Error: ", e);
    throw e;
  }
};

// --- General Update (Optional but helpful) ---
export const updateEvent = async (eventId, updatedFields) => {
  try {
    const eventRef = doc(db, "events", eventId);
    await updateDoc(eventRef, updatedFields);
  } catch (e) {
    console.error("Firestore Update Error: ", e);
    throw e;
  }
};

// --- Status/Snooze Specific ---
export const updateEventStatus = async (eventId, newStatus) => {
  return await updateEvent(eventId, { status: newStatus });
};

export const snoozeEvent = async (eventId, minutesToAdd) => {
  try {
    const snoozeTime = new Date();
    snoozeTime.setMinutes(snoozeTime.getMinutes() + minutesToAdd);
    
    await updateEvent(eventId, { 
      status: "snoozed",
      snoozeUntil: snoozeTime.toISOString()
    });
  } catch (e) {
    console.error("Firestore Snooze Error: ", e);
    throw e;
  }
};