import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/client';

export const VoterRegistry = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState('All');
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [voterToBlock, setVoterToBlock] = useState<{name: string, id: string} | null>(null);
  
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const filters = ['All', 'Verified', 'Pending', 'Blocked'];

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        if (!user) return;
        const data = await adminApi.getUsers(user);
        setUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [user]);

  const handleBlockConfirm = async () => {
    if (!voterToBlock || !user) return;
    try {
      await adminApi.blockVoter(user, voterToBlock.id, 'Admin manually blocked user');
      setUsers(users.map(u => u.id === voterToBlock.id ? { ...u, isActive: false } : u));
      setShowBlockModal(false);
    } catch (err) {
      console.error(err);
      alert('Failed to block user');
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = u.email.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (u.displayName || '').toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesFilter = true;
      if (activeFilter === 'Verified') matchesFilter = u.emailVerified;
      if (activeFilter === 'Pending') matchesFilter = !u.emailVerified;
      if (activeFilter === 'Blocked') matchesFilter = !u.isActive;
      
      return matchesSearch && matchesFilter;
    });
  }, [users, searchQuery, activeFilter]);

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20 md:pb-0">
      <header className="bg-surface border-b border-outline-variant sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined text-primary">arrow_back</span>
            <span className="font-headline-md text-primary font-bold tracking-tight hidden md:block">VOTEKINETIC Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest hidden md:block">Admin Portal</span>
            <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-sm">person</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1000px] mx-auto w-full px-4 md:px-8 py-8 flex-grow">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-primary mb-2">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>how_to_reg</span>
              <span className="font-bold text-xs uppercase tracking-wider">Access Control</span>
            </div>
            <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-2">Voter Registry</h1>
            <p className="text-on-surface-variant text-sm max-w-xl">
              Manage cryptographic identities and election access for registered citizens.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="h-10 px-4 border border-outline-variant text-on-surface-variant font-bold rounded-lg hover:bg-surface-container-high transition-colors flex items-center gap-2" onClick={() => navigate('/admin/voters/import')}>
              <span className="material-symbols-outlined text-[18px]">file_upload</span>
              Import
            </button>
            <button className="h-10 px-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-sm flex items-center gap-2" onClick={() => navigate('/admin/voters/new')}>
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              Manual Add
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant group-focus-within:text-primary transition-colors">search</span>
            <input 
              type="text" 
              placeholder="Search by Name, Email, or Voter ID (VID)..." 
              className="w-full h-12 pl-12 pr-4 bg-surface border border-outline-variant rounded-xl focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none font-medium text-sm"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button 
                key={filter}
                className={`h-9 px-4 rounded-full text-xs font-bold transition-all border ${activeFilter === filter ? 'bg-secondary/10 text-secondary border-secondary' : 'bg-surface border-outline-variant text-on-surface-variant hover:bg-surface-container-high'}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* List Section */}
        <section className="flex flex-col gap-3">
          {loading ? (
            <div className="text-center p-8 text-on-surface-variant">Loading voters...</div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center p-8 text-on-surface-variant">No voters found.</div>
          ) : (
            filteredUsers.map((u) => {
              const initial = u.displayName ? u.displayName.substring(0, 2).toUpperCase() : u.email.substring(0, 2).toUpperCase();
              return (
                <div key={u.id} className="flex items-center justify-between p-4 bg-surface border border-outline-variant rounded-xl hover:shadow-sm transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-surface-variant text-on-surface-variant border border-outline-variant flex items-center justify-center font-bold text-lg">{initial}</div>
                    <div>
                      <h3 className="font-bold text-on-surface text-sm">{u.displayName || 'Unknown'}</h3>
                      <p className="text-xs text-on-surface-variant">{u.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {!u.isActive ? (
                      <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 bg-[#fef2f2] text-[#b91c1c] rounded-md text-[10px] font-bold uppercase tracking-wider border border-[#fecaca]">
                        <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>block</span>
                        Blocked
                      </span>
                    ) : u.emailVerified ? (
                      <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 bg-[#f0fdf4] text-[#15803d] rounded-md text-[10px] font-bold uppercase tracking-wider border border-[#bbf7d0]">
                        <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        Verified
                      </span>
                    ) : (
                      <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 bg-[#fffbeb] text-[#b45309] rounded-md text-[10px] font-bold uppercase tracking-wider border border-[#fde68a]">
                        <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>pending</span>
                        Pending
                      </span>
                    )}
                    
                    {u.isActive && (
                      <button 
                        className="w-8 h-8 rounded-full hover:bg-surface-container-high flex items-center justify-center transition-colors text-on-surface-variant" 
                        onClick={() => { setVoterToBlock({name: u.displayName || u.email, id: u.id}); setShowBlockModal(true); }}
                      >
                        <span className="material-symbols-outlined text-[20px]">block</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </section>

        {/* Pagination */}
        <nav className="mt-8 flex items-center justify-between py-4 border-t border-outline-variant">
          <p className="text-xs text-on-surface-variant font-medium">Showing 1 to 5 of 1,284 voters</p>
          <div className="flex gap-2">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary text-white font-bold text-sm">1</button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors text-sm font-medium">2</button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors text-sm font-medium">3</button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </nav>
      </main>

      {/* Block Voter Modal */}
      {showBlockModal && voterToBlock && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-surface/80 backdrop-blur-sm" onClick={() => setShowBlockModal(false)}></div>
          <div className="relative bg-surface-container-lowest w-full max-w-[500px] rounded-xl shadow-2xl border border-outline-variant overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#fef2f2] rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[#ef4444] text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">Confirm Access Restriction</h3>
              <p className="text-on-surface-variant mb-8 max-w-[380px] text-sm leading-relaxed">
                Are you sure you want to block <strong>{voterToBlock.name}</strong>? This will immediately revoke their active session and invalidate their voting token for current elections.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <button 
                  className="flex-1 h-12 border border-outline-variant font-bold text-on-surface hover:bg-surface-container-low transition-colors rounded-lg"
                  onClick={() => setShowBlockModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="flex-1 h-12 bg-error text-white font-bold hover:bg-error/90 active:scale-95 transition-all rounded-lg shadow-sm"
                  onClick={handleBlockConfirm}
                >
                  Confirm Block
                </button>
              </div>
            </div>
            <div className="bg-surface-container-low px-8 py-4 flex items-center justify-center gap-2 border-t border-outline-variant">
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">lock</span>
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Action will be logged in the immutable audit trail</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
