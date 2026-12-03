import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CopyIcon,
  DatabaseIcon,
  EditIcon,
  EyeIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  TrashIcon,
  UsersIcon,
} from '../components/Icons';
import {
  formatCurrency,
  formatDate,
  getInitials,
  truncateId,
} from '../utils/formatters';

const API_ENDPOINTS = [
  {
    method: 'POST',
    badgeClass: 'method-post',
    path: '/new-employee',
    description: 'Create a new employee record with name, salary, and UUID.',
  },
  {
    method: 'GET',
    badgeClass: 'method-get',
    path: '/get-all',
    description: 'Fetch all employee records stored in MongoDB.',
  },
  {
    method: 'GET',
    badgeClass: 'method-get',
    path: '/get-specific-emp/:id',
    description: 'Inspect full metadata for a single employee by _id.',
  },
  {
    method: 'PUT',
    badgeClass: 'method-put',
    path: '/update-employee/:id',
    description: 'Update an employee name or salary by _id.',
  },
  {
    method: 'DELETE',
    badgeClass: 'method-delete',
    path: '/delete/employee/:id',
    description: 'Permanently remove a single employee record by _id.',
  },
  {
    method: 'DELETE',
    badgeClass: 'method-delete',
    path: '/delete-many',
    description: 'Bulk-delete multiple selected employee records by _id list.',
  },
];

const LandingPage = ({
  employees,
  isLoading,
  error,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onClearSelection,
  onBulkDeleteRequest,
  onRefresh,
  onAddEmployee,
  onViewEmployee,
  onEditEmployee,
  onDeleteRequest,
  onCopy,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const selectAllRef = useRef(null);

  const stats = useMemo(() => {
    const count = employees.length;
    if (count === 0) {
      return {
        totalEmployees: 0,
        totalPayroll: 0,
        averageSalary: 0,
        highestSalary: 0,
      };
    }

    let totalPayroll = 0;
    let highestSalary = 0;

    for (const emp of employees) {
      const sal = Number(emp.salary) || 0;
      totalPayroll += sal;
      if (sal > highestSalary) highestSalary = sal;
    }

    return {
      totalEmployees: count,
      totalPayroll,
      averageSalary: Math.round(totalPayroll / count),
      highestSalary,
    };
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = query
      ? employees.filter((emp) => {
          const name = (emp.empName || '').toLowerCase();
          const empId = (emp.empId || '').toLowerCase();
          const dbId = (emp._id || '').toLowerCase();
          return (
            name.includes(query) || empId.includes(query) || dbId.includes(query)
          );
        })
      : [...employees];

    list.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return (a.empName || '').localeCompare(b.empName || '');
        case 'salary-desc':
          return (Number(b.salary) || 0) - (Number(a.salary) || 0);
        case 'salary-asc':
          return (Number(a.salary) || 0) - (Number(b.salary) || 0);
        case 'newest':
        default:
          return (
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
          );
      }
    });

    return list;
  }, [employees, searchQuery, sortBy]);

  const visibleIds = useMemo(
    () => filteredEmployees.map((emp) => emp._id),
    [filteredEmployees]
  );

  const selectedVisibleCount = useMemo(
    () => visibleIds.filter((id) => selectedIds.includes(id)).length,
    [visibleIds, selectedIds]
  );

  const allVisibleSelected =
    visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;
  const someVisibleSelected =
    selectedVisibleCount > 0 && selectedVisibleCount < visibleIds.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someVisibleSelected;
    }
  }, [someVisibleSelected]);

  return (
    <main className="main-content">
      <div className="container">
        {/* Hero / Header */}
        <section id="overview" className="hero-header">
          <div>
            <span className="hero-eyebrow">Data Management Workspace</span>
            <h1 className="hero-title">Employee Records &amp; Payroll</h1>
            <p className="hero-subtitle">
              Centralized directory for onboarding, updating, inspecting, and
              bulk-managing employee records synced with your Express &amp;
              MongoDB backend.
            </p>
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onRefresh}
              disabled={isLoading}
            >
              <RefreshIcon size={15} />
              {isLoading ? 'Syncing...' : 'Refresh'}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onAddEmployee}
            >
              <PlusIcon size={16} />
              Add Employee
            </button>
          </div>
        </section>

        {/* KPI Cards */}
        <section className="stats-grid" aria-label="Employee metrics">
          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-label">Total Employees</span>
              <span className="stat-icon" aria-hidden="true">
                <UsersIcon size={18} />
              </span>
            </div>
            <div className="stat-value">{stats.totalEmployees}</div>
            <div className="stat-meta">Active records in database</div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-label">Total Payroll</span>
              <span className="stat-icon" aria-hidden="true">
                <DatabaseIcon size={18} />
              </span>
            </div>
            <div className="stat-value">{formatCurrency(stats.totalPayroll)}</div>
            <div className="stat-meta">Combined compensation sum</div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-label">Average Salary</span>
              <span className="stat-icon" aria-hidden="true">
                <UsersIcon size={18} />
              </span>
            </div>
            <div className="stat-value">
              {formatCurrency(stats.averageSalary)}
            </div>
            <div className="stat-meta">Mean pay across staff</div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-label">Highest Salary</span>
              <span className="stat-icon" aria-hidden="true">
                <DatabaseIcon size={18} />
              </span>
            </div>
            <div className="stat-value">
              {formatCurrency(stats.highestSalary)}
            </div>
            <div className="stat-meta">Top individual compensation</div>
          </div>
        </section>

        {/* Directory Table */}
        <section id="directory" className="panel">
          <div className="panel-header">
            <div className="panel-title-group">
              <h2>Employee Directory</h2>
              <p>
                Showing {filteredEmployees.length} of {employees.length}{' '}
                {employees.length === 1 ? 'record' : 'records'}
              </p>
            </div>

            <div className="toolbar">
              <div className="search-box">
                <span className="search-icon" aria-hidden="true">
                  <SearchIcon size={15} />
                </span>
                <input
                  type="search"
                  className="input"
                  placeholder="Search by name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search employees"
                />
              </div>

              <select
                className="select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort employees"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="name-asc">Sort: Name (A–Z)</option>
                <option value="salary-desc">Sort: Salary (High–Low)</option>
                <option value="salary-asc">Sort: Salary (Low–High)</option>
              </select>
            </div>
          </div>

          {selectedIds.length > 0 && (
            <div className="bulk-bar">
              <span className="bulk-count">
                {selectedIds.length}{' '}
                {selectedIds.length === 1 ? 'employee' : 'employees'} selected
              </span>
              <div className="bulk-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClearSelection}
                >
                  Clear Selection
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={onBulkDeleteRequest}
                >
                  <TrashIcon size={15} />
                  Delete Selected ({selectedIds.length})
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="alert-banner" role="alert">
              <span>{error}</span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onRefresh}
              >
                Retry
              </button>
            </div>
          )}

          {isLoading ? (
            <div>
              {[1, 2, 3, 4].map((row) => (
                <div key={row} className="skeleton-row">
                  <div className="skeleton-bar" style={{ width: '70%' }} />
                  <div className="skeleton-bar" style={{ width: '80%' }} />
                  <div className="skeleton-bar" style={{ width: '55%' }} />
                  <div className="skeleton-bar" style={{ width: '60%' }} />
                  <div className="skeleton-bar" style={{ width: '50%' }} />
                </div>
              ))}
            </div>
          ) : filteredEmployees.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon" aria-hidden="true">
                <UsersIcon size={22} />
              </div>
              <h3>
                {employees.length === 0
                  ? 'No employees added yet'
                  : 'No matching employees found'}
              </h3>
              <p>
                {employees.length === 0
                  ? 'Get started by creating your first employee record in the database.'
                  : 'Try adjusting your search query or clearing filters.'}
              </p>
              {employees.length === 0 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onAddEmployee}
                >
                  <PlusIcon size={16} />
                  Add First Employee
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="checkbox-cell">
                      <input
                        ref={selectAllRef}
                        type="checkbox"
                        className="table-checkbox"
                        checked={allVisibleSelected}
                        onChange={() =>
                          onToggleSelectAll(visibleIds, !allVisibleSelected)
                        }
                        aria-label="Select all visible employees"
                      />
                    </th>
                    <th>Employee</th>
                    <th>Employee UUID</th>
                    <th>Salary</th>
                    <th>Added On</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((emp) => {
                    const isSelected = selectedIds.includes(emp._id);
                    return (
                      <tr
                        key={emp._id}
                        className={isSelected ? 'row-selected' : undefined}
                      >
                        <td className="checkbox-cell">
                          <input
                            type="checkbox"
                            className="table-checkbox"
                            checked={isSelected}
                            onChange={() => onToggleSelect(emp._id)}
                            aria-label={`Select ${emp.empName}`}
                          />
                        </td>
                        <td>
                          <div className="emp-cell">
                            <div className="avatar" aria-hidden="true">
                              {getInitials(emp.empName)}
                            </div>
                            <div>
                              <div className="emp-name">{emp.empName}</div>
                              <div className="emp-sub">
                                ID: {truncateId(emp._id, 6)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="mono-badge">
                            <span>{truncateId(emp.empId, 8)}</span>
                            <button
                              type="button"
                              className="btn-icon"
                              style={{ padding: '2px' }}
                              title="Copy Employee UUID"
                              onClick={() => onCopy(emp.empId, 'Employee UUID')}
                              aria-label={`Copy UUID for ${emp.empName}`}
                            >
                              <CopyIcon size={13} />
                            </button>
                          </span>
                        </td>
                        <td className="salary-cell">
                          {formatCurrency(emp.salary)}
                        </td>
                        <td style={{ color: 'var(--text-secondary)' }}>
                          {formatDate(emp.createdAt)}
                        </td>
                        <td>
                          <div className="row-actions">
                            <button
                              type="button"
                              className="btn-icon"
                              title="View details"
                              aria-label={`View details for ${emp.empName}`}
                              onClick={() => onViewEmployee(emp._id)}
                            >
                              <EyeIcon size={16} />
                            </button>
                            <button
                              type="button"
                              className="btn-icon"
                              title="Edit employee"
                              aria-label={`Edit ${emp.empName}`}
                              onClick={() => onEditEmployee(emp)}
                            >
                              <EditIcon size={16} />
                            </button>
                            <button
                              type="button"
                              className="btn-icon danger"
                              title="Delete employee"
                              aria-label={`Delete ${emp.empName}`}
                              onClick={() => onDeleteRequest(emp)}
                            >
                              <TrashIcon size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* API Integration Overview */}
        <section id="api-routes" className="panel">
          <div className="panel-header">
            <div className="panel-title-group">
              <h2>Connected Backend Endpoints</h2>
              <p>
                All six Express routes are actively integrated into this UI.
              </p>
            </div>
          </div>

          <div className="endpoints-grid">
            {API_ENDPOINTS.map((endpoint) => (
              <div key={endpoint.path} className="endpoint-card">
                <span className={`method-badge ${endpoint.badgeClass}`}>
                  {endpoint.method}
                </span>
                <div className="endpoint-path">{endpoint.path}</div>
                <div className="endpoint-desc">{endpoint.description}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default LandingPage;
