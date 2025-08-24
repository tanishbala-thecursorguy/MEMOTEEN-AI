import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase, TABLES } from '../utils/supabase';

export default function AuthSystem({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [usernameAvailable, setUsernameAvailable] = useState(null);
  const [skipUsernameCheck, setSkipUsernameCheck] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  // Check username availability - optimized for speed
  useEffect(() => {
    if (username.length >= 3) {
      // Show immediate feedback
      setUsernameAvailable(null);
      
      const checkUsername = async () => {
        try {
          const { data, error } = await supabase
            .from(TABLES.USERS)
            .select('username')
            .eq('username', username.toLowerCase())
            .limit(1); // Use limit(1) for faster response

          if (error && error.code === 'PGRST116') {
            // No rows returned - username is available
            setUsernameAvailable(true);
          } else if (data && data.length > 0) {
            setUsernameAvailable(false);
          } else {
            setUsernameAvailable(true);
          }
        } catch (err) {
          console.error('Error checking username:', err);
          // On error, assume username is available to not block user
          setUsernameAvailable(true);
        }
      };

      // Much faster response - only 200ms delay
      const timeoutId = setTimeout(checkUsername, 200);
      return () => clearTimeout(timeoutId);
    } else {
      setUsernameAvailable(null);
    }
  }, [username]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        // Login
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          // Better error messages for login
          if (error.message.includes('Invalid login credentials')) {
            setError('Invalid email or password. Please try again.');
          } else if (error.message.includes('Email not confirmed')) {
            setError('Please check your email and click the verification link before signing in.');
          } else {
            setError(error.message);
          }
          return;
        }

        // Get user profile
        const { data: profile } = await supabase
          .from(TABLES.USERS)
          .select('*')
          .eq('id', data.user.id)
          .single();

        if (profile) {
          setSuccess('Login successful!');
          setTimeout(() => {
            onAuthSuccess({
              id: profile.id,
              username: profile.username,
              email: profile.email,
              age: profile.age,
              createdAt: profile.created_at
            });
          }, 1000);
        }
      } else {
        // Signup
        if (!usernameAvailable && !skipUsernameCheck) {
          setError('Username is already taken');
          setLoading(false);
          return;
        }

        if (parseInt(age) < 13) {
          setError('You must be at least 13 years old to use Teen AI');
          setLoading(false);
          return;
        }

        // Create user account with better error handling
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username: username.toLowerCase(),
              age: parseInt(age)
            }
          }
        });

        if (error) {
          // Better error messages for signup
          if (error.message.includes('User already registered')) {
            setError('An account with this email already exists. Please sign in instead.');
          } else if (error.message.includes('Password should be at least 6 characters')) {
            setError('Password must be at least 6 characters long.');
          } else if (error.message.includes('security purposes')) {
            setError('Too many signup attempts. Please wait a moment and try again.');
          } else {
            setError(error.message);
          }
          return;
        }

        // Create user profile
        const { error: profileError } = await supabase
          .from(TABLES.USERS)
          .insert([
            {
              id: data.user.id,
              username: username.toLowerCase(),
              email,
              age: parseInt(age),
              created_at: new Date().toISOString()
            }
          ]);

        if (profileError) {
          console.error('Profile creation error:', profileError);
          // Even if profile creation fails, we can still proceed
        }

        setSuccess('Account created successfully! Welcome to Teen AI! 🎉');
        
        // Auto-login after successful signup
        setTimeout(() => {
          onAuthSuccess({
            id: data.user.id,
            username: username.toLowerCase(),
            email,
            age: parseInt(age),
            createdAt: new Date().toISOString()
          });
        }, 1500);
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setUsername('');
    setPassword('');
    setEmail('');
    setAge('');
    setUsernameAvailable(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🚪</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Teen AI</h1>
          <p className="text-gray-600">Your Digital Memory Locker</p>
        </div>

        {/* Auth Form */}
        <motion.div
          key={isLogin ? 'login' : 'signup'}
          initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200"
        >
          <h2 className="text-2xl font-semibold text-center mb-6">
            {isLogin ? 'Welcome Back!' : 'Create Your Account'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username (only for signup) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                      usernameAvailable === false ? 'border-red-300 focus:ring-red-500' :
                      usernameAvailable === true ? 'border-green-300 focus:ring-green-500' :
                      'border-gray-300'
                    }`}
                    placeholder="Choose a unique username"
                    required
                    minLength={3}
                  />
                  {usernameAvailable === true && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500">
                      ✓
                    </div>
                  )}
                  {usernameAvailable === false && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500">
                      ✗
                    </div>
                  )}
                  {usernameAvailable === null && username.length >= 3 && !skipUsernameCheck && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                    </div>
                  )}
                </div>
                
                {/* Skip username check option */}
                <div className="flex items-center mt-2">
                  <input
                    type="checkbox"
                    id="skipUsernameCheck"
                    checked={skipUsernameCheck}
                    onChange={(e) => setSkipUsernameCheck(e.target.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="skipUsernameCheck" className="text-sm text-gray-600">
                    Skip username availability check (faster signup)
                  </label>
                </div>
                
                {username.length >= 3 && !skipUsernameCheck && (
                  <p className={`text-sm mt-1 ${
                    usernameAvailable === true ? 'text-green-600' :
                    usernameAvailable === false ? 'text-red-600' :
                    'text-blue-600'
                  }`}>
                    {usernameAvailable === true ? '✓ Username is available!' :
                     usernameAvailable === false ? '✗ Username is already taken' :
                     '🔍 Checking availability...'}
                  </p>
                )}
                
                {skipUsernameCheck && (
                  <p className="text-sm mt-1 text-amber-600">
                    ⚡ Username check skipped - faster signup enabled
                  </p>
                )}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="your.email@example.com"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>

            {/* Age (only for signup) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="13"
                  required
                  min="13"
                  max="19"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Teen AI is designed for ages 13-19
                </p>
              </div>
            )}

            {/* Error/Success Messages */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm"
                >
                  <div className="flex items-center justify-between">
                    <span>{error}</span>
                    {error.includes('Too many signup attempts') && (
                      <button
                        onClick={() => {
                          setError('');
                          setRetryCount(prev => prev + 1);
                        }}
                        className="ml-2 px-3 py-1 bg-red-100 hover:bg-red-200 rounded-lg text-red-700 text-xs transition-colors"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm"
                >
                  {success}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || (!isLogin && !usernameAvailable && !skipUsernameCheck)}
              className={`w-full py-3 px-4 rounded-xl font-medium text-white transition-colors ${
                loading || (!isLogin && !usernameAvailable && !skipUsernameCheck)
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {isLogin ? 'Signing in...' : 'Creating account...'}
                </div>
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          {/* Toggle Mode */}
          <div className="mt-6 text-center">
            <button
              onClick={toggleMode}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              {isLogin 
                ? "Don't have an account? Sign up" 
                : "Already have an account? Sign in"
              }
            </button>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </motion.div>
    </div>
  );
}
