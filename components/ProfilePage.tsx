import React, { useState } from 'react';
import { User } from 'lucide-react';

interface ProfilePageProps {
  profileImage: string | null;
  activeProjectsCount: number;
  savedDraftsCount: number;
}

type ProfileVisibility = {
  brandName: boolean;
  brandConcept: boolean;
  contactName: boolean;
  email: boolean;
  establishedYear: boolean;
  location: boolean;
  capital: boolean;
  entityType: boolean;
  website: boolean;
};

const ToggleSwitch: React.FC<{ field: keyof ProfileVisibility; label: string; isVisible: boolean; toggle: (field: keyof ProfileVisibility) => void }> = ({ field, label, isVisible, toggle }) => (
  <div className="flex items-center justify-between mb-4">
    <span className="text-sm font-semibold text-zinc-400">{label}を公開</span>
    <button
      onClick={() => toggle(field)}
      className="relative w-12 h-7 rounded-full transition-all duration-300"
      style={{
        background: isVisible
          ? 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)'
          : 'linear-gradient(135deg, #3a3a3a 0%, #2a2a2a 100%)',
        boxShadow: isVisible
          ? '0 2px 8px rgba(74, 144, 226, 0.4)'
          : '0 2px 8px rgba(0, 0, 0, 0.3)'
      }}
    >
      <div
        className="absolute top-1 w-5 h-5 bg-white rounded-full transition-all duration-300 shadow-lg"
        style={{
          left: isVisible ? '24px' : '4px'
        }}
      />
    </button>
  </div>
);

