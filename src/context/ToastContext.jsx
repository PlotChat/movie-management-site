import { createContext, useContext, useState, useCallback } from 'react';
import { cn } from '../utils/cn';

const ToastContext = createContext({
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
});

export const useToast = () => useContext(ToastContext);

import { RxCross1 } from "react-icons/rx";

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-remove after 3 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "px-4 py-3 rounded-lg shadow-lg text-sm font-medium transition-all duration-300 transform translate-y-0 opacity-100 flex items-center justify-between min-w-[250px]",
              {
                "bg-success text-text-success": toast.type === 'success',
                "bg-error text-text-error": toast.type === 'error',
                "bg-warning text-text-warning": toast.type === 'warning',
                "bg-origin text-text-origin": toast.type === 'info',
              }
            )}
          >
            <span>{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-4 hover:opacity-75 focus:outline-none flex items-center justify-center p-1"
            >
              <RxCross1 />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
