import React, { useState } from 'react';
import type { View, Project, PastProduct, Campaign } from '../types';
import { Home, User, TrendingUp, Search, MessageSquare, FileText, CheckCircle, Clock, Package, Building2, Star, Send, Sparkles, ArrowRight, Shirt, Box, ShoppingBag, HelpCircle, Bell } from 'lucide-react';

interface DashboardProps {
  quickSearchValue: string;
  setQuickSearchValue: (value: string) => void;
  handleQuickSearch: () => void;
  handleCategoryClick: (category: string) => void;
  activeProjects: Project[];
  pastProducts: PastProduct[];
  campaigns: Campaign[];
  setCurrentView: (view: View) => void;
  setSelectedProgressProject: (id: string) => void;
  setShowHelpChat: (show: boolean) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  quickSearchValue,
  setQuickSearchValue,
  handleQuickSearch,
  handleCategoryClick,
  activeProjects,
  pastProducts,
  campaigns,
  setCurrentView,
  setSelectedProgressProject,
  setShowHelpChat,
}) => {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <div className="min-h-screen bg-black">
      <style>{`
        @keyframes liquidFlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes shimmer {
          0% { background-position: -100% 0; }
          100% { background-position: 200% 0; }
        }
        .liquid-gradient {
          background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%);
          background-size: 200% 200%;
          animation: liquidFlow 8s ease infinite;
        }
        .metallic-shine {
          position: relative;
          overflow: hidden;
        }
        .metallic-shine::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(192, 192, 192, 0.3), transparent);
          animation: shimmer 3s infinite;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="liquid-gradient">
        <div className="p-6 md:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 mt-8">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-300 bg-clip-text text-transparent mb-4 metallic-shine">
                さあ、何をデザインしましょう？
              </h1>
            </div>

            <div className="mb-12">
              <div className="max-w-4xl mx-auto relative">
                <div 
                  className={`absolute inset-0 rounded-full transition-all duration-500 pointer-events-none ${
                    searchFocused ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background: 'radial-gradient(circle at center, rgba(74, 144, 226, 0.2) 0%, transparent 70%)',
                    filter: 'blur(20px)',
                    zIndex: 0
                  }}
                />
                <div 
                  className="flex items-center gap-3 px-6 py-4 rounded-full border-2 transition-all duration-300 metallic-shine"
                  style={{
                    background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                    borderColor: searchFocused ? '#4A90E2' : '#2a2a2a',
                    boxShadow: searchFocused 
                      ? '0 0 30px rgba(74, 144, 226, 0.4), inset 0 2px 0 rgba(192, 192, 192, 0.1)' 
                      : '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 2px 0 rgba(192, 192, 192, 0.05)'
                  }}
                >
                  <input
                    type="text"
                    value={quickSearchValue}
                    onChange={(e) => setQuickSearchValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleQuickSearch()}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    placeholder="あなたのアイディアを教えてください"
                    className="flex-1 bg-transparent border-0 outline-none text-lg text-zinc-200"
                  />
                  <button
                    onClick={handleQuickSearch}
                    className="flex-shrink-0 p-2.5 rounded-full transition-all duration-300 metallic-shine hover:scale-110"
                    style={{
                      background: 'linear-gradient(135deg, #3a3a3a 0%, #2a2a2a 100%)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(192, 192, 192, 0.1)'
                    }}
                  >
                    <ArrowRight size={20} className="text-white" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex gap-4 pb-2">
                  {[
                    { name: 'Tシャツ', icon: Shirt },
                    { name: 'パーカー', icon: Shirt },
                    { name: 'パンツ', icon: Box },
                    { name: 'アウター', icon: Package },
                    { name: '小物', icon: ShoppingBag },
                    { name: 'その他', icon: Box }
                  ].map((category) => (
                    <button
                      key={category.name}
                      onClick={() => handleCategoryClick(category.name)}
                      className="flex-shrink-0 group"
                    >
                      <div 
                        className="w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all duration-300 metallic-shine relative overflow-hidden"
                        style={{
                          background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(192, 192, 192, 0.15)',
                          border: '2px solid #3a3a3a'
                        }}
                      >
                        <category.icon size={24} className="text-zinc-300 group-hover:text-blue-400 transition-all duration-300 relative z-10" strokeWidth={2} />
                        <div 
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{
                            background: 'radial-gradient(circle at center, rgba(74, 144, 226, 0.3) 0%, transparent 70%)'
                          }}
                        />
                      </div>
                      <p className="text-zinc-300 font-semibold text-center text-xs">{category.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {activeProjects.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-300 bg-clip-text text-transparent mb-6 metallic-shine flex items-center gap-2">
                  <Package size={28} />
                  進行中のプロジェクト
                  <span className="text-sm font-normal text-zinc-500">({activeProjects.length}件)</span>
                </h2>
                <div className="space-y-4">
                  {activeProjects.slice(0, 1).map(project => {
                    const progress = Math.round(((project.stages.filter(s => s.completed).length) / project.stages.length) * 100);
                    const unreadCount = project.notifications?.filter(n => n.unread).length || 0;
                    
                    return (
                      <div 
                        key={project.id} 
                        className="rounded-2xl overflow-hidden border-2 border-zinc-800 metallic-shine"
                        style={{
                          background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
                        }}
                      >
                        <div className="p-4 md:p-5">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <h3 className="text-base md:text-lg font-bold text-zinc-200 mb-2">{project.title}</h3>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs text-zinc-400">{project.factoryName}</span>
                                <span className="text-zinc-600">•</span>
                                <span className="text-xs text-zinc-400">{project.itemType} {project.lotSize}着</span>
                              </div>
                            </div>
                            {unreadCount > 0 && (
                              <div 
                                className="flex-shrink-0 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1"
                                style={{
                                  background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                                  boxShadow: '0 0 15px rgba(74, 144, 226, 0.5)'
                                }}
                              >
                                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                                <span className="text-white">{unreadCount}</span>
                              </div>
                            )}
                          </div>

                          <div className="mb-4">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xs text-zinc-500 font-semibold">制作ステージ</span>
                              <span className="text-xs text-zinc-400 font-bold">{progress}%完了</span>
                            </div>
                            
                            <div className="overflow-x-auto scrollbar-hide -mx-1 px-1">
                              <div className="flex items-center gap-2 min-w-max pb-2">
                                {project.stages.map((stage, idx) => (
                                  <div key={idx} className="flex items-center">
                                    <div className="flex flex-col items-center gap-1">
                                      <div 
                                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                                          stage.completed ? 'scale-100' : 
                                          stage.current ? 'scale-110' : 'scale-90'
                                        }`}
                                        style={{
                                          background: stage.completed 
                                            ? 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)' 
                                            : stage.current 
                                            ? 'linear-gradient(135deg, #FFA500 0%, #FF8C00 100%)'
                                            : 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                                          boxShadow: stage.completed || stage.current 
                                            ? '0 4px 16px rgba(74, 144, 226, 0.5)' 
                                            : '0 2px 8px rgba(0, 0, 0, 0.5)',
                                          border: '2px solid',
                                          borderColor: stage.completed ? '#4A90E2' : stage.current ? '#FFA500' : '#3a3a3a'
                                        }}
                                      >
                                        {stage.completed ? (
                                          <CheckCircle size={20} className="text-white" strokeWidth={2.5} />
                                        ) : stage.current ? (
                                          <Clock size={20} className="text-white animate-pulse" strokeWidth={2.5} />
                                        ) : (
                                          <div className="w-2.5 h-2.5 rounded-full bg-zinc-600"></div>
                                        )}
                                      </div>
                                      <span 
                                        className={`text-[10px] font-semibold text-center whitespace-nowrap ${
                                          stage.completed ? 'text-blue-400' : 
                                          stage.current ? 'text-orange-400' : 
                                          'text-zinc-600'
                                        }`}
                                      >
                                        {stage.name}
                                      </span>
                                    </div>
                                    
                                    {idx < project.stages.length - 1 && (
                                      <div 
                                        className="h-0.5 w-8 mx-1 transition-all duration-300"
                                        style={{
                                          background: stage.completed 
                                            ? 'linear-gradient(90deg, #4A90E2 0%, #357ABD 100%)' 
                                            : 'linear-gradient(90deg, #2a2a2a 0%, #1a1a1a 100%)',
                                          boxShadow: stage.completed ? '0 0 8px rgba(74, 144, 226, 0.4)' : 'none'
                                        }}
                                      />
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mb-4 p-3 rounded-xl" style={{ background: 'rgba(26, 26, 26, 0.5)' }}>
                            <div className="flex items-center gap-2">
                              <Clock size={14} className="text-zinc-400" />
                              <span className="text-xs text-zinc-400">納期</span>
                            </div>
                            <span className="text-sm font-bold text-zinc-200">{project.expectedDelivery}</span>
                          </div>

                          <button 
                            onClick={() => {
                              setSelectedProgressProject(project.id);
                              setCurrentView('progress');
                            }}
                            className="w-full px-4 py-3 rounded-xl font-bold transition-all duration-300 metallic-shine flex items-center justify-center gap-2"
                            style={{
                              background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                              color: '#e0e0e0',
                              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(192, 192, 192, 0.1)',
                              border: '2px solid #3a3a3a'
                            }}
                          >
                            詳細を確認する
                            <ArrowRight size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {activeProjects.length > 1 && (
                  <button
                    onClick={() => setCurrentView('progress')}
                    className="w-full mt-4 py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2"
                    style={{
                      background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                      border: '2px solid #3a3a3a',
                      color: '#e0e0e0'
                    }}
                  >
                    すべてのプロジェクトを見る ({activeProjects.length}件)
                    <ArrowRight size={18} />
                  </button>
                )}
              </div>
            )}

            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-300 bg-clip-text text-transparent metallic-shine flex items-center gap-2">
                  🔥 期間限定キャンペーン
                </h2>
                <button
                  onClick={() => setCurrentView('search')}
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-semibold flex items-center gap-1"
                >
                  すべて見る
                  <ArrowRight size={16} />
                </button>
              </div>
              <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
                <div className="flex gap-4 pb-2">
                  {campaigns.slice(0, 3).map((campaign) => (
                    <div 
                      key={campaign.id}
                      className="flex-shrink-0 w-80 rounded-2xl overflow-hidden border-2 border-zinc-800 hover:border-blue-500/50 transition-all duration-300 metallic-shine group cursor-pointer"
                      style={{
                        background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
                      }}
                    >
                      <div className="relative h-40 overflow-hidden">
                        <img 
                          src={campaign.image} 
                          alt={campaign.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <div className="absolute top-3 left-3 flex gap-2">
                          <div 
                            className="backdrop-blur px-3 py-1 rounded-full text-xs font-bold border"
                            style={{
                              background: 'rgba(255, 68, 68, 0.9)',
                              color: 'white',
                              borderColor: '#FF4444',
                              boxShadow: '0 2px 8px rgba(255, 68, 68, 0.5)'
                            }}
                          >
                            {campaign.badge}
                          </div>
                          <div 
                            className="backdrop-blur px-3 py-1 rounded-full text-xs font-bold"
                            style={{
                              background: 'rgba(74, 144, 226, 0.9)',
                              color: 'white',
                              boxShadow: '0 2px 8px rgba(74, 144, 226, 0.5)'
                            }}
                          >
                            {campaign.discount} OFF
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <h3 className="text-base font-bold text-zinc-200 mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                          {campaign.title}
                        </h3>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <Building2 size={14} className="text-zinc-500" />
                          <span className="text-xs text-zinc-400">{campaign.factoryName}</span>
                        </div>
                        
                        <p className="text-xs text-zinc-400 mb-3 line-clamp-2">
                          {campaign.description}
                        </p>
                        
                        <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                          <div className="flex items-center gap-1 text-xs text-zinc-500">
                            <Clock size={12} />
                            <span>〜 {campaign.deadline}</span>
                          </div>
                          <div className="text-xs font-bold text-blue-400">
                            最小ロット: {campaign.minLot}着
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: 'linear-gradient(to bottom, transparent, #0a0a0a)', paddingTop: '4rem' }}>
          <div className="bg-gradient-to-b from-zinc-950 to-black rounded-t-3xl border-t-2 border-zinc-800"
               style={{ boxShadow: '0 -4px 24px rgba(74, 144, 226, 0.1)' }}>
            <div className="p-6 md:p-12 max-w-7xl mx-auto">
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { label: '進行中', value: activeProjects.length },
                  { label: 'マッチング成立', value: 5 },
                  { label: '作成済み仕様書', value: 8 }
                ].map((stat, idx) => (
                  <div 
                    key={idx}
                    className="p-6 rounded-2xl metallic-shine"
                    style={{
                      background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                      border: '2px solid #2a2a2a',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6), inset 0 2px 0 rgba(192, 192, 192, 0.1)'
                    }}
                  >
                    <h3 className="text-sm font-semibold mb-2 text-zinc-400">{stat.label}</h3>
                    <p className="text-4xl font-bold bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div 
                className="rounded-2xl border-2 border-zinc-800"
                style={{
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.7)'
                }}
              >
                <div className="p-8 border-b border-zinc-800">
                  <h3 className="text-3xl font-bold flex items-center gap-3 bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent">
                    <Star size={32} />
                    過去の制作実績
                  </h3>
                  <p className="text-sm text-zinc-400 mt-2 font-medium">同じ仕様で簡単に再発注できます</p>
                </div>
                <div className="py-8">
                  <div className="overflow-x-auto scrollbar-hide">
                    <div className="flex gap-4 pb-2 px-8">
                       {pastProducts.map(product => (
                        <div
                          key={product.id}
                          className="flex-shrink-0 w-60 border-2 border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-500/50 group metallic-shine"
                          style={{
                            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
                          }}
                        >
                          <div className="relative aspect-video overflow-hidden">
                            <img 
                              src={product.image} 
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                            />
                            <div 
                              className="absolute top-2 right-2 backdrop-blur px-2 py-0.5 rounded-full text-xs font-bold border"
                              style={{
                                background: 'rgba(26, 26, 26, 0.8)',
                                color: '#e0e0e0',
                                borderColor: '#4a4a4a',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.5)'
                              }}
                            >
                              {product.category}
                            </div>
                          </div>
                          
                          <div className="p-3">
                            <h4 className="font-bold text-sm mb-1 line-clamp-1 text-zinc-200">{product.name}</h4>
                            <p className="text-xs text-zinc-400 mb-2 truncate">
                              {product.factoryName}
                            </p>
                            <div className="flex justify-between items-center">
                              <p className="text-base font-bold bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent">
                                {product.price}
                              </p>
                              <button
                                onClick={() => alert(`「${product.name}」を再注文します`)}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 metallic-shine"
                                style={{
                                  background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                                  color: '#e0e0e0',
                                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
                                  border: '1px solid #3a3a3a'
                                }}
                              >
                                <Package size={14} />
                                再注文
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t-2 border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="md:col-span-1">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-100 bg-clip-text text-transparent mb-4">
                  Stitchify
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  アパレル製造のプロセスを革新する<br />
                  OEMマッチングプラットフォーム
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-zinc-200 mb-4">会社情報</h4>
                <ul className="space-y-2">
                  <li><button className="text-sm text-zinc-400 hover:text-blue-400 transition-colors">会社概要</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-zinc-200 mb-4">サポート</h4>
                <ul className="space-y-2">
                  <li><button className="text-sm text-zinc-400 hover:text-blue-400 transition-colors">よくある質問</button></li>
                  <li><button className="text-sm text-zinc-400 hover:text-blue-400 transition-colors">お問い合わせ</button></li>
                  <li>
                    <button 
                      onClick={() => setShowHelpChat(true)}
                      className="text-sm text-zinc-400 hover:text-blue-400 transition-colors"
                    >
                      ヘルプセンター
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-zinc-200 mb-4">法的情報</h4>
                 <ul className="space-y-2">
                  <li><button className="text-sm text-zinc-400 hover:text-blue-400 transition-colors">利用規約</button></li>
                  <li><button className="text-sm text-zinc-400 hover:text-blue-400 transition-colors">個人情報保護方針</button></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-800">
              <p className="text-center text-xs text-zinc-500">
                © 2025 Stitchify. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;