import { useState } from 'react';
import { CloseIcon } from './Icons';

const EmployeeFormModal = ({
  initialEmployee = null,
  onClose,
  onSubmit,
  isSubmitting,
}) => {
  const isEditMode = Boolean(initialEmployee);
  const [empName, setEmpName] = useState(initialEmployee?.empName || '');
  const [salary, setSalary] = useState(
    initialEmployee?.salary !== undefined ? String(initialEmployee.salary) : ''
  );
  const [empId, setEmpId] = useState('');
  const [error, setError] = useState('');

  const handleClose = () => {
    if (isSubmitting) return;
    setError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = empName.trim();
    const numericSalary = Number(salary);

    if (!trimmedName) {
      setError('Employee name is required.');
      return;
    }

    if (!salary || Number.isNaN(numericSalary) || numericSalary <= 0) {
      setError('Please enter a valid positive salary.');
      return;
    }

    try {
      await onSubmit({
        empName: trimmedName,
        salary: numericSalary,
        ...(!isEditMode && empId.trim() ? { empId: empId.trim() } : {}),
      });
    } catch (err) {
      setError(
        err.message ||
          (isEditMode
            ? 'Failed to update employee.'
            : 'Failed to create employee.')
      );
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="employee-form-title"
      onClick={handleClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="employee-form-title">
            {isEditMode ? 'Edit Employee' : 'Add New Employee'}
          </h3>
          <button
            type="button"
            className="btn-icon"
            onClick={handleClose}
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label" htmlFor="empName">
                Employee Name *
              </label>
              <input
                id="empName"
                type="text"
                className="input"
                placeholder="e.g. Aarav Sharma"
                value={empName}
                onChange={(e) => setEmpName(e.target.value)}
                autoFocus
                disabled={isSubmitting}
              />
              <div className="form-hint">Must be unique across records.</div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="salary">
                Salary (INR) *
              </label>
              <input
                id="salary"
                type="number"
                min="1"
                step="any"
                className="input"
                placeholder="e.g. 65000"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            {!isEditMode && (
              <div className="form-group">
                <label className="form-label" htmlFor="empId">
                  Custom Employee ID (Optional)
                </label>
                <input
                  id="empId"
                  type="text"
                  className="input"
                  placeholder="Leave blank to auto-generate UUID"
                  value={empId}
                  onChange={(e) => setEmpId(e.target.value)}
                  disabled={isSubmitting}
                />
                <div className="form-hint">
                  If omitted, the backend generates a UUID automatically.
                </div>
              </div>
            )}

            {error && <div className="form-error">{error}</div>}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Saving...'
                : isEditMode
                  ? 'Save Changes'
                  : 'Create Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeFormModal;
