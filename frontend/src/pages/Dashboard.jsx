import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../utils/api';
import { LogOut, User, Code, GitCommit, TrendingUp, Sparkles } from 'lucide-react';

export default function Dashboard({ setAuth }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await authAPI.getProfile();
      setUser(response.data);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setAuth(false);
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <Sparkles className="w-10 h-10 text-purple-400" />
            <h1 className="text-4xl font-bold text-white">ITEXGITI</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user?.full_name || user?.username}! 👋
          </h2>
          <p className="text-gray-300 text-lg">
            Ready to continue your learning journey?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <GitCommit className="w-8 h-8 text-blue-400" />
              <span className="text-gray-300 text-lg">Total Commits</span>
            </div>
            <div className="text-4xl font-bold text-white">{user?.total_commits}</div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <Code className="w-8 h-8 text-green-400" />
              <span className="text-gray-300 text-lg">Projects</span>
            </div>
            <div className="text-4xl font-bold text-white">{user?.total_projects}</div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="w-8 h-8 text-purple-400" />
              <span className="text-gray-300 text-lg">Learning Streak</span>
            </div>
            <div className="text-4xl font-bold text-white">{user?.learning_streak} days</div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <User className="w-8 h-8 text-yellow-400" />
              <span className="text-gray-300 text-lg">Member Since</span>
            </div>
            <div className="text-lg font-bold text-white">
              {new Date(user?.created_at).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6">Your Skill Levels</h3>
          
          <div className="space-y-6">
            <SkillBar label="Python" level={user?.python_skill} color="blue" />
            <SkillBar label="React" level={user?.react_skill} color="cyan" />
            <SkillBar label="Backend" level={user?.backend_skill} color="green" />
            <SkillBar label="PostgreSQL" level={user?.postgresql_skill} color="purple" />
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 border border-purple-400">
          <h3 className="text-2xl font-bold text-white mb-4">🚀 Coming Soon</h3>
          <ul className="text-white/90 space-y-2">
            <li>✨ Project creation & Git integration</li>
            <li>🤖 AI code review & feedback</li>
            <li>📊 Advanced analytics & progress tracking</li>
            <li>🎯 Personalized learning roadmaps</li>
            <li>📝 Resume generation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function SkillBar({ label, level, color }) {
  const colors = {
    blue: 'bg-blue-500',
    cyan: 'bg-cyan-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-white font-semibold">{label}</span>
        <span className="text-gray-300">{level}/10</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-3">
        <div
          className={`${colors[color]} h-3 rounded-full transition-all duration-500`}
          style={{ width: `${(level / 10) * 100}%` }}
        />
      </div>
    </div>
  );
}
