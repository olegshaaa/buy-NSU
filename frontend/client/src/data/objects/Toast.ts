export interface Toast { 
  id: number; 
  message: string; 
  icon: string; 
  actionLabel?: string; 
  onAction?: () => void; 
  duration: number;
}