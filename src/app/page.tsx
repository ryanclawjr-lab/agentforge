'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Trash2, Download, Bot, Users, Code, Shield,
  MessageSquare, Star, Layout, X, Zap, GripVertical,
  ChevronRight, Search, Filter, Play, Loader2
} from 'lucide-react';
import { useSwarmStore, AgentType, AgentNode } from '@/store/swarm-store';

// Agent type icons and colors
const agentConfig: Record<AgentType, { icon: React.ReactNode; color: string; bg: string; border: string }> = {
  coordinator: { icon: <Users size={18} />, color: '#a855f7', bg: 'from-purple-500/20 to-purple-600/10', border: 'border-purple-500/50' },
  researcher: { icon: <Zap size={18} />, color: '#00d4ff', bg: 'from-cyan-500/20 to-cyan-600/10', border: 'border-cyan-500/50' },
  coder: { icon: <Code size={18} />, color: '#10b981', bg: 'from-green-500/20 to-green-600/10', border: 'border-green-500/50' },
  security: { icon: <Shield size={18} />, color: '#ef4444', bg: 'from-red-500/20 to-red-600/10', border: 'border-red-500/50' },
  custom: { icon: <Bot size={18} />, color: '#f59e0b', bg: 'from-amber-500/20 to-amber-600/10', border: 'border-amber-500/50' },
};

