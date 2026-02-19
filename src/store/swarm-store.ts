import { create } from 'zustand';

export type AgentType = 'coordinator' | 'researcher' | 'coder' | 'security' | 'custom';

export interface AgentNode {
  id: string;
  type: AgentType;
  name: string;
  role: string;
  instructions: string;
  tools: string[];
  position?: { x: number; y: number };
}

export interface AgentEdge {
  id: string;
  source: string;
  target: string;
}

interface SwarmState {
  nodes: AgentNode[];
  edges: AgentEdge[];
  selectedNode: string | null;
  addNode: (type: AgentType) => void;
  updateNode: (id: string, updates: Partial<AgentNode>) => void;
  updateNodePosition: (id: string, position: { x: number; y: number }) => void;
  removeNode: (id: string) => void;
  addEdge: (source: string, target: string) => void;
  removeEdge: (id: string) => void;
  selectNode: (id: string | null) => void;
  clearCanvas: () => void;
}

const agentDefaults: Record<AgentType, Omit<AgentNode, 'id' | 'position'>> = {
  coordinator: {
    type: 'coordinator',
    name: 'Coordinator',
    role: 'Strategic Oversight',
    instructions: 'Interpret Commander directives, decompose objectives, delegate to specialists, synthesize outputs.',
    tools: ['memory', 'delegation', 'reporting'],
  },
  researcher: {
    type: 'researcher',
    name: 'Researcher',
    role: 'Information Gathering',
    instructions: 'Conduct deep research, verify across sources, provide comprehensive reports with citations.',
    tools: ['web_search', 'memory', 'analysis'],
  },
  coder: {
    type: 'coder',
    name: 'Coder',
    role: 'Implementation',
    instructions: 'Write clean code, test thoroughly, follow clean-code principles, ensure security compliance.',
    tools: ['code_editor', 'testing', 'linting'],
  },
  security: {
    type: 'security',
    name: 'Security',
    role: 'Risk Assessment',
    instructions: 'Scan for vulnerabilities, verify safety, audit outputs, recommend hardening measures.',
    tools: ['security_scan', 'audit', 'verification'],
  },
  custom: {
    type: 'custom',
    name: 'Custom Agent',
    role: 'Custom Role',
    instructions: 'Define your own agent purpose and capabilities.',
    tools: [],
  },
};

let nodeIdCounter = 0;
let edgeIdCounter = 0;

export const useSwarmStore = create<SwarmState>((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  
  addNode: (type) => {
    const id = `node-${++nodeIdCounter}`;
    const defaults = agentDefaults[type];
    const count = nodeIdCounter;
    set((state) => ({
      nodes: [...state.nodes, { 
        ...defaults, 
        id, 
        name: `${defaults.name} ${count}`,
        position: { x: 100 + (count % 3) * 200, y: 100 + Math.floor(count / 3) * 150 }
      }],
    }));
  },
  
  updateNode: (id, updates) => {
    set((state) => ({
      nodes: state.nodes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
    }));
  },
  
  updateNodePosition: (id, position) => {
    set((state) => ({
      nodes: state.nodes.map((n) => (n.id === id ? { ...n, position } : n)),
    }));
  },
  
  removeNode: (id) => {
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== id),
      edges: state.edges.filter((e) => e.source !== id && e.target !== id),
      selectedNode: state.selectedNode === id ? null : state.selectedNode,
    }));
  },
  
  addEdge: (source, target) => {
    const id = `edge-${++edgeIdCounter}`;
    set((state) => ({
      edges: [...state.edges, { id, source, target }],
    }));
  },
  
  removeEdge: (id) => {
    set((state) => ({
      edges: state.edges.filter((e) => e.id !== id),
    }));
  },
  
  selectNode: (id) => {
    set({ selectedNode: id });
  },
  
  clearCanvas: () => {
    nodeIdCounter = 0;
    edgeIdCounter = 0;
    set({ nodes: [], edges: [], selectedNode: null });
  },
}));
