export interface CreateTurnDto {
  date: Date;
  time: string;
  userId: number;
}

export interface CancelTurnDto {
  id: number;      
  userId: number;  
}

