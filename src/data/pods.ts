
import type { StudyPod } from '../types/pod';

export const STUDY_PODS: StudyPod[] = [
  {
    id: 'POD-101',
    name: 'Quiet Corner Pod A',
    floor: 'Level 1',
    capacity: 1,
    category: 'Solo',
    status: 'Available',
    equipment: ['Desk Lamp', 'Power Outlet'],
  },
  {
    id: 'POD-102',
    name: 'Focus Booth B',
    floor: 'Level 1',
    capacity: 1,
    category: 'Solo',
    status: 'Occupied',
    equipment: ['Monitor Stand', 'Power Outlet'],
  },
  {
    id: 'POD-201',
    name: 'Seminar Pod North',
    floor: 'Level 2',
    capacity: 6,
    category: 'Group',
    status: 'Available',
    equipment: ['Whiteboard', 'HDMI Display', '6 Chairs'],
  },
  {
    id: 'POD-202',
    name: 'Project Pod South',
    floor: 'Level 2',
    capacity: 4,
    category: 'Group',
    status: 'Maintenance',
    equipment: ['Whiteboard', '4 Chairs'],
  },
];
