
import React from 'react';
import type { View, Project, FactoryChat } from '../types';
import { Shirt, Clock, Package, CheckCircle, MessageSquare } from 'lucide-react';

interface ProgressPageProps {
  activeProjects: Project[];
  selectedProgressProject: string;
  setSelectedProgressProject: (id: string) => void;
  setCurrentView: (view: View) => void;
  setSelectedFactory: (id: string | null) => void;
  factoryChats: FactoryChat[];
}

const ProgressPage: React.FC<ProgressPageProps> = ({
  activeProjects,
  selectedProgressProject,
  setSelectedProgressProject,
  setCurrentView,
  setSelectedFactory,
  factoryChats,
}) => {
  const selectedProject = activeProjects.find(p => p.id === selectedProgressProject);

  if (!selectedProject) {
    // Handle case where project is not found, maybe select the first one.
    if (activeProjects.length > 0) {
      setSelectedProgressProject(activeProjects[0].id);
    }
    return <div className='text-center p-8 text-zinc-500'>プロジェクトを選択してください。</div>;
  }
    
  const progress = Math.round(((selectedProject.stages.filter(s => s.completed).length) / selectedProject.stages.length) * 100);
    
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="p-4 md:p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-zinc-300 to-zinc-100 bg-clip-text text-transparent">
          進捗管理
        </h2>
        
        <div className="mb-6 overflow-x-auto scrollbar-hide -mx-4 px-4">
          <style>{`
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
          <div className="flex gap-3 pb-2 min-w-max">
            {activeProjects.map(project => {
              const projectProgress = Math.round(((project.stages.filter(s => s.completed).length) / project.stages.length) * 100);
              const hasUnread = project.notifications?.some(n => n.unread);
              
              return (
                <button
                  key={project.id}
                  onClick={() => setSelectedProgressProject(project.id)}
                  className={`flex-shrink-0 px-4 py-3 rounded-xl transition-all duration-300 border-2`}
                  style={selectedProgressProject === project.id ? {
                    background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                    borderColor: '#4A90E2',
                    boxShadow: '0 4px 16px rgba(74, 144, 226, 0.3)'
                  } : {
                    background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                    borderColor: '#3a3a3a'
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className={`text-sm font-bold whitespace-nowrap ${
                      selectedProgressProject === project.id ? 'text-zinc-200' : 'text-zinc-400'
                    }`}>
                      {project.title}
                    </h3>
                    {hasUnread && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-16 h-1.5 rounded-full overflow-hidden"
                      style={{ background: '#1a1a1a' }}
                    >
                      <div 
                        className="h-full transition-all duration-500"
                        style={{ 
                          width: `${projectProgress}%`,
                          background: 'linear-gradient(90deg, #4A90E2 0%, #357ABD 100%)'
                        }}
                      />
                    </div>
                    <span className="text-xs text-zinc-500 font-bold">{projectProgress}%</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div 
          className="rounded-2xl p-4 md:p-6 border-2 border-zinc-800 mb-6"
          style={{
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
          }}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-zinc-200 mb-2">{selectedProject.title}</h3>
              <p className="text-sm text-zinc-400">{selectedProject.factoryName}</p>
            </div>
            <div 
              className="px-4 py-2 rounded-full text-xs font-bold"
              style={{
                background: progress === 100 
                  ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
                  : 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                color: 'white',
                boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
              }}
            >
              {progress}%
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-zinc-400">
              <Shirt size={16} />
              <span>{selectedProject.itemType} {selectedProject.lotSize}着</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Clock size={16} />
              <span>{selectedProject.expectedDelivery}</span>
            </div>
          </div>
        </div>

        <div 
          className="rounded-2xl p-4 md:p-6 border-2 border-zinc-800 mb-6"
          style={{
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
          }}
        >
          <h4 className="text-lg md:text-xl font-bold text-zinc-200 mb-6 flex items-center gap-2">
            <Package size={24} />
            製作ステップ
          </h4>
          
          <div className="overflow-x-auto scrollbar-hide -mx-2 px-2">
            <div className="flex items-center gap-2 min-w-max pb-2">
              {selectedProject.stages.map((stage, idx) => (
                <div key={idx} className="flex items-center">
                  <div className="flex flex-col items-center gap-2 min-w-[90px]">
                    <div 
                      className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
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
                        border: '3px solid',
                        borderColor: stage.completed ? '#4A90E2' : stage.current ? '#FFA500' : '#3a3a3a'
                      }}
                    >
                      {stage.completed ? (
                        <CheckCircle size={24} className="text-white" strokeWidth={2.5} />
                      ) : stage.current ? (
                        <Clock size={24} className="text-white animate-pulse" strokeWidth={2.5} />
                      ) : (
                        <div className="w-3 h-3 rounded-full bg-zinc-600"></div>
                      )}
                    </div>
                    <div className="text-center">
                      <p 
                        className={`text-xs font-semibold whitespace-nowrap ${
                          stage.completed ? 'text-blue-400' : 
                          stage.current ? 'text-orange-400' : 
                          'text-zinc-600'
                        }`}
                      >
                        {stage.name}
                      </p>
                      {stage.current && (
                        <p className="text-[10px] text-orange-400 mt-1">進行中</p>
                      )}
                    </div>
                  </div>
                  
                  {idx < selectedProject.stages.length - 1 && (
                    <div 
                      className="h-1 w-8 mx-1 transition-all duration-300 rounded-full"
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

        <div 
          className="rounded-2xl p-4 md:p-6 border-2 border-zinc-800"
          style={{
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
          }}
        >
          <h4 className="text-lg md:text-xl font-bold text-zinc-200 mb-4 flex items-center gap-2">
            <MessageSquare size={24} />
            工場とのメッセージ
          </h4>
          <div className="space-y-3 mb-4">
            {selectedProject.messages.map(msg => (
              <div 
                key={msg.id}
                className={`p-3 md:p-4 rounded-xl ${msg.sender === 'あなた' ? 'bg-blue-900/30 ml-4 md:ml-8' : 'bg-zinc-800/50 mr-4 md:mr-8'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="font-semibold text-zinc-200 text-sm">{msg.sender}</p>
                  <p className="text-xs text-zinc-500">{msg.time}</p>
                </div>
                <p className="text-zinc-300 text-sm">{msg.content}</p>
              </div>
            ))}
          </div>
          
          <button
            onClick={() => {
              setCurrentView('messages');
              const chat = factoryChats.find(c => c.projectName === selectedProject.title);
              setSelectedFactory(chat ? chat.id : null);
            }}
            className="w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              color: 'white',
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.4)'
            }}
          >
            <MessageSquare size={20} />
            メッセージを送る
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;
