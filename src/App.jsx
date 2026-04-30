import { useState } from 'react';
import { useRive, useStateMachineInput } from '@rive-app/react-canvas';
import { Mail, Lock, LogIn, Code, Hash } from 'lucide-react';

const STATE_MACHINE_NAME = 'Login Machine';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { rive, RiveComponent } = useRive({
    src: '/animated-login-screen.riv',
    stateMachines: STATE_MACHINE_NAME,
    autoplay: true,
  });

  const isCheckingInput = useStateMachineInput(rive, STATE_MACHINE_NAME, 'isChecking');
  const numLookInput = useStateMachineInput(rive, STATE_MACHINE_NAME, 'numLook');
  const isHandsUpInput = useStateMachineInput(rive, STATE_MACHINE_NAME, 'isHandsUp');
  const trigSuccessInput = useStateMachineInput(rive, STATE_MACHINE_NAME, 'trigSuccess');
  const trigFailInput = useStateMachineInput(rive, STATE_MACHINE_NAME, 'trigFail');

  const handleEmailFocus = () => {
    if (isHandsUpInput) isHandsUpInput.value = false;
    if (isCheckingInput) isCheckingInput.value = true;
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (numLookInput) {
      // Scale length of string to numLook range (0 to 100)
      numLookInput.value = Math.min(e.target.value.length * 3, 100);
    }
  };

  const handlePasswordFocus = () => {
    if (isCheckingInput) isCheckingInput.value = false;
    if (isHandsUpInput) isHandsUpInput.value = true;
  };

  const handleBlur = () => {
    if (isCheckingInput) isCheckingInput.value = false;
    if (isHandsUpInput) isHandsUpInput.value = false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isCheckingInput) isCheckingInput.value = false;
    if (isHandsUpInput) isHandsUpInput.value = false;

    // Simulate login validation
    if (email.includes('@') && password.length >= 6) {
      if (trigSuccessInput) trigSuccessInput.fire();
      setTimeout(() => {
        alert('Login Successful! Welcome to the interactive world.');
      }, 1500);
    } else {
      if (trigFailInput) trigFailInput.fire();
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-4000"></div>

      <div className="w-full max-w-md bg-slate-800/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-700/50 relative z-10 overflow-hidden">
        
        {/* Rive Mascot Container */}
        <div className="w-full h-64 bg-slate-800/80 rounded-t-3xl relative flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-purple-500/10 to-transparent"></div>
          {/* We apply a negative margin bottom to RiveComponent to clip it perfectly inside the box or just let it fill */}
          <div className="w-full h-full relative z-10 scale-110 translate-y-4">
            <RiveComponent />
          </div>
        </div>

        {/* Form Container */}
        <div className="p-8 pb-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
              Welcome Back
            </h2>
            <p className="text-slate-400 text-sm">
              Please enter your details to sign in.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-400 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  value={email}
                  onChange={handleEmailChange}
                  onFocus={handleEmailFocus}
                  onBlur={handleBlur}
                  className="w-full pl-11 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-slate-100 placeholder-slate-500"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-cyan-400 transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={handlePasswordFocus}
                  onBlur={handleBlur}
                  className="w-full pl-11 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-slate-100 placeholder-slate-500"
                  placeholder="Enter your password (min. 6 chars)"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-700 bg-slate-900/50 text-purple-500 focus:ring-purple-500/50" />
                <span className="text-slate-400">Remember me</span>
              </label>
              <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white rounded-xl font-medium shadow-lg shadow-purple-500/25 transform hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2"
            >
              <LogIn className="w-5 h-5" />
              <span>Sign In</span>
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-700/50 text-center">
            <p className="text-slate-400 text-sm mb-4">Or sign in with</p>
            <div className="flex justify-center space-x-4">
              <button className="p-3 bg-slate-900/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors group">
                <Code className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </button>
              <button className="p-3 bg-slate-900/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors group">
                <Hash className="w-5 h-5 text-slate-400 group-hover:text-[#1DA1F2] transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
