import { getToken } from "firebase/messaging";
import { messaging, db } from "../firebase/firebaseConfig";
import { doc, setDoc } from "firebase/firestore";

export const requestNotificationPermission = async (userId) => {
  // 1. Check if browser supports notifications
  if (!("Notification" in window)) {
    console.error("This browser does not support desktop notifications.");
    return null;
  }

  try {
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY;
      
      if (!vapidKey) {
        console.error("Missing VITE_FIREBASE_VAPID_KEY in .env file");
        return null;
      }

      // 2. Token generation
      const token = await getToken(messaging, { vapidKey });
      
      if (token) {
        console.log("FCM Token retrieved successfully.");

        // 3. Save/Update token in Firestore
        await setDoc(doc(db, "users", userId), {
          fcmToken: token,
          fcmTokenUpdatedAt: new Date().toISOString()
        }, { merge: true });

        return token;
      }
    } else {
      console.warn("Notification permission denied by user.");
    }
  } catch (error) {
    console.error("Error in notification setup:", error);
  }
  return null;
};