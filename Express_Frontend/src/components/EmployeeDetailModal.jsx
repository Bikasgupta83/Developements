import { CloseIcon, CopyIcon, EditIcon, TrashIcon } from './Icons';
import { formatCurrency, formatDateTime } from '../utils/formatters';

const EmployeeDetailModal = ({
  employee,
  isLoading,
  error,
  onClose,
  onEditRequest,
  onDeleteRequest,
  onCopy,
}) => {
  if (!isLoading && !employee && !error) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-employee-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="detail-employee-title">Employee Record Details</h3>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          {isLoading && (
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
              Fetching latest record from <code>/get-specific-emp/:id</code>...
            </p>
          )}

          {error && !isLoading && <div className="form-error">{error}</div>}

          {employee && !isLoading && (
            <div className="detail-list">
              <div className="detail-row">
                <span className="detail-label">Employee Name</span>
                <span className="detail-value">{employee.empName}</span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Compensation</span>
                <span className="detail-value">
                  {formatCurrency(employee.salary)}
                </span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Employee UUID (empId)</span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <span className="detail-value mono">{employee.empId}</span>
                  <button
                    type="button"
                    className="btn-icon"
                    title="Copy Employee ID"
                    onClick={() => onCopy(employee.empId, 'Employee ID')}
                  >
                    <CopyIcon />
                  </button>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-label">Database ID (_id)</span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <span className="detail-value mono">{employee._id}</span>
                  <button
                    type="button"
                    className="btn-icon"
                    title="Copy Database ID"
                    onClick={() => onCopy(employee._id, 'Database ID')}
                  >
                    <CopyIcon />
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                }}
              >
                <div className="detail-row">
                  <span className="detail-label">Created At</span>
                  <span className="detail-value">
                    {formatDateTime(employee.createdAt)}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Updated At</span>
                  <span className="detail-value">
                    {formatDateTime(employee.updatedAt)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {employee && !isLoading && (
            <>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onDeleteRequest(employee)}
                style={{ marginRight: 'auto' }}
              >
                <TrashIcon size={15} />
                Delete
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onEditRequest(employee)}
              >
                <EditIcon size={15} />
                Edit
              </button>
            </>
          )}
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailModal;