const ProfilePage: React.FC<ProfilePageProps> = ({ profileImage, activeProjectsCount, savedDraftsCount }) => {
  const [profileVisibility, setProfileVisibility] = useState<ProfileVisibility>({
    brandName: true, brandConcept: true, contactName: true, email: true,
    establishedYear: true, location: true, capital: true, entityType: true, website: true,
  });
  const [entityType, setEntityType] = useState<'corporation' | 'individual'>('corporation');

  const toggleVisibility = (field: keyof ProfileVisibility) => {
    setProfileVisibility(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const inputStyle = {
    background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
    border: '2px solid #3a3a3a',
    color: '#e0e0e0'
  };

  const selectStyle = {
    ...inputStyle,
    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e"), linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)`,
    backgroundPosition: `right 0.5rem center, 0 0`,
    backgroundRepeat: `no-repeat`,
    backgroundSize: `1.5em, 100%`,
  };

  const activeButtonStyle = {
    background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
    color: 'white',
    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
  };
  
  const inactiveButtonStyle = {
    background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
    border: '2px solid #3a3a3a',
    color: '#e0e0e0'
  };

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent flex items-center gap-3">
          <User size={32} />
          プロフィール
        </h2>
        <div className="space-y-6">
          <div 
            className="rounded-2xl p-6 border-2 border-zinc-800"
            style={{
              background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
            }}
          >
            <h3 className="text-xl font-bold text-zinc-200 mb-6">基本情報</h3>
            <div className="flex items-center gap-6 mb-6 pb-6 border-b border-zinc-800">
              <div className="relative">
                <div 
                  className="w-24 h-24 rounded-full flex items-center justify-center overflow-hidden border-4 border-zinc-700"
                  style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)', boxShadow: '0 4px 16px rgba(0, 0, 0, 0.6)' }}
                >
                  {profileImage ? <img src={profileImage} alt="Profile" className="w-full h-full object-cover" /> : <User size={40} className="text-zinc-400" />}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{ background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', boxShadow: '0 2px 8px rgba(74, 144, 226, 0.4)' }}>
                  <span className="text-white text-xs">📷</span>
                </button>
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-bold text-zinc-200 mb-1">プロフィール画像</h4>
                <p className="text-sm text-zinc-400">ブランドロゴまたは代表者の写真</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <ToggleSwitch field="entityType" label="事業形態" isVisible={profileVisibility.entityType} toggle={toggleVisibility} />
                <div className="flex gap-3">
                  <button
                    onClick={() => setEntityType('corporation')}
                    className="flex-1 px-4 py-3 rounded-xl font-semibold transition-all duration-300"
                    style={entityType === 'corporation' ? activeButtonStyle : inactiveButtonStyle}
                  >
                    法人
                  </button>
                  <button
                    onClick={() => setEntityType('individual')}
                    className="flex-1 px-4 py-3 rounded-xl font-semibold transition-all duration-300"
                    style={entityType === 'individual' ? activeButtonStyle : inactiveButtonStyle}
                  >
                    個人
                  </button>
                </div>
              </div>

              <div>
                <ToggleSwitch field="brandName" label="ブランド名" isVisible={profileVisibility.brandName} toggle={toggleVisibility} />
                <input type="text" placeholder="例: TOKYO APPAREL" defaultValue="TOKYO APPAREL" className="w-full px-4 py-3 rounded-xl transition-all duration-300"
                  style={inputStyle}/>
              </div>

              <div>
                <ToggleSwitch field="website" label="Webサイト" isVisible={profileVisibility.website} toggle={toggleVisibility} />
                <input type="url" placeholder="https://example.com" defaultValue="https://tokyoapparel.com" className="w-full px-4 py-3 rounded-xl transition-all duration-300"
                  style={inputStyle}/>
              </div>

              <div>
                <ToggleSwitch field="brandConcept" label="ブランドコンセプト" isVisible={profileVisibility.brandConcept} toggle={toggleVisibility} />
                <textarea
                  placeholder="ブランドの理念やコンセプトを入力"
                  defaultValue="サステナブルで高品質なアパレル製品を提供し、ファッション業界の未来を創造します。"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl transition-all duration-300 resize-none"
                  style={inputStyle}
                />
              </div>

              <div>
                <ToggleSwitch field="contactName" label="担当者名" isVisible={profileVisibility.contactName} toggle={toggleVisibility} />
                <input type="text" placeholder="例: 山田 太郎" defaultValue="山田 太郎" className="w-full px-4 py-3 rounded-xl transition-all duration-300"
                  style={inputStyle}/>
              </div>

              <div>
                <ToggleSwitch field="email" label="メールアドレス" isVisible={profileVisibility.email} toggle={toggleVisibility} />
                <input type="email" placeholder="例: contact@example.com" defaultValue="yamada@tokyoapparel.com" className="w-full px-4 py-3 rounded-xl transition-all duration-300"
                  style={inputStyle}/>
              </div>

              <div>
                <ToggleSwitch
                  field="establishedYear"
                  label={entityType === 'individual' ? '活動開始年' : '設立年数'}
                  isVisible={profileVisibility.establishedYear}
                  toggle={toggleVisibility}
                />
                <input type="number" placeholder="例: 2020" defaultValue="2018" className="w-full px-4 py-3 rounded-xl transition-all duration-300"
                  style={inputStyle}/>
              </div>

              <div>
                <ToggleSwitch field="location" label="所在地" isVisible={profileVisibility.location} toggle={toggleVisibility} />
                <input type="text" placeholder="例: 東京都渋谷区" defaultValue="東京都渋谷区神南1-1-1" className="w-full px-4 py-3 rounded-xl transition-all duration-300"
                  style={inputStyle}/>
              </div>

              <div>
                <ToggleSwitch
                  field="capital"
                  label={entityType === 'individual' ? '事業予算' : '資本金'}
                  isVisible={profileVisibility.capital}
                  toggle={toggleVisibility}
                />
                <select
                  className="w-full px-4 py-3 rounded-xl transition-all duration-300 appearance-none"
                  style={selectStyle}
                  defaultValue="300-1000"
                >
                  <option value="<10">10万円未満</option>
                  <option value="10-30">10万円〜30万円</option>
                  <option value="30-100">30万円〜100万円</option>
                  <option value="100-300">100万円〜300万円</option>
                  <option value="300-1000">300万円〜1,000万円</option>
                  <option value=">1000">1,000万円以上</option>
                </select>
              </div>
            </div>

            <button className="w-full mt-6 px-6 py-3 rounded-xl font-bold transition-all duration-300" style={activeButtonStyle}>
              変更を保存
            </button>
          </div>
          <div 
            className="rounded-2xl p-6 border-2 border-zinc-800"
            style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)' }}>
            <h3 className="text-xl font-bold text-zinc-200 mb-4">利用統計</h3>
            <p className="text-sm text-zinc-400 mb-6">あなたのStitchify利用状況</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: '総プロジェクト数', value: activeProjectsCount + 5 },
                { label: '完了プロジェクト', value: 5 },
                { label: '下書き', value: savedDraftsCount },
                { label: '取引工場数', value: 3 }
              ].map((stat, idx) => (
                <div key={idx} className="p-4 rounded-xl text-center" style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)', border: '2px solid #3a3a3a' }}>
                  <p className="text-3xl font-bold bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent mb-1">{stat.value}</p>
                  <p className="text-xs text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => { if (window.confirm('ログアウトしますか？')) { alert('ログアウトしました'); } }}
            className="w-full px-6 py-3 rounded-xl font-bold transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)', border: '2px solid #3a3a3a', color: '#e0e0e0' }}>
            ログアウト
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;