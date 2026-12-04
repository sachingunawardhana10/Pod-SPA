
interface NavbarProps {
  activeTab: 'pods' | 'about';
  onSelectTab: (tab: 'pods' | 'about') => void;
}

export default function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <span className="navbar-brand fw-semibold">Campus Study Pods</span>

        <div className="navbar-nav flex-row gap-2">
          <button
            type="button"
            className={`btn btn-sm ${
              activeTab === 'pods'
                ? 'btn-light text-primary fw-semibold'
                : 'btn-outline-light'
            }`}
            onClick={() => onSelectTab('pods')}
          >
            Pods Directory
          </button>

          <button
            type="button"
            className={`btn btn-sm ${
              activeTab === 'about'
                ? 'btn-light text-primary fw-semibold'
                : 'btn-outline-light'
            }`}
            onClick={() => onSelectTab('about')}
          >
            SPA Guide
          </button>
        </div>
      </div>
    </nav>
  );
}
