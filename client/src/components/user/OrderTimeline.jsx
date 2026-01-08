import {
  Stepper,
  Step,
  StepLabel,
  Box,
} from "@mui/material";

const steps = ["PLACED", "SHIPPED", "DELIVERED"];

export default function OrderTimeline({ status }) {
  const activeStep = steps.indexOf(status);

  return (
    <Box sx={{ width: "100%", my: 2 }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
