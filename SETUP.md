# Teen AI Setup Guide 🚀

This guide will walk you through setting up the Teen AI app with Supabase backend.

## 📋 Prerequisites

- Node.js 16+ installed
- npm or yarn package manager
- Supabase account (free tier available)
- Git installed

## 🗄️ Step 1: Supabase Setup

### 1.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login with your GitHub account
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - **Name**: `teen-ai` (or any name you prefer)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose closest to your users
6. Click "Create new project"
7. Wait for project to be created (2-3 minutes)

### 1.2 Get Your Credentials
1. In your project dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **Anon Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 1.3 Set Up Database Tables
1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the entire content of `database-setup.sql`
3. Paste it in the SQL editor
4. Click **Run** to execute the script
5. You should see: `"Teen AI database setup completed successfully!"`

## 🔧 Step 2: Local Development Setup

### 2.1 Clone and Install
```bash
# Clone the repository
git clone https://github.com/tanishbala-thecursorguy/MEMOTEEN-AI.git
cd MEMOTEEN-AI

# Install dependencies
npm install
```

### 2.2 Configure Supabase
1. Open `src/utils/supabase.js`
2. Replace the placeholder values with your actual credentials:

```javascript
const supabaseUrl = 'https://your-actual-project-id.supabase.co'
const supabaseAnonKey = 'your-actual-anon-key-here'
```

### 2.3 Environment Variables (Optional)
Create a `.env.local` file in the root directory:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 🚀 Step 3: Run the App

### 3.1 Start Development Server
```bash
npm run dev
```

### 3.2 Open in Browser
Navigate to [http://localhost:5173](http://localhost:5173)

## 🎬 What You'll See

1. **Entrance Animation**: Beautiful doors opening animation
2. **Authentication Screen**: Login/Signup form
3. **Main App**: Your Teen AI memory locker

## 🔐 Testing the Authentication

### Create a Test Account
1. Click "Don't have an account? Sign up"
2. Enter a unique username (e.g., `testuser123`)
3. Enter your email
4. Choose a password (min 6 characters)
5. Enter your age (13-19)
6. Click "Create Account"

### Login
1. Enter your email and password
2. Click "Sign In"
3. You should be redirected to the main app

## 🗄️ Database Verification

### Check Tables Created
1. Go to **Table Editor** in Supabase
2. You should see:
   - `users` table
   - `memories` table
   - `backups` table

### Check RLS Policies
1. Go to **Authentication** → **Policies**
2. Verify RLS is enabled on all tables
3. Check that policies are created for each table

## 🐛 Troubleshooting

### Common Issues

#### 1. "Invalid API key" Error
- Verify your anon key is correct
- Check that you copied the entire key
- Ensure your project is active

#### 2. "Table doesn't exist" Error
- Run the database setup script again
- Check the SQL editor for any error messages
- Verify table names match exactly

#### 3. Authentication Not Working
- Check browser console for errors
- Verify RLS policies are created
- Ensure user table has correct structure

#### 4. Build Errors
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node --version  # Should be 16+
```

### Debug Mode
Add this to your browser console to see detailed logs:
```javascript
localStorage.setItem('debug', 'true')
```

## 📱 Testing Features

### 1. Add a Memory
1. Click "Add" tab
2. Fill in title and text
3. Add tags
4. Submit
5. Check your timeline

### 2. Test Favorites
1. Click the star icon on any memory
2. Go to "Favorites" tab
3. Verify it appears there

### 3. Test AI Friend
1. Go to "AI Friend" tab
2. Type a message
3. Check for AI response

### 4. Test Backup System
1. Delete a memory
2. Go to "Deleted" tab
3. Restore the memory

## 🚀 Production Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Environment Variables in Production
Set these in your hosting platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 🔒 Security Notes

- **Never commit** your Supabase keys to Git
- **Enable 2FA** on your Supabase account
- **Regular backups** of your database
- **Monitor usage** in Supabase dashboard

## 📞 Support

If you encounter issues:
1. Check the browser console for errors
2. Verify Supabase project status
3. Check database table structure
4. Create an issue on GitHub

## 🎉 Success!

Once everything is working:
- You'll see the beautiful entrance animation
- Users can create accounts with unique usernames
- All data is stored securely in Supabase
- The app is ready for production use!

---

**Need help?** Check the main README.md or create an issue on GitHub!
