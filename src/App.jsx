import { useState, useMemo } from 'react';
import './App.css';

// Mock job data
const jobsData = [
  { id: 1, title: "Frontend Developer Intern", company: "Acme Corp", location: "Remote", type: "Internship" },
  { id: 2, title: "Senior Web Developer", company: "Tech Solutions", location: "On-site", type: "Full-time" },
  { id: 3, title: "UI/UX Designer", company: "Creative Studio", location: "Remote", type: "Full-time" },
  { id: 4, title: "Backend Engineer Intern", company: "DataFlow Inc", location: "On-site", type: "Internship" },
  { id: 5, title: "Full Stack Developer", company: "StartupXYZ", location: "Remote", type: "Full-time" },
  { id: 6, title: "React Developer", company: "Digital Agency", location: "On-site", type: "Full-time" },
  { id: 7, title: "Mobile App Developer Intern", company: "AppMakers", location: "Remote", type: "Internship" },
  { id: 8, title: "DevOps Engineer", company: "CloudTech", location: "On-site", type: "Full-time" },
  { id: 9, title: "Data Science Intern", company: "Analytics Pro", location: "Remote", type: "Internship" },
  { id: 10, title: "Software Engineer", company: "MegaCorp", location: "On-site", type: "Full-time" },
  { id: 11, title: "Frontend Architect", company: "Design Systems Co", location: "Remote", type: "Full-time" },
  { id: 12, title: "QA Automation Intern", company: "TestLab", location: "On-site", type: "Internship" }
];

// Job Card Component
const JobCard = ({ job, searchTerm }) => {
  // Highlight searched keyword
  const highlightText = (text, highlight) => {
    if (!highlight.trim()) return text;
    
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? <mark key={index}>{part}</mark> : part
    );
  };

  return (
    <div className="job-card" data-type={job.type.toLowerCase()}>
      <div className="job-header">
        <h3 className="job-title">{highlightText(job.title, searchTerm)}</h3>
        <span className={`job-badge ${job.type.toLowerCase()}`}>
          {job.type}
        </span>
      </div>
      <div className="job-info">
        <span className="company">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          {job.company}
        </span>
        <span className="location">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          {job.location}
        </span>
      </div>
    </div>
  );
};

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortAlphabetically, setSortAlphabetically] = useState(false);

  // Filtered and sorted jobs
  const displayedJobs = useMemo(() => {
    let filtered = jobsData.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = locationFilter === "All" || job.location === locationFilter;
      const matchesType = typeFilter === "All" || job.type === typeFilter;
      
      return matchesSearch && matchesLocation && matchesType;
    });

    if (sortAlphabetically) {
      filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }

    return filtered;
  }, [searchTerm, locationFilter, typeFilter, sortAlphabetically]);

  return (
    <div className="app">
      {/* Decorative background elements */}
      <div className="bg-decoration bg-decoration-1"></div>
      <div className="bg-decoration bg-decoration-2"></div>
      <div className="bg-decoration bg-decoration-3"></div>

      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-content">
            <h1 className="main-title">
              <span className="title-line">Find Your</span>
              <span className="title-line highlight">Dream Job</span>
            </h1>
            <p className="subtitle">Discover opportunities that match your ambitions</p>
          </div>
        </header>

        {/* Filters Section */}
        <div className="filters-section">
          {/* Search Bar */}
          <div className="search-container">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search job titles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-btn" onClick={() => setSearchTerm("")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            )}
          </div>

          {/* Filter Buttons */}
          <div className="filter-group">
            <div className="filter-section">
              <label className="filter-label">Location</label>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${locationFilter === "All" ? "active" : ""}`}
                  onClick={() => setLocationFilter("All")}
                >
                  All
                </button>
                <button
                  className={`filter-btn ${locationFilter === "Remote" ? "active" : ""}`}
                  onClick={() => setLocationFilter("Remote")}
                >
                  Remote
                </button>
                <button
                  className={`filter-btn ${locationFilter === "On-site" ? "active" : ""}`}
                  onClick={() => setLocationFilter("On-site")}
                >
                  On-site
                </button>
              </div>
            </div>

            <div className="filter-section">
              <label className="filter-label">Job Type</label>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${typeFilter === "All" ? "active" : ""}`}
                  onClick={() => setTypeFilter("All")}
                >
                  All
                </button>
                <button
                  className={`filter-btn ${typeFilter === "Internship" ? "active" : ""}`}
                  onClick={() => setTypeFilter("Internship")}
                >
                  Internship
                </button>
                <button
                  className={`filter-btn ${typeFilter === "Full-time" ? "active" : ""}`}
                  onClick={() => setTypeFilter("Full-time")}
                >
                  Full-time
                </button>
              </div>
            </div>
          </div>

          {/* Sort Toggle */}
          <div className="sort-section">
            <button
              className={`sort-btn ${sortAlphabetically ? "active" : ""}`}
              onClick={() => setSortAlphabetically(!sortAlphabetically)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 5h10M11 9h7M11 13h4M3 17h10M7 11 3 7l-4 4"/>
              </svg>
              Sort A-Z
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="results-info">
          <p className="results-count">
            {displayedJobs.length} {displayedJobs.length === 1 ? 'opportunity' : 'opportunities'} found
          </p>
        </div>

        {/* Job Cards Grid */}
        <div className="jobs-grid">
          {displayedJobs.length > 0 ? (
            displayedJobs.map((job, index) => (
              <div
                key={job.id}
                className="job-card-wrapper"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <JobCard job={job} searchTerm={searchTerm} />
              </div>
            ))
          ) : (
            <div className="no-results">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
              <h3>No jobs found</h3>
              <p>Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
