export interface AwEvent {
  timestamp: string;
  duration: number;
  data: {
    app?: string;
    title?: string;
    url?: string;
  };
}

export interface TimeBlock {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  ticketId?: string;
  category: string;
  evidence: AwEvent[];
}
