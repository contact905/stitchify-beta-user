
import React, { useState } from 'react';
import type { Factory, Campaign } from '../types';
import { Building2, Clock, Star } from 'lucide-react';

interface SearchPageProps {
  mockFactories: Factory[];
  campaigns: Campaign[];
}

const SearchPage: React.FC<SearchPageProps> = ({ mockFactories, campaigns }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全て');
  const [selectedLocation, setSelectedLocation] = useState('全国');

  const categories = ['全て', 'Tシャツ', 'パーカー', 'パンツ', 'ジャケット', 'ニット'];
  const locations = ['全国', '東京都', '大阪府', '新潟県', '愛知県'];

  const filteredFactories = mockFactories.filter(factory => {
    const matchesCategory = selectedCategory === '全て' || factory.specialtyItems.includes(selectedCategory);
    const matchesLocation = selectedLocation === '全国' || factory.location === selectedLocation;
    const matchesSearch = factory.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLocation && matchesSearch;
  });

  const filteredCampaigns = campaigns.filter(campaign => {
    return selectedCategory === '全て' || campaign.category === selectedCategory || campaign.category === '全アイテム';
  });

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="p-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent">
          工場検索
        </h2>

        <div className="mb-8 space-y-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="工場名で検索..."
            className="w-full px-6 py-4 rounded-full text-lg"
            style={{
              background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
              border: '2px solid #2a2a2a',
              color: '#e0e0e0'
            }}
          />

          <div className="flex flex-col md:flex-row gap-4 flex-wrap">
            <div>
              <p className="text-zinc-400 text-sm mb-2">カテゴリー</p>
              <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                      selectedCategory === cat ? 'text-white' : 'text-zinc-400'
                    }`}
                    style={selectedCategory === cat ? {
                      background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                      boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
                    } : {
                      background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                      border: '2px solid #3a3a3a'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-zinc-400 text-sm mb-2">地域</p>
              <div className="flex gap-2 flex-wrap">
                {locations.map(loc => (
                  <button
                    key={loc}
                    onClick={() => setSelectedLocation(loc)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                      selectedLocation === loc ? 'text-white' : 'text-zinc-400'
                    }`}
                    style={selectedLocation === loc ? {
                      background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                      boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
                    } : {
                      background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                      border: '2px solid #3a3a3a'
                    }}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {filteredCampaigns.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent flex items-center gap-2">
              🔥 実施中のキャンペーン
              <span className="text-sm font-normal text-zinc-500">({filteredCampaigns.length}件)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {filteredCampaigns.map((campaign) => (
                <div 
                  key={campaign.id}
                  className="rounded-xl border-2 border-zinc-800 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.6)'
                  }}
                >
                  <div className="flex">
                    <div className="relative w-40 flex-shrink-0 overflow-hidden">
                      <img 
                        src={campaign.image} 
                        alt={campaign.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      />
                    </div>
                    
                    <div className="flex-1 p-4">
                      <div className="mb-2">
                        <div className="inline-block px-2.5 py-1 rounded-full text-xs font-bold"
                          style={{
                            background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                            color: 'white'
                          }}
                        >
                          {campaign.category}
                        </div>
                      </div>
                      <h3 className="text-base font-bold text-zinc-200 mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors leading-snug">
                        {campaign.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <Building2 size={14} className="text-zinc-500 flex-shrink-0" />
                        <span className="text-xs text-zinc-400 truncate">{campaign.factoryName}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                          <Clock size={13} />
                          <span>期限: {campaign.deadline}</span>
                        </div>
                        <div className="text-xs font-bold text-blue-400">
                          最小 {campaign.minLot}着
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mb-4">
          <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent">
            工場一覧
            <span className="text-sm font-normal text-zinc-500 ml-2">({filteredFactories.length}件)</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFactories.map(factory => (
            <div
              key={factory.id}
              className="rounded-2xl overflow-hidden border-2 border-zinc-800 hover:border-blue-500/50 transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
              }}
            >
              <div className="aspect-video overflow-hidden">
                <img src={factory.image} alt={factory.name} className="w-full h-full object-cover"/>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-zinc-200 mb-2">{factory.name}</h3>
                <p className="text-sm text-zinc-400 mb-3 flex items-center gap-2">
                  <Building2 size={16} />
                  {factory.location}
                </p>
                <div className="mb-3">
                  <p className="text-xs text-zinc-500 mb-1">得意アイテム</p>
                  <div className="flex gap-1 flex-wrap">
                    {factory.specialtyItems.slice(0, 3).map(item => (
                      <span key={item} className="px-2 py-1 rounded-full text-xs bg-zinc-800 text-zinc-300">{item}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-bold text-zinc-200">{factory.rating}</span>
                  </div>
                  <span className="text-xs text-zinc-400">{factory.completedProjects}件の実績</span>
                </div>
                <button
                  className="w-full py-3 rounded-xl font-bold transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                    color: '#e0e0e0',
                    border: '2px solid #3a3a3a'
                  }}
                >
                  詳細を見る
                </button>
              </div>
            </div>
          ))}
        </div>
        {filteredFactories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-400">条件に一致する工場が見つかりませんでした</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
