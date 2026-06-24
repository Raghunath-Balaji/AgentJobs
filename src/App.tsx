import React, { useState } from 'react';
import { 
  FileText, 
  Bot, 
  Wrench, 
  User, 
  LogOut 
} from 'lucide-react';
import './index.css';

type Tab = 'superresume' | 'agent' | 'skillset' | 'userprofile';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [activeTab, setActiveTab] = useState<Tab>('superresume');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    setActiveTab('superresume');
  };

  if (!isAuthenticated) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <div className="auth-header">
            <Bot size={32} color="var(--accent-color)" style={{ marginBottom: '16px' }} />
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Sign in to access your dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label className="label">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="input"
                placeholder="Enter username"
                required
              />
            </div>
            <div className="form-group">
              <label className="label">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="input"
                placeholder="Enter password"
                required
              />
            </div>
            <button type="submit" className="primary-button">
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'superresume', label: 'SuperResume', icon: FileText },
    { id: 'agent', label: 'Agent Screen', icon: Bot },
    { id: 'skillset', label: 'Skillset', icon: Wrench },
    { id: 'userprofile', label: 'UserProfile', icon: User },
  ];

  return (
    <div className="app-container">
      <nav className="sidebar">
        <div className="sidebar-header">
          <Bot size={28} color="var(--accent-color)" />
          <span className="sidebar-title">Nexus</span>
        </div>
        
        <div className="nav-list">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon 
                  size={20} 
                  color={isActive ? "var(--accent-color)" : "var(--text-muted)"}
                  style={{
                    fill: isActive ? "var(--accent-color)" : "none",
                    fillOpacity: 0.15
                  }}
                />
                <span className="nav-label">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="main-content">
        <header className="header">
          <h2 className="page-title">
            {tabs.find(t => t.id === activeTab)?.label}
          </h2>
        </header>
        
        <div className="content-area">
          {activeTab === 'superresume' && (
            <div className="card">
              <h3 className="card-title">SuperResume Overview</h3>
              <p className="card-text">Manage and analyze your professional experience. Your customized resume dashboard.</p>
            </div>
          )}

          {activeTab === 'agent' && (
            <div className="card">
              <h3 className="card-title">Active Agents</h3>
              <p className="card-text">Monitor and configure your autonomous assistants. See their current active tasks and history.</p>
            </div>
          )}

          {activeTab === 'skillset' && (
            <div className="card">
              <h3 className="card-title">Skill Matrix</h3>
              <p className="card-text">Track your technical proficiencies, recent learning activities, and endorsements.</p>
            </div>
          )}

          {activeTab === 'userprofile' && (
            <div className="card">
              <div className="profile-header">
                <div className="avatar-placeholder">
                  <User size={32} color="var(--accent-color)" />
                </div>
                <div>
                  <h3 className="profile-name">{username}</h3>
                  <p className="profile-role">User</p>
                </div>
              </div>
              
              <div className="profile-details">
                <div className="detail-row">
                  <span className="detail-label">Username</span>
                  <span className="detail-value">{username}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Password</span>
                  <span className="detail-value">{password}</span>
                </div>
              </div>

              <button onClick={handleLogout} className="danger-button">
                <LogOut size={18} />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