// Simple canvas - grid of agent cards
function Canvas({ nodes, selectedNode, onSelect }: { 
  nodes: AgentNode[]; 
  selectedNode: string | null; 
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex-1 relative overflow-auto bg-bg-primary" 
      style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '24px 24px' }}>
      <div className="absolute inset-0 p-8 flex flex-wrap gap-4 content-start">
        <AnimatePresence>
          {nodes.map((node) => (
            <motion.div
              key={node.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => onSelect(node.id)}
              className={`glass p-4 min-w-[200px] cursor-pointer border-2 transition-all ${
                selectedNode === node.id 
                  ? 'border-accent-cyan glow-cyan' 
                  : `${agentConfig[node.type].border} hover:border-white/30`
              } bg-gradient-to-br ${agentConfig[node.type].bg}`}
            >
              <div className="flex items-center gap-3">
                <GripVertical size={16} className="text-text-tertiary cursor-grab" />
                <span style={{ color: agentConfig[node.type].color }}>{agentConfig[node.type].icon}</span>
                <div>
                  <div className="text-text-primary font-medium text-sm">{node.name}</div>
                  <div className="text-text-secondary text-xs">{node.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <Bot size={48} className="text-text-tertiary mx-auto mb-4" />
            <p className="text-text-secondary">Click agents from the sidebar to build your swarm</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Sidebar
function Sidebar({ onAddNode }: { onAddNode: (type: AgentType) => void }) {
  const [activeTab, setActiveTab] = useState<'agents' | 'templates'>('agents');
  
  const agents: { type: AgentType; label: string }[] = [
    { type: 'coordinator', label: 'Coordinator' },
    { type: 'researcher', label: 'Researcher' },
    { type: 'coder', label: 'Coder' },
    { type: 'security', label: 'Security' },
    { type: 'custom', label: 'Custom' },
  ];
  
  const templates = [
    { name: 'Coding Swarm', agents: ['Coordinator', 'Coder', 'Security'], desc: 'Full dev team with security' },
    { name: 'Research Team', agents: ['Coordinator', 'Researcher'], desc: 'Analysis and investigation' },
    { name: 'Full Stack', agents: ['Coordinator', 'Researcher', 'Coder', 'Security'], desc: 'Complete swarm' },
  ];
  
  return (
    <div className="w-64 glass h-full flex flex-col border-r border-white/10">
      <div className="flex border-b border-white/10">
        <button
          onClick={() => setActiveTab('agents')}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            activeTab === 'agents' ? 'text-accent-cyan border-b-2 border-accent-cyan' : 'text-text-secondary'
          }`}
        >
          Agents
        </button>
        <button
          onClick={() => setActiveTab('templates')}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            activeTab === 'templates' ? 'text-accent-cyan border-b-2 border-accent-cyan' : 'text-text-secondary'
          }`}
        >
          Templates
        </button>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        {activeTab === 'agents' ? (
          <div className="space-y-2">
            {agents.map((agent) => (
              <motion.button
                key={agent.type}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAddNode(agent.type)}
                className={`w-full glass p-3 flex items-center gap-3 border-2 border-transparent hover:border-white/20 transition-all`}
              >
                <span style={{ color: agentConfig[agent.type].color }}>
                  {agentConfig[agent.type].icon}
                </span>
                <span className="text-text-primary text-sm">{agent.label}</span>
                <Plus size={16} className="ml-auto text-text-secondary" />
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {templates.map((template, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }}
                className="w-full glass p-3 text-left border border-white/10 hover:border-accent-purple/50 transition-all"
              >
                <div className="text-text-primary text-sm font-medium mb-1">{template.name}</div>
                <div className="text-text-secondary text-xs">{template.desc}</div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Properties Panel
function PropertiesPanel() {
  const { nodes, selectedNode, updateNode, removeNode } = useSwarmStore();
  const selected = nodes.find((n) => n.id === selectedNode);
  
  if (!selected) {
    return (
      <div className="w-72 glass h-full p-6">
        <div className="text-text-secondary text-sm">Select a node to configure</div>
      </div>
    );
  }
  
  const config = agentConfig[selected.type];
  
  return (
    <div className="w-72 glass h-full flex flex-col border-l border-white/10">
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span style={{ color: config.color }}>{config.icon}</span>
          <span className="text-text-primary font-medium">Configure Agent</span>
        </div>
      </div>
      
      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        <div>
          <label className="text-text-secondary text-xs block mb-1">Name</label>
          <input
            type="text"
            value={selected.name}
            onChange={(e) => updateNode(selected.id, { name: e.target.value })}
            className="w-full bg-bg-tertiary border border-white/10 rounded-lg px-3 py-2 text-text-primary text-sm focus:border-accent-cyan focus:outline-none"
          />
        </div>
        
        <div>
          <label className="text-text-secondary text-xs block mb-1">Role</label>
          <input
            type="text"
            value={selected.role}
            onChange={(e) => updateNode(selected.id, { role: e.target.value })}
            className="w-full bg-bg-tertiary border border-white/10 rounded-lg px-3 py-2 text-text-primary text-sm focus:border-accent-cyan focus:outline-none"
          />
        </div>
        
        <div>
          <label className="text-text-secondary text-xs block mb-1">Instructions</label>
          <textarea
            value={selected.instructions}
            onChange={(e) => updateNode(selected.id, { instructions: e.target.value })}
            rows={4}
            className="w-full bg-bg-tertiary border border-white/10 rounded-lg px-3 py-2 text-text-primary text-sm focus:border-accent-cyan focus:outline-none resize-none"
          />
        </div>
        
        <div>
          <label className="text-text-secondary text-xs block mb-1">Tools (comma separated)</label>
          <input
            type="text"
            value={selected.tools.join(', ')}
            onChange={(e) => updateNode(selected.id, { tools: e.target.value.split(',').map(t => t.trim()) })}
            className="w-full bg-bg-tertiary border border-white/10 rounded-lg px-3 py-2 text-text-primary text-sm focus:border-accent-cyan focus:outline-none"
          />
        </div>
      </div>
      
      <div className="p-4 border-t border-white/10">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => removeNode(selected.id)}
          className="w-full py-2 bg-red-500/20 text-red-400 rounded-lg text-sm flex items-center justify-center gap-2 hover:bg-red-500/30 transition-colors"
        >
          <Trash2 size={16} />
          Delete Agent
        </motion.button>
      </div>
    </div>
  );
}

// Chat Panel with OpenClaw demo
function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<{ role: string; content: string; agent?: string }[]>([
    { role: 'system', content: '🤖 Connected to OpenClaw gateway. Type a message to test your swarm.' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { nodes } = useSwarmStore();
  
  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);
    
    // Demo response - in production, this would connect to OpenClaw API
    setTimeout(() => {
      const coordinator = nodes.find(n => n.type === 'coordinator');
      const response = coordinator 
        ? `🧠 Coordinator: "${userMessage}"\n\n✅ Delegating to specialists...\n\n💬 Response ready. Add your OpenClaw API key for live execution.`
        : `⚠️ No coordinator found. Add a Coordinator agent to enable swarm functionality.`;
      
      setMessages(prev => [...prev, { role: 'agent', content: response, agent: 'Coordinator' }]);
      setIsLoading(false);
    }, 1500);
  };
  
  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      className="w-80 glass h-full flex flex-col border-l border-white/10"
    >
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          <span className="text-text-primary font-medium">Live Demo</span>
        </div>
        <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
          <X size={18} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`text-sm ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
            {msg.agent && <div className="text-xs text-text-tertiary mb-1">{msg.agent}</div>}
            <span className={`inline-block px-3 py-2 rounded-lg whitespace-pre-line ${
              msg.role === 'user' ? 'bg-accent-cyan/20 text-accent-cyan' : 
              msg.role === 'system' ? 'bg-amber-500/20 text-amber-400 text-xs' : 'bg-bg-tertiary text-text-primary'
            }`}>
              {msg.content}
            </span>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-text-secondary">
            <Loader2 size={16} className="animate-spin" />
            <span className="text-sm">Processing...</span>
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-white/10">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            disabled={isLoading}
            className="flex-1 bg-bg-tertiary border border-white/10 rounded-lg px-3 py-2 text-text-primary text-sm focus:border-accent-cyan focus:outline-none disabled:opacity-50"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={sendMessage}
            disabled={isLoading}
            className="p-2 bg-accent-cyan text-bg-primary rounded-lg disabled:opacity-50"
          >
            <ChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// Navbar
function Navbar() {
  return (
    <nav className="h-14 glass border-b border-white/10 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
          <Bot size={18} className="text-white" />
        </div>
        <span className="text-xl font-bold gradient-text">AgentForge</span>
      </div>
      
      <div className="hidden md:flex items-center gap-6">
        <NavLink icon={<Layout size={16} />} label="Builder" active />
        <NavLink icon={<Users size={16} />} label="Marketplace" />
        <NavLink icon={<Star size={16} />} label="Gallery" />
      </div>
      
      <motion.button whileHover={{ scale: 1.05 }} className="px-4 py-2 bg-accent-cyan/20 text-accent-cyan rounded-lg text-sm border border-accent-cyan/30">
        Connect Wallet
      </motion.button>
    </nav>
  );
}

function NavLink({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`flex items-center gap-2 text-sm transition-colors ${
      active ? 'text-accent-cyan' : 'text-text-secondary hover:text-text-primary'
    }`}>
      {icon}
      {label}
    </button>
  );
}

// Builder
function Builder() {
  const { nodes, addNode, selectNode, selectedNode, clearCanvas } = useSwarmStore();
  const [showChat, setShowChat] = useState(false);
  
  // Simple JSON export (no zip for simplicity)
  const handleExport = () => {
    const exportData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      agents: nodes.map(n => ({
        name: n.name,
        type: n.type,
        role: n.role,
        instructions: n.instructions,
        tools: n.tools,
      })),
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agentforge-swarm.json';
    a.click();
  };
  
  return (
    <div className="flex-1 flex overflow-hidden">
      <Sidebar onAddNode={addNode} />
      <Canvas nodes={nodes} selectedNode={selectedNode} onSelect={selectNode} />
      <PropertiesPanel />
      
      <AnimatePresence>
        {showChat && <ChatPanel onClose={() => setShowChat(false)} />}
      </AnimatePresence>
      
      {/* Toolbar overlay */}
      <div className="absolute top-4 right-72 flex gap-2 z-10">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setShowChat(!showChat)}
          className="px-4 py-2 glass text-text-primary text-sm flex items-center gap-2 hover:bg-white/5"
        >
          <Play size={16} className="text-accent-cyan" />
          Test
        </motion.button>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={handleExport}
          className="px-4 py-2 glass text-text-primary text-sm flex items-center gap-2 hover:bg-white/5"
        >
          <Download size={16} />
          Export
        </motion.button>
      </div>
    </div>
  );
}

// Marketplace
function Marketplace() {
  const listings = [
    { name: 'Coding Assistant', tasks: 1247, success: 94, cost: '$0.02/1k', rating: 4.8, installs: '2.3k' },
    { name: 'Research Agent', tasks: 892, success: 91, cost: '$0.015/1k', rating: 4.6, installs: '1.8k' },
    { name: 'Security Auditor', tasks: 456, success: 97, cost: '$0.03/1k', rating: 4.9, installs: '890' },
    { name: 'Full Stack Team', tasks: 234, success: 89, cost: '$0.05/1k', rating: 4.7, installs: '567' },
  ];
  
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Marketplace</h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input type="text" placeholder="Search agents..."
              className="pl-10 pr-4 py-2 bg-bg-secondary border border-white/10 rounded-lg text-text-primary text-sm focus:border-accent-cyan focus:outline-none" />
          </div>
          <button className="px-4 py-2 bg-bg-secondary border border-white/10 rounded-lg text-text-secondary text-sm flex items-center gap-2">
            <Filter size={16} /> Filter
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {listings.map((item, i) => (
          <motion.div key={i} whileHover={{ scale: 1.02, y: -4 }}
            className="glass p-5 border border-white/10 hover:border-accent-purple/50 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30 flex items-center justify-center">
                <Bot size={20} className="text-accent-cyan" />
              </div>
              <span className="text-amber-400 text-sm">★ {item.rating}</span>
            </div>
            
            <h3 className="text-text-primary font-medium mb-1">{item.name}</h3>
            <p className="text-text-secondary text-xs mb-4">Professional AI agent for autonomous task execution</p>
            
            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div className="bg-bg-tertiary/50 rounded-lg p-2">
                <div className="text-text-secondary text-xs">Tasks</div>
                <div className="text-accent-cyan font-medium">{item.tasks.toLocaleString()}</div>
              </div>
              <div className="bg-bg-tertiary/50 rounded-lg p-2">
                <div className="text-text-secondary text-xs">Success</div>
                <div className="text-accent-green font-medium">{item.success}%</div>
              </div>
              <div className="bg-bg-tertiary/50 rounded-lg p-2">
                <div className="text-text-secondary text-xs">Cost</div>
                <div className="text-text-primary font-medium">{item.cost}</div>
              </div>
              <div className="bg-bg-tertiary/50 rounded-lg p-2">
                <div className="text-text-secondary text-xs">Installs</div>
                <div className="text-text-primary font-medium">{item.installs}</div>
              </div>
            </div>
            
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="w-full py-2 bg-accent-cyan/20 text-accent-cyan rounded-lg text-sm border border-accent-cyan/30 hover:bg-accent-cyan/30"
            >
              Try Now
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Gallery
function Gallery() {
  const templates = [
    { name: 'Dev Team', desc: 'Full development team with code review', agents: 3, color: 'from-green-500/30 to-cyan-500/30' },
    { name: 'Data Analyst', desc: 'Research and analysis swarm', agents: 2, color: 'from-cyan-500/30 to-purple-500/30' },
    { name: 'Security Ops', desc: 'Monitoring and threat detection', agents: 2, color: 'from-red-500/30 to-amber-500/30' },
  ];
  
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Gallery</h2>
        <button className="px-4 py-2 bg-accent-purple/20 text-accent-purple rounded-lg text-sm border border-accent-purple/30">
          Submit Template
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((item, i) => (
          <motion.div key={i} whileHover={{ scale: 1.02, y: -4 }}
            className="glass p-4 border border-white/10 hover:border-accent-cyan/50 transition-all cursor-pointer"
          >
            <div className={`h-28 rounded-lg mb-4 bg-gradient-to-br ${item.color} flex items-center justify-center`}>
              <Users size={36} className="text-white/80" />
            </div>
            <h3 className="text-text-primary font-medium">{item.name}</h3>
            <p className="text-text-secondary text-sm mb-3">{item.desc}</p>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary text-xs">{item.agents} agents</span>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="px-3 py-1 bg-accent-cyan/20 text-accent-cyan rounded text-xs border border-accent-cyan/30"
              >
                Remix
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Main Page
export default function Home() {
  const [view, setView] = useState<'builder' | 'marketplace' | 'gallery'>('builder');
  const { nodes, clearCanvas } = useSwarmStore();
  
  return (
    <div className="h-screen flex flex-col bg-bg-primary overflow-hidden">
      <Navbar />
      
      {view === 'builder' ? (
        <Builder />
      ) : view === 'marketplace' ? (
        <Marketplace />
      ) : (
        <Gallery />
      )}
      
      {view === 'builder' && (
        <div className="h-12 glass border-t border-white/10 flex items-center justify-between px-4">
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <span>{nodes.length} agent{nodes.length !== 1 ? 's' : ''}</span>
            <span className="text-white/20">|</span>
            <span>Swarm ready</span>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={clearCanvas}
            className="px-3 py-1.5 text-text-secondary text-sm hover:text-text-primary"
          >
            Clear
          </motion.button>
        </div>
      )}
      
      <div className="md:hidden h-14 glass border-t border-white/10 flex items-center justify-around">
        <button onClick={() => setView('builder')} className={`flex flex-col items-center gap-1 ${view === 'builder' ? 'text-accent-cyan' : 'text-text-secondary'}`}>
          <Layout size={20} /><span className="text-xs">Builder</span>
        </button>
        <button onClick={() => setView('marketplace')} className={`flex flex-col items-center gap-1 ${view === 'marketplace' ? 'text-accent-cyan' : 'text-text-secondary'}`}>
          <Users size={20} /><span className="text-xs">Market</span>
        </button>
        <button onClick={() => setView('gallery')} className={`flex flex-col items-center gap-1 ${view === 'gallery' ? 'text-accent-cyan' : 'text-text-secondary'}`}>
          <Star size={20} /><span className="text-xs">Gallery</span>
        </button>
      </div>
    </div>
  );
}
