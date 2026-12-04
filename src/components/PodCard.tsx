
import type { StudyPod } from '../types/pod';

interface PodCardProps {
  pod: StudyPod;
  onInspect: (pod: StudyPod) => void;
}

function getBadgeClass(status: StudyPod['status']): string {
  if (status === 'Available') return 'bg-success';
  if (status === 'Occupied') return 'bg-warning text-dark';
  return 'bg-secondary';
}

export default function PodCard({ pod, onInspect }: PodCardProps) {
  return (
    <div className="col-md-6 col-lg-3">
      <div className="card h-100 shadow-sm border-0">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <span className="badge bg-light text-dark border">{pod.id}</span>

            <span className={`badge ${getBadgeClass(pod.status)}`}>
              {pod.status}
            </span>
          </div>

          <h5 className="card-title">{pod.name}</h5>

          <p className="card-text text-muted small mb-2">
            {pod.floor} &bull; {pod.category} ({pod.capacity}{' '}
            {pod.capacity === 1 ? 'seat' : 'seats'})
          </p>

          <ul className="list-unstyled small text-secondary mb-4">
            {pod.equipment.map((item) => (
              <li key={item}>&bull; {item}</li>
            ))}
          </ul>

          <button
            type="button"
            className="btn btn-outline-primary btn-sm mt-auto"
            onClick={() => onInspect(pod)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
