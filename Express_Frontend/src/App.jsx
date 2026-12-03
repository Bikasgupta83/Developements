import { useCallback, useEffect, useState } from 'react';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import EmployeeDetailModal from './components/EmployeeDetailModal';
import EmployeeFormModal from './components/EmployeeFormModal';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import {
  createEmployee,
  deleteEmployee,
  deleteManyEmployees,
  getAllEmployees,
  getSpecificEmployee,
  updateEmployee,
} from './services/employeeApi';

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [apiStatus, setApiStatus] = useState('checking');

  const [formState, setFormState] = useState({
    isOpen: false,
    employee: null,
  });
  const [isSaving, setIsSaving] = useState(false);

  const [detailState, setDetailState] = useState({
    employee: null,
    isLoading: false,
    error: '',
  });

  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteState, setDeleteState] = useState({
    employee: null,
    isBulk: false,
  });
  const [isDeleting, setIsDeleting] = useState(false);

  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const fetchEmployees = useCallback(async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const data = await getAllEmployees();
      setEmployees(data);
      const validIds = new Set(data.map((emp) => emp._id));
      setSelectedIds((prev) => prev.filter((id) => validIds.has(id)));
      setApiStatus('online');
    } catch (err) {
      setLoadError(err.message || 'Failed to load employees.');
      setApiStatus('offline');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function init() {
      try {
        const data = await getAllEmployees();
        if (!active) return;
        setEmployees(data);
        setApiStatus('online');
      } catch (err) {
        if (!active) return;
        setLoadError(err.message || 'Failed to load employees.');
        setApiStatus('offline');
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, []);

  const handleOpenAdd = () => {
    setFormState({ isOpen: true, employee: null });
  };

  const handleOpenEdit = (employee) => {
    setDetailState({ employee: null, isLoading: false, error: '' });
    setFormState({ isOpen: true, employee });
  };

  const handleSubmitForm = async (payload) => {
    setIsSaving(true);
    try {
      if (formState.employee) {
        const updated = await updateEmployee(formState.employee._id, payload);
        if (updated) {
          setEmployees((prev) =>
            prev.map((emp) => (emp._id === updated._id ? updated : emp))
          );
        } else {
          await fetchEmployees();
        }
        setApiStatus('online');
        setFormState({ isOpen: false, employee: null });
        showToast(`Employee "${payload.empName}" updated successfully.`);
      } else {
        const created = await createEmployee(payload);
        if (created) {
          setEmployees((prev) => [created, ...prev]);
        } else {
          await fetchEmployees();
        }
        setApiStatus('online');
        setFormState({ isOpen: false, employee: null });
        showToast(`Employee "${payload.empName}" created successfully.`);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleViewEmployee = async (id) => {
    setDetailState({ employee: null, isLoading: true, error: '' });
    try {
      const record = await getSpecificEmployee(id);
      setDetailState({ employee: record, isLoading: false, error: '' });
      setApiStatus('online');
    } catch (err) {
      setDetailState({
        employee: null,
        isLoading: false,
        error: err.message || 'Could not load employee details.',
      });
    }
  };

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = (visibleIds, shouldSelect) => {
    setSelectedIds((prev) => {
      if (shouldSelect) {
        const merged = new Set([...prev, ...visibleIds]);
        return Array.from(merged);
      }
      const visibleSet = new Set(visibleIds);
      return prev.filter((id) => !visibleSet.has(id));
    });
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      if (deleteState.isBulk) {
        const idsToDelete = [...selectedIds];
        await deleteManyEmployees(idsToDelete);
        const deletedSet = new Set(idsToDelete);
        setEmployees((prev) => prev.filter((item) => !deletedSet.has(item._id)));
        if (
          detailState.employee &&
          deletedSet.has(detailState.employee._id)
        ) {
          setDetailState({ employee: null, isLoading: false, error: '' });
        }
        setSelectedIds([]);
        setDeleteState({ employee: null, isBulk: false });
        setApiStatus('online');
        showToast(
          `Deleted ${idsToDelete.length} selected ${idsToDelete.length === 1 ? 'employee' : 'employees'}.`
        );
      } else if (deleteState.employee) {
        const target = deleteState.employee;
        await deleteEmployee(target._id);
        setEmployees((prev) => prev.filter((item) => item._id !== target._id));
        setSelectedIds((prev) => prev.filter((id) => id !== target._id));
        if (detailState.employee?._id === target._id) {
          setDetailState({ employee: null, isLoading: false, error: '' });
        }
        setDeleteState({ employee: null, isBulk: false });
        setApiStatus('online');
        showToast(`Deleted "${target.empName}" from records.`);
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete employee(s).', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopy = async (value, label = 'Value') => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard.`);
    } catch {
      showToast(`Unable to copy ${label}.`, 'error');
    }
  };

  return (
    <div className="app-shell">
      <Navbar onAddEmployee={handleOpenAdd} apiStatus={apiStatus} />

      <LandingPage
        employees={employees}
        isLoading={isLoading}
        error={loadError}
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
        onToggleSelectAll={handleToggleSelectAll}
        onClearSelection={() => setSelectedIds([])}
        onBulkDeleteRequest={() =>
          setDeleteState({ employee: null, isBulk: true })
        }
        onRefresh={fetchEmployees}
        onAddEmployee={handleOpenAdd}
        onViewEmployee={handleViewEmployee}
        onEditEmployee={handleOpenEdit}
        onDeleteRequest={(emp) =>
          setDeleteState({ employee: emp, isBulk: false })
        }
        onCopy={handleCopy}
      />

      <Footer />

      {formState.isOpen && (
        <EmployeeFormModal
          key={formState.employee?._id || 'create'}
          initialEmployee={formState.employee}
          onClose={() => setFormState({ isOpen: false, employee: null })}
          onSubmit={handleSubmitForm}
          isSubmitting={isSaving}
        />
      )}

      <EmployeeDetailModal
        employee={detailState.employee}
        isLoading={detailState.isLoading}
        error={detailState.error}
        onClose={() =>
          setDetailState({ employee: null, isLoading: false, error: '' })
        }
        onEditRequest={handleOpenEdit}
        onDeleteRequest={(emp) =>
          setDeleteState({ employee: emp, isBulk: false })
        }
        onCopy={handleCopy}
      />

      <ConfirmDeleteModal
        employee={deleteState.employee}
        bulkCount={deleteState.isBulk ? selectedIds.length : 0}
        isDeleting={isDeleting}
        onCancel={() => setDeleteState({ employee: null, isBulk: false })}
        onConfirm={handleConfirmDelete}
      />

      {toasts.length > 0 && (
        <div className="toast-container" aria-live="polite">
          {toasts.map((toast) => (
            <div key={toast.id} className={`toast ${toast.type}`}>
              <span>{toast.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
