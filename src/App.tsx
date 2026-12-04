
import { useState } from 'react';
import Navbar from './components/Navbar';
import PodCard from './components/PodCard';
import PodDetailModal from './components/PodDetailModal';
import { STUDY_PODS } from './data/pods';
import type { StudyPod } from './types/pod';

export default function App() {
  const [activeTab, setActiveTab] = useState<'pods' | 'about'>('pods');
  const [filter, setFilter] = useState<'ALL' | 'Solo' | 'Group'>('ALL');
  const [selectedPod, setSelectedPod] = useState<StudyPod | null>(null);

  const visiblePods =
    filter === 'ALL'
      ? STUDY_PODS
      : STUDY_PODS.filter((pod) => pod.category === filter);

  return (
    <div>
      <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="container py-4">
        {activeTab === 'pods' ? (
          <>
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
              <div>
                <h1 className="h3 mb-1">Study Pod Directory</h1>
                <p className="text-muted mb-0">
                  Static SPA demonstration using React, TypeScript, and Bootstrap
                </p>
              </div>

              <div className="btn-group" role="group" aria-label="Filter pods">
                {(['ALL', 'Solo', 'Group'] as const).map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`btn btn-sm ${
                      filter === category ? 'btn-primary' : 'btn-outline-primary'
                    }`}
                    onClick={() => setFilter(category)}
                  >
                    {category === 'ALL' ? 'All Pods' : `${category} Pods`}
                  </button>
                ))}
              </div>
            </div>

            <div className="row g-3">
              {visiblePods.map((pod) => (
                <PodCard
                  key={pod.id}
                  pod={pod}
                  onInspect={setSelectedPod}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">How This SPA Works</h2>

              <p className="text-muted">
                Switching between <strong>Pods Directory</strong> and{' '}
                <strong>SPA Guide</strong>, opening{' '}
                <strong>View Details</strong>, updates only the active React
                components in the browser without reloading{' '}
                <code>index.html</code>.
              </p>

              <ul className="mb-0">
                <li>
                  <strong>TypeScript interfaces</strong> enforce the shape of each{' '}
                  <code>StudyPod</code> object at compile time.
                </li>

                <li>
                  <strong>Bootstrap grid &amp; utilities</strong> (
                  <code>container</code>, <code>row</code>,{' '}
                  <code>col-md-6</code>, <code>card</code>,{' '}
                  <code>badge</code>) handle responsive styling without custom CSS files.
                </li>

                <li>
                  <strong>Props</strong> pass data down from <code>App</code> to{' '}
                  <code>PodCard</code> and <code>PodDetailModal</code>.
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>

      <PodDetailModal
        pod={selectedPod}
        onClose={() => setSelectedPod(null)}
      />
    </div>
  );
}
