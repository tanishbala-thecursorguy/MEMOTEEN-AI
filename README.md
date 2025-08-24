# Teen AI - Digital Memory Locker 🚪✨

A beautiful, secure digital time capsule app designed specifically for teenagers (ages 13-19) to capture and preserve their memories, thoughts, and experiences. The app automatically locks at age 20, creating a unique digital keepsake.

## ✨ Features

### 🎬 **Entrance Animation**
- Stunning video-like animation with doors opening
- Smooth transitions and particle effects
- Professional-grade animations using Framer Motion

### 🔐 **Complete Authentication System**
- **Supabase Integration**: Secure user management with real-time database
- **Unique Username Validation**: Real-time availability checking
- **Email & Password**: Secure login/signup system
- **Age Verification**: Ensures users are 13-19 years old
- **Session Management**: Persistent login with automatic session restoration

### 📱 **Core App Features**
- **Memory Timeline**: Chronological view of all your memories
- **Add Memories**: Rich text editor with tags and media support
- **Favorites System**: Golden bookmarks for special memories
- **Book Builder**: Create beautiful memory books with themes
- **AI Friend**: Interactive AI companion for meaningful conversations
- **Backup & Restore**: Never lose your precious memories
- **Settings & Profile**: Customize your experience

### 🎨 **Beautiful UI/UX**
- Modern, responsive design with Tailwind CSS
- Smooth animations and transitions
- Mobile-first approach
- Beautiful gradients and visual effects

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Supabase account (free tier available)

### 1. Clone the Repository
```bash
git clone https://github.com/tanishbala-thecursorguy/MEMOTEEN-AI.git
cd MEMOTEEN-AI
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Supabase Setup

#### Create a new Supabase project:
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and anon key

#### Set up your database tables:

**Users Table:**
```sql
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  age INTEGER NOT NULL CHECK (age >= 13 AND age <= 19),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);
```

**Memories Table:**
```sql
CREATE TABLE memories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT,
  text TEXT,
  tags TEXT[],
  favorite BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own memories" ON memories
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own memories" ON memories
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own memories" ON memories
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own memories" ON memories
  FOR DELETE USING (auth.uid() = user_id);
```

**Backups Table:**
```sql
CREATE TABLE backups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  memory_data JSONB NOT NULL,
  deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE backups ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own backups" ON backups
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own backups" ON backups
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own backups" ON backups
  FOR DELETE USING (auth.uid() = user_id);
```

### 4. Environment Configuration
Create a `.env.local` file in the root directory:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Update Supabase Configuration
Edit `src/utils/supabase.js` with your actual Supabase credentials:
```javascript
const supabaseUrl = 'https://your-project.supabase.co'
const supabaseAnonKey = 'your-anon-key-here'
```

### 6. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── EntranceAnimation.jsx    # 🎬 Video animation entrance
│   ├── AuthSystem.jsx          # 🔐 Login/signup system
│   ├── Onboarding.jsx          # 📝 User onboarding
│   ├── TimelineView.jsx        # 📅 Memory timeline
│   ├── AddMemory.jsx           # ➕ Add new memories
│   ├── FavoritesView.jsx       # ⭐ Favorite memories
│   ├── BookBuilder.jsx         # 📖 Memory book creator
│   ├── AIFriend.jsx            # 🤖 AI companion
│   ├── Settings.jsx            # ⚙️ App settings
│   ├── ProfileCard.jsx         # 👤 User profile
│   ├── LockerStatus.jsx        # 🔒 Age-based restrictions
│   ├── TipsCard.jsx            # 💡 Helpful tips
│   ├── BackupManager.jsx       # 💾 Memory backup system
│   └── Icon.jsx                # 🎨 Icon components
├── utils/
│   ├── supabase.js             # 🔌 Supabase configuration
│   └── helpers.js              # 🛠️ Utility functions
├── App.jsx                     # 🎯 Main application
└── main.jsx                    # 🚀 App entry point
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Key Technologies

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **State Management**: React Hooks
- **Routing**: React Router DOM
- **Build Tool**: Vite

## 🔒 Security Features

- **Row Level Security (RLS)** on all database tables
- **User authentication** with Supabase Auth
- **Age verification** (13-19 years only)
- **Secure password handling**
- **Session management**
- **Data isolation** between users

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Adaptive layouts

## 🎨 Customization

The app supports multiple themes and customization options:
- Color schemes
- Layout preferences
- Notification settings
- Privacy controls

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Manual Deployment
```bash
npm run build
# Upload dist/ folder to your web server
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with ❤️ for teenagers worldwide
- Inspired by the concept of digital time capsules
- Powered by modern web technologies
- Special thanks to the Supabase team for amazing backend services

## 📞 Support

If you have any questions or need help:
- Create an issue on GitHub
- Check the documentation
- Join our community discussions

---

**Teen AI** - Where memories become digital treasures 🚪✨
