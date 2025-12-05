import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  JSX,
} from "react";
//import { createPortal } from "react-dom";
import "../styles/Toast.css";

type ToastType = "success" | "error" | "info" | "warning";

/** Options for customizing the toast notification */
export interface ToastOptions {
  /** Duration in milliseconds before the toast is automatically dismissed (ms) */
  duration?: number;
  /** Position of the toast on the screen */
  position?: POSITIONS;
}

/** Options for customizing the custom toast notification */
export type customToastStyle = {
  /** Duration in milliseconds before the toast is automatically dismissed (ms) */
  duration?: number;
  /** Position of the toast on the screen */
  position?: POSITIONS;
  /** Additional CSS class for custom styling */
  className?: string;
  /** Inline styles for custom styling */
  style?: React.CSSProperties;
};

interface ToastItem {
  id: number;
  content: React.ReactNode;
  type: ToastType | "custom";
  duration: number;
  position: POSITIONS;
  isHiding?: boolean;
  customToastStyle?: customToastStyle;
}

interface ToastContextType {
  /** Function to add a new toast notification
   * @example
   * import { addToast } from '../@leowjy/modal_js/dist/toast';
   * addToast("This is a success message", "success", { duration: 5000, position: "bottom-left" });
   *
   * // Accept JSX.Element or string as content
   * addToast(<div><strong>Error!</strong> Something went wrong.</div>, "error", { duration: 4000, position: "top-center" });
   *
   * addToast("This is a custom message", null, { duration: 3000, position: "bottom-right" }); // Type cannot be null
   *
   * // Custom toast example
   * addToast(<div><h4>Custom Toast</h4><p>This is a custom toast message.</p></div>, "custom", { className: 'my-custom-toast', style: { backgroundColor: '#333', color: '#fff' }, duration: 4000, position: "top-center" });
   */
  addToast(
    /** Content to be displayed in the toast */
    content: React.ReactNode,
    /** Type of the toast notification */
    type: ToastType,
    /** Options for customizing the toast notification */
    options?: ToastOptions,
  ): void;

  addToast(
    content: React.ReactNode,
    type: "custom",
    options?: customToastStyle,
  ): void;
}

const ToastContext = createContext<ToastContextType | null>(null);

type POSITIONS =
  | "top-right"
  | "top-left"
  | "top-center"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

const TYPE_ICONS: Record<ToastType, JSX.Element> = {
  success: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="lucide lucide-circle-check-icon lucide-circle-check"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  error: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="lucide lucide-octagon-x-icon lucide-octagon-x"
    >
      <path d="m15 9-6 6" />
      <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
      <path d="m9 9 6 6" />
    </svg>
  ),
  info: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="lucide lucide-info-icon lucide-info"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  ),
  warning: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="lucide lucide-triangle-alert-icon lucide-triangle-alert"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
};

const TYPE_STYLES: Record<ToastType, string> = {
  success: "toast-success",
  error: "toast-error",
  info: "toast-info",
  warning: "toast-warning",
};

/**
 * ToastProvider component to provide toast notifications
 * Please Import CSS file before using this Component !
 * @param {React.PropsWithChildren} children - for the React children prop
 * @example
 * function App() {
 *   // MUST BE WRAPPED INSIDE ToastProvider
 *   <ToastProvider>
 *     <YourAppComponents />
 *   </ToastProvider>
 * }
 *
 *@description
 * This hook also provides some predefined types for convenience: success, error, info, warning, and also able to create custom toasts.
 * @example
 * top-right, top-left, top-center, bottom-right, bottom-left, bottom-center
 * Different positions can be specified for the toast notifications.
 * @see useAppToast
 * @returns {JSX.Element}
 */
export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timeoutRefs = React.useRef<Map<number, ReturnType<typeof setTimeout>>>(
    new Map(),
  );

  const removeToast = useCallback((id: number) => {
    // Clear timeout if exists
    const timeout = timeoutRefs.current.get(id);
    if (timeout) {
      clearTimeout(timeout);
      timeoutRefs.current.delete(id);
    }

    // Trigger hide animation
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isHiding: true } : t)),
    );

    // Remove from DOM after animation
    const removeTimeout = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 250);

    return () => clearTimeout(removeTimeout);
  }, []);

  const addToast: ToastContextType["addToast"] = useCallback(
    (
      content: React.ReactNode,
      type: ToastType | "custom",
      options: ToastOptions | customToastStyle = {},
    ) => {
      // unique ID using timestamp + random number
      const id = Date.now() + Math.random();
      const newToast: ToastItem = {
        id,
        content,
        type,
        duration: (options as ToastOptions).duration ?? 3000,
        position: (options as ToastOptions).position || "top-right",
        customToastStyle:
          type === "custom" ? (options as customToastStyle) : undefined,
      };
      setToasts((prev) => [...prev, newToast]);

      // Store timeout reference for cleanup
      const timeout = setTimeout(() => removeToast(id), newToast.duration);
      timeoutRefs.current.set(id, timeout);
    },
    [removeToast],
  );

  // Cleanup all timeouts on unmount
  React.useEffect(() => {
    return () => {
      timeoutRefs.current.forEach((timeout) => clearTimeout(timeout));
      timeoutRefs.current.clear();
    };
  }, []);
  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      {/* render by position */}
      {(
        [
          "top-right",
          "top-left",
          "top-center",
          "bottom-right",
          "bottom-left",
          "bottom-center",
        ] as POSITIONS[]
      )
        .filter((posKey) => toasts.some((t) => t.position === posKey))
        .map((posKey) => (
          <div key={posKey} className={`toast-container ${posKey}`}>
            {toasts
              .filter((t) => t.position === posKey)
              .map((t) => (
                <div
                  key={t.id}
                  className={[
                    "toast-item",
                    t.type !== "custom" && TYPE_STYLES[t.type as ToastType],
                    t.type === "custom" && t.customToastStyle?.className,
                    t.isHiding && "hide",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={
                    t.type === "custom" ? t.customToastStyle?.style : undefined
                  }
                  role="alert"
                  aria-live="polite"
                >
                  <div className="toast-content">
                    {t.type !== "custom" && (
                      <div className="toast-icon" aria-hidden="true">
                        {TYPE_ICONS[t.type as ToastType]}
                      </div>
                    )}
                    <div className="toast-message">{t.content}</div>
                  </div>

                  {/* close button */}
                  <button
                    onClick={() => removeToast(t.id)}
                    className="close-btn"
                    aria-label="Close notification"
                    type="button"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="toast-close-icon"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                </div>
              ))}
          </div>
        ))}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
