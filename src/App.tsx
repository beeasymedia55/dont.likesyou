import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PostModal } from './components/PostModal';
import { AdminLayout } from './components/AdminLayout';
import { HomeView } from './views/HomeView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { UserManagementView } from './views/UserManagementView';
import { AnalyticsView } from './views/AnalyticsView';
import { MediaLibraryView } from './views/MediaLibraryView';
import { SettingsView } from './views/SettingsView';
import { ContentCalendarView } from './views/ContentCalendarView';
import { BillingView, SecurityView, SubscribersView } from './views/ExtraAdminViews';
import { Profile } from './views/ProfileView';
import { ChatView } from './views/ChatView';
import { MediaWallView } from './views/MediaWallView';
import { MediaWallAdminView } from './views/MediaWallAdminView';
import { Article, User, Role, MediaItem } from './types';
import { useToast } from './context/ToastContext';
import { Edit2, Trash2 } from 'lucide-react';

const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'm-1',
    type: 'youtube',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    title: 'Never Gonna Give You Up',
    description: 'The ultimate classic that never gets old. A masterpiece of digital culture.',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085'
  },
  {
    id: 'm-2',
    type: 'spotify',
    url: 'https://open.spotify.com/track/4cOdzhRmdnyqyI3oHpArTB',
    title: 'Lofi Girl - Study Session',
    description: 'Perfect beats for coding and designing. Stay focused with this curated playlist.',
    thumbnail: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81'
  },
  {
    id: 'm-3',
    type: 'instagram',
    url: 'https://www.instagram.com/p/C-X-X-X/',
    title: 'Modern Architecture Design',
    description: 'Visual inspiration for minimalist interfaces. How physical space influences digital design.',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e92766'
  }
];

const INITIAL_ARTICLES: Article[] = [
  {
    id: '1',
    category: 'Design',
    title: '10 Principles of Effective Minimalist UI Design',
    excerpt: 'Less is more. Discover how to create impactful interfaces by removing the unnecessary and focusing on user intent.',
    author: 'Sarah Jenkins',
    date: 'Mar 10, 2024',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    category: 'Development',
    title: 'Mastering React Server Components for Performance',
    excerpt: 'Dive deep into the architecture of RSCs and learn how they can significantly reduce bundle sizes and improve TTI.',
    author: 'Marcus Chen',
    date: 'Mar 8, 2024',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
    avatar: 'https://i.pravatar.cc/150?u=marcus'
  },
  {
    id: '3',
    category: 'Business',
    title: 'How Remote Work is Reshaping Tech Company Culture',
    excerpt: 'The transition to distributed teams is more than just a logistical shift; it is a fundamental change in how we collaborate.',
    author: 'Elena Rodriguez',
    date: 'Mar 5, 2024',
    image: 'https://images.unsplash.com/photo-1522071823991-b1ae5e6a3048?auto=format&fit=crop&q=80&w=800',
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];

const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Alex Rivera', email: 'alex@dont-likesyou.org', role: 'ADMIN', avatar: 'https://i.pravatar.cc/150?u=alex' },
  { id: 'u2', name: 'Sarah Jenkins', email: 'sarah@dont-likesyou.org', role: 'EDITOR', avatar: 'https://i.pravatar.cc/150?u=sarah' },
  { id: 'u3', name: 'Marcus Chen', email: 'marcus@dont-likesyou.org', role: 'AUTHOR', avatar: 'https://i.pravatar.cc/150?u=marcus' },
];

