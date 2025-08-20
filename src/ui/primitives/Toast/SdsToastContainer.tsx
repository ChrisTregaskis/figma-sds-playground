import { ToastContainer } from "react-toastify";

/**
 * Toast container component - add this to your App.tsx
 */
export const SdsToastContainer = () => {
  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      toastClassName="sds-toast-container"
    />
  );
};
