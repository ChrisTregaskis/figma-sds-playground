import { Flex } from "layout";
import { Button, TextSmall } from "primitives";
import "react-toastify/dist/ReactToastify.css";
import { showToast, ToastType } from ".";
import "./toast.css";

/**
 * Demo component for CodeConnect mapping
 * This shows how Figma properties map to our toast function
 */
export interface ToastDemoButtonProps {
  type: ToastType;
  message: string;
}

export const ToastDemoButton = ({ type, message }: ToastDemoButtonProps) => {
  return (
    <Flex direction="column" gap="200">
      <Button onPress={() => showToast(type, message)} variant="primary">
        Show {type} toast
      </Button>
      <TextSmall>Message: "{message}"</TextSmall>
    </Flex>
  );
};
