import { useToast } from "../toast/toast";
import type { ToastOptions,customToastStyle } from "../toast/toast";




/**
 * @function useAppToast
 * @returns {object} - An object containing methods to show different types of toast notifications (Predefined types)
 * @example
 * import { useAppToast } from '../@leowjy/modal_js/dist/useToast';
 * const toast = useAppToast();
 * toast.success("Operation successful!", { duration: 5000, position: "bottom-left" });
 * 
 * // custom toast
 * toast.custom(<div><h4>Custom Toast</h4><p>This is a custom toast message.</p></div>, { className: 'my-custom-toast', style: { backgroundColor: '#333', color: '#fff' }, duration: 4000, position: "top-center" });
 * 
 * @description
 * This hook provides convenient methods to show toast notifications of various types:
 * success, error, info, warning, and custom. Each method accepts the content to display
 * and an optional options object to customize duration and position.
 * 
 */
export const useAppToast = () => {
  const { addToast } = useToast();

  return {
    success: (node: React.ReactNode, options?: ToastOptions) => addToast(node, "success", options),
    error: (node: React.ReactNode, options?: ToastOptions) => addToast(node, "error", options),
    info: (node: React.ReactNode, options?: ToastOptions) => addToast(node, "info", options),
    warning: (node: React.ReactNode, options?: ToastOptions) => addToast(node, "warning", options),
    custom: (node: React.ReactNode, options?: customToastStyle) => addToast(node, "custom", options),
  };
};
