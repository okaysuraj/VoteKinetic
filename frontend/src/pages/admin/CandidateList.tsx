import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CandidateList: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const candidates = [
    {
      id: 'CAN-8492',
      name: 'Sarah Jenkins',
      party: 'Democratic Party',
      status: 'Verified',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
    },
    {
      id: 'CAN-9011',
      name: 'Marcus Thorne',
      party: 'Independent',
      status: 'Verified',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
    },
    {
      id: 'CAN-9234',
      name: 'Elena Vance',
      party: 'Independent Alliance',
      status: 'Verified',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOkU0Narv568KH78RaXjwU6-UmtnNxXofUX3UymoBbGujBGlLhO2y4RuV_ap9ZThsen1CXgUyILhJclLgefSgpQSnRr50kdM6MkPTGTZyQ6miZ_mSMpBXkGV3MlzusnPigRhs4PtROkq6DuXm_Hfiic2CKQ303IgbjjCpPKLrbxV_I7JnUVHsZNVzgzYbtaV4poNPD5DZ55ONwzccdVs_8QwlSQna6qGrTVSSeyF-Ry_CdEGml-F97Fg'
    }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Candidate Registry</h1>
            <p className="text-xs text-on-surface-variant">Manage candidates for Ballot ID: #{id || 'REF-24-001'}</p>
          </div>
          <button 
            onClick={() => navigate(`/admin/elections/${id || '1'}/add-candidate`)}
            className="w-full sm:w-auto px-4 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary flex items-center justify-center gap-2 shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            <span>Add Candidate</span>
          </button>
        </div>

        {/* Candidate List Cards */}
        <div className="space-y-3">
          {candidates.map((c) => (
            <div 
              key={c.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm hover:border-primary transition-all cursor-pointer"
              onClick={() => navigate(`/admin/elections/${id || '1'}/candidate/${c.id}`)}
            >
              <div className="flex items-center gap-3">
                <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-lg object-cover border border-outline-variant" />
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-primary">{c.name}</h3>
                  <p className="text-[11px] text-on-surface-variant">{c.party}</p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#166534] text-[10px] font-bold uppercase tracking-wider">
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
