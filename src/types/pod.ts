
export type PodCategory = 'Solo' | 'Group';

export type PodStatus = 'Available' | 'Occupied' | 'Maintenance';

export interface StudyPod {
  id: string;
  name: string;
  floor: string;
  capacity: number;
  category: PodCategory;
  status: PodStatus;
  equipment: string[];
}
