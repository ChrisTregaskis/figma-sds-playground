import figma from "@figma/code-connect";
import { ToastDemoButton } from "../../ui/primitives/Toast/ToastDemoButton";

/**
 * CodeConnect mapping for Toast Notification component
 * This links your Figma toast design to the React code!
 *
 * Node id: 9781-9826&t=Vy21ncOWKMn4nqUh-11
 */

figma.connect(ToastDemoButton, "<FIGMA_TOAST_NOTIFICATION>", {
  props: {
    // Map Figma variant property to React type prop
    type: figma.enum("Type", {
      Success: "success", // When you select "Success" in Figma → type="success" in code
      Error: "error", // When you select "Error" in Figma → type="error" in code
      Warning: "warning", // When you select "Warning" in Figma → type="warning" in code
      Info: "info", // When you select "Info" in Figma → type="info" in code
    }),

    // Map Figma text property to React message prop
    message: figma.string("Message"), // Text you type in Figma → message prop in code
  },

  // This example will appear in Figma Dev Mode!
  example: ({ type, message }) => (
    <ToastDemoButton type={type} message={message} />
  ),
});
