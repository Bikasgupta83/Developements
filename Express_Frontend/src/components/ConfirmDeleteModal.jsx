import { CloseIcon } from './Icons';

const ConfirmDeleteModal = ({
  employee,
  bulkCount = 0,
  isDeleting,
  onCancel,
  onConfirm,
}) => {
  const isBulk = bulkCount > 0 && !employee;
  if (!employee && !isBulk) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
      onClick={isDeleting ? undefined : onCancel}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="confirm-delete-title">
            {isBulk
              ? `Delete ${bulkCount} Selected ${bulkCount === 1 ? 'Employee' : 'Employees'}`
              : 'Delete Employee Record'}
          </h3>
          <button
            type="button"
            className="btn-icon"
            onClick={onCancel}
            disabled={isDeleting}
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            {isBulk ? (
              <>
                Are you sure you want to permanently remove{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  {bulkCount} selected{' '}
                  {bulkCount === 1 ? 'employee' : 'employees'}
                </strong>{' '}
                from the database? This action cannot be undone.
              </>
            ) : (
              <>
                Are you sure you want to permanently remove{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  {employee.empName}
                </strong>{' '}
                from the database? This action cannot be undone.
              </>
            )}
          </p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting
              ? 'Deleting...'
              : isBulk
                ? `Delete ${bulkCount} Records`
                : 'Delete Employee'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
