import { toast } from "react-toastify";
import { ToastType } from ".";

/**
 * Show a toast notification using design tokens from Figma
 * This function uses the same colors as your Figma Toast component!
 */
export const showToast = (type: ToastType, message: string) => {
  toast[type](message, {
    className: `sds-toast-${type}`,
    progressClassName: `sds-toast-progress-${type}`,
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });
};
