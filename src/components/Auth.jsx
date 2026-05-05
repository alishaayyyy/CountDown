import { useState } from 'react';
import { auth, googleProvider } from '../firebase/firebaseConfig';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup,
  sendPasswordResetEmail 
} from 'firebase/auth';
import { toast } from 'react-toastify'; // Import toast

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success("Logged in successfully!");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        toast.success("Account created successfully!");
      }
    } catch (err) { 
      toast.error(err.message); // Alert ki jagah toast
    }
  };

  const handleGoogle = async () => {
    try { 
      await signInWithPopup(auth, googleProvider); 
      toast.success("Google login successful!");
    }
    catch (err) { 
      toast.error(err.message); 
    }
  };

  const handleForgotPassword = async () => {
    if (!email) return toast.warning("Please enter your email first!");
    try {
      await sendPasswordResetEmail(auth, email);
      toast.info("Password reset email sent! Check your inbox.");
    } catch (err) { 
      toast.error(err.message); 
    }
  };

  const inputStyle = "w-full p-3 bg-zinc-950 border border-zinc-700 rounded-lg text-white transition-all duration-300 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none";

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl w-full max-w-sm shadow-2xl transition-all duration-500 hover:shadow-emerald-500/10">
        <h2 className="text-2xl font-bold text-white mb-6">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>
        
        <form onSubmit={handleAuth} className="flex flex-col gap-4">
          <input 
            type="email" 
            placeholder="Email" 
            className={inputStyle} 
            onChange={(e)=>setEmail(e.target.value)} 
            required 
          />
          
          <div className="relative w-full">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              className={inputStyle} 
              onChange={(e)=>setPassword(e.target.value)} 
              required 
            />
            <button 
              type="button"
              className="absolute right-3 top-3 text-zinc-500 hover:text-emerald-500 transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {/* SVG icons same rahenge */}
              {showPassword ? "Hide" : "Show"} 
            </button>
          </div>

          {isLogin && (
            <button 
              type="button"
              onClick={handleForgotPassword}
              className="text-xs text-zinc-400 hover:text-emerald-500 text-right transition-colors"
            >
              Forgot password?
            </button>
          )}

          <button 
            type="submit"
            className="bg-emerald-600 text-white py-3 rounded-lg font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/20 active:scale-[0.98]"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="my-6 text-zinc-500 text-center text-sm font-medium uppercase tracking-wider">or</div>
        
        <button 
          onClick={handleGoogle} 
          className="w-full bg-white text-black py-3 rounded-lg font-bold transition-all duration-300 hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          Continue with Google
        </button>

        <p 
          className="mt-6 text-zinc-400 text-sm text-center cursor-pointer hover:text-emerald-400 transition-colors duration-300" 
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
};

export default Auth;