export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  slug: string;
  icon: string;
}

export interface ToolCategory {
  id: string;
  name: string;
  description: string;
  tools: Tool[];
}

export interface AdSlot {
  id: string;
  placement: 'top' | 'left' | 'right' | 'bottom' | 'sponsor';
  size: { width: number; height: number };
  device: ('mobile' | 'tablet' | 'desktop')[];
}