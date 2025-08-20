import { useMediaQuery } from "hooks";
import { Flex, Section } from "layout";
import { Button, ButtonGroup, TextContentHeading } from "primitives";
import { showToast } from "../ui/primitives/Toast/index";

export const ToastDemo = () => {
  const { isMobile } = useMediaQuery();
  const sectionPadding = isMobile ? "600" : "800";
  const flexGap = isMobile ? "400" : "600";

  return (
    <Section padding={sectionPadding} variant="subtle">
      <Flex container direction="column" gap={flexGap}>
        <TextContentHeading
          heading="🎉 Toast Demo - Figma to Code!"
          subheading="These toast colors come directly from your Figma design tokens!"
        />

        <ButtonGroup align={isMobile ? "stack" : "start"}>
          <Button
            onPress={() =>
              showToast(
                "success",
                "Success! Your action was completed successfully!",
              )
            }
            variant="primary"
          >
            Success Toast
          </Button>

          <Button
            onPress={() => showToast("error", "Error! Your action has errored")}
            variant="neutral"
          >
            Error Toast
          </Button>

          <Button
            onPress={() =>
              showToast(
                "warning",
                "Warning! Your action was completed with warning",
              )
            }
            variant="subtle"
          >
            Warning Toast
          </Button>

          <Button
            onPress={() => showToast("info", "Info! Something has happened")}
            variant="primary"
          >
            Info Toast
          </Button>
        </ButtonGroup>
      </Flex>
    </Section>
  );
};