function AppContent() {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(INITIAL_MEDIA);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { showToast } = useToast();

  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    const savedArticles = localStorage.getItem('dlo_articles_v1');
    if (savedArticles) setArticles(JSON.parse(savedArticles));

    const savedMedia = localStorage.getItem('dlo_media_items');
    if (savedMedia) setMediaItems(JSON.parse(savedMedia));
    
    const savedUser = localStorage.getItem('dlo_current_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    localStorage.setItem('dlo_media_items', JSON.stringify(mediaItems));
  }, [mediaItems]);

  useEffect(() => {
    localStorage.setItem('dlo_articles_v1', JSON.stringify(articles));
  }, [articles]);

  const handleLogin = (username?: string) => {
    if (!username) {
      setCurrentUser(INITIAL_USERS[0]);
      localStorage.setItem('dlo_current_user', JSON.stringify(INITIAL_USERS[0]));
      showToast('Logged in as ' + INITIAL_USERS[0].name, 'success');
      return;
    }

    // Try to find user by name or email
    const user = users.find(u => 
      u.name.toLowerCase().includes(username.toLowerCase()) || 
      u.email.toLowerCase().includes(username.toLowerCase())
    );

    if (user) {
      setCurrentUser(user);
      localStorage.setItem('dlo_current_user', JSON.stringify(user));
      showToast('Welcome back, ' + user.name, 'success');
    } else {
      // Create a dummy reader user if not found for demo purposes
      const newUser: User = {
        id: 'u-guest',
        name: username || 'Guest',
        email: `${username || 'guest'}@example.com`,
        role: 'READER',
        avatar: `https://i.pravatar.cc/150?u=${username || 'guest'}`
      };
      setCurrentUser(newUser);
      localStorage.setItem('dlo_current_user', JSON.stringify(newUser));
      showToast('Guest session started', 'info');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('dlo_current_user');
    showToast('Successfully logged out', 'info');
  };

  const handleDeletePost = (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setArticles(prev => prev.filter(a => a.id !== id));
      showToast('Article deleted', 'error');
    }
  };

  const handleUpdateProfile = (data: any) => {
    if (currentUser) {
      const updated = { ...currentUser, ...data };
      setCurrentUser(updated);
      setUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
      localStorage.setItem('dlo_current_user', JSON.stringify(updated));
    }
  };

  const handleUpdateUserRole = (userId: string, newRole: Role) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Delete this user?')) {
      setUsers(prev => prev.filter(u => u.id !== userId));
      showToast('User removed', 'error');
    }
  };

  const handleAddUser = () => {
    const name = prompt('Enter user name:');
    if (name) {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email: `${name.toLowerCase().replace(' ', '.')}@dont-likesyou.org`,
        role: 'AUTHOR',
        avatar: `https://i.pravatar.cc/150?u=${name}`
      };
      setUsers(prev => [...prev, newUser]);
      showToast(`User ${name} added successfully`, 'success');
    }
  };

  const handleAddMedia = (item: Omit<MediaItem, 'id'>) => {
    const newItem: MediaItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      type: item.url.includes('youtube') ? 'youtube' : 'other' // Type detection is also handled in view
    };
    setMediaItems(prev => [newItem, ...prev]);
    showToast('Media added to wall!', 'success');
  };

  const handleDeleteMedia = (id: string) => {
    if (confirm('Remove this from media wall?')) {
      setMediaItems(prev => prev.filter(m => m.id !== id));
      showToast('Media removed', 'error');
    }
  };

  const handleModalSubmit = (data: Omit<Article, 'id' | 'date' | 'avatar'> & { id?: string }) => {
    if (data.id) {
      setArticles(prev => prev.map(a => a.id === data.id ? { ...a, ...data } as Article : a));
      showToast('Article updated successfully', 'success');
    } else {
      const newPost: Article = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        avatar: currentUser?.avatar || `https://i.pravatar.cc/150?u=${data.author}`,
      };
      setArticles(prev => [newPost, ...prev]);
      showToast('New article published!', 'success');
    }
  };

  const filteredArticles = articles.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      {!isAdminRoute && <Header user={currentUser} />}
      
      <Routes>
        <Route path="/" element={
          <HomeView 
            articles={filteredArticles}
            currentUser={currentUser}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onLogin={handleLogin}
            onLogout={handleLogout}
            onAddPost={() => { setEditingPost(null); setIsModalOpen(true); }}
            onEditPost={(a) => { setEditingPost(a); setIsModalOpen(true); }}
            onDeletePost={handleDeletePost}
          />
        } />

        <Route path="/admin/*" element={
          currentUser ? (
            <AdminLayout user={currentUser} onLogout={handleLogout}>
              <Routes>
                <Route index element={
                  <AdminDashboardView 
                    articles={articles} 
                    onAdd={() => { setEditingPost(null); setIsModalOpen(true); }}
                    onEditPost={(a) => { setEditingPost(a); setIsModalOpen(true); }}
                    onDeletePost={handleDeletePost}
                  />
                } />
                <Route path="posts" element={
                  <div className="space-y-8 animate-in fade-in duration-500">
                    <div className="flex items-center justify-between">
                      <div>
                        <h1 className="text-3xl font-black text-gray-900">Article Control</h1>
                        <p className="mt-1 text-sm text-gray-500">Manage all published articles on the platform.</p>
                      </div>
                      <button 
                        onClick={() => { setEditingPost(null); setIsModalOpen(true); }}
                        className="btn-hover flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg"
                      >
                        Create Post
                      </button>
                    </div>
                    <div className="rounded-[2rem] bg-white border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden">
                       <table className="w-full text-left">
                        <thead>
                          <tr className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                            <th className="px-8 py-6">Article</th>
                            <th className="px-8 py-6">Author</th>
                            <th className="px-8 py-6">Status</th>
                            <th className="px-8 py-6 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {articles.map((article) => (
                            <tr key={article.id} className="group hover:bg-emerald-50/30 transition-colors">
                              <td className="px-8 py-5">
                                <div className="flex items-center gap-4">
                                  <img src={article.image} className="h-10 w-10 rounded-xl object-cover" alt="" />
                                  <span className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">{article.title}</span>
                                </div>
                              </td>
                              <td className="px-8 py-5">
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                   <img src={article.avatar} className="h-6 w-6 rounded-full" alt="" />
                                   {article.author}
                                </div>
                              </td>
                              <td className="px-8 py-5">
                                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-600 border border-emerald-100">Live</span>
                              </td>
                              <td className="px-8 py-5 text-right">
                                <div className="flex justify-end gap-2">
                                  <button onClick={() => { setEditingPost(article); setIsModalOpen(true); }} className="p-2 text-gray-400 hover:text-emerald-600"><Edit2 className="h-4 w-4" /></button>
                                  <button onClick={() => handleDeletePost(article.id)} className="p-2 text-gray-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                } />
                <Route path="users" element={
                  currentUser?.role === 'ADMIN' ? (
                    <UserManagementView 
                      users={users} 
                      onUpdateRole={handleUpdateUserRole}
                      onDeleteUser={handleDeleteUser}
                      onAddUser={handleAddUser}
                    />
                  ) : <Navigate to="/admin" />
                } />
                <Route path="analytics" element={<AnalyticsView />} />
                <Route path="calendar" element={<ContentCalendarView />} />
                <Route path="media-wall" element={
                  <MediaWallAdminView 
                    items={mediaItems} 
                    onAdd={handleAddMedia} 
                    onDelete={handleDeleteMedia} 
                  />
                } />
                <Route path="media" element={<MediaLibraryView />} />
                <Route path="settings" element={<SettingsView />} />
                <Route path="billing" element={<BillingView />} />
                <Route path="security" element={<SecurityView />} />
                <Route path="subscribers" element={<SubscribersView />} />
              </Routes>
            </AdminLayout>
          ) : <Navigate to="/" />
        } />

        <Route path="/profile" element={
          currentUser ? (
            <div className="py-20 px-4">
               <Profile user={currentUser} onUpdate={handleUpdateProfile} />
            </div>
          ) : <Navigate to="/" />
        } />

        <Route path="/chat" element={
          currentUser ? (
            <div className="py-20 px-4 bg-slate-50 min-h-screen">
               <ChatView currentUser={currentUser} />
            </div>
          ) : <Navigate to="/" />
        } />

        <Route path="/media" element={<MediaWallView items={mediaItems} />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {!isAdminRoute && <Footer />}

      <PostModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        editPost={editingPost}
      />
    </div>
  );
}

export function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
