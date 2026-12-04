
import type { StudyPod } from '../types/pod';

interface PodDetailModalProps {
  pod: StudyPod | null;
  onClose: () => void;
}

export default function PodDetailModal({ pod, onClose }: PodDetailModalProps) {
  if (!pod) return null;

  return (
    <div
      className="modal show d-block"
      tabIndex={-1}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {pod.name} ({pod.id})
            </h5>

            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            />
          </div>

          <div className="modal-body">
            <p className="mb-1">
              <strong>Location:</strong> {pod.floor}
            </p>

            <p className="mb-1">
              <strong>Category:</strong> {pod.category} (Capacity: {pod.capacity})
            </p>

            <p className="mb-3">
              <strong>Current Status:</strong> {pod.status}
            </p>

            <p className="fw-semibold mb-1">Included Equipment:</p>

            <ul className="mb-0">
              {pod.equipment.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
