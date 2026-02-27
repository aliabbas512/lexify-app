import React from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SaveIcon from "@mui/icons-material/Save";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import AppLayout from "../components/AppLayout";
import { tokens } from "../theme";

const DocumentSchema = Yup.object().shape({
  clientName: Yup.string().required("Required"),
  address: Yup.string().required("Required"),
  agreementDate: Yup.string().required("Required"),
  clauses: Yup.string(),
  notes: Yup.string(),
});

const templateNames: Record<string, string> = {
  rent: "Rental Agreement",
  nda: "Non-Disclosure Agreement",
  employment: "Employment Contract",
  affidavit: "Affidavit",
  new: "New Document",
};

export default function Builder() {
  const { id } = useParams<{ id: string }>();
  const templateName = (id && templateNames[id]) || id || "Document";

  return (
    <AppLayout title="Document Builder" builderId={id}>
      {/* Top bar */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 2,
          mb: 3,
          pb: 2,
          borderBottom: `1px solid ${tokens.border}`,
        }}
      >
        <Typography variant="h6" fontWeight="bold" sx={{ color: tokens.primary, mr: 2 }}>
          {templateName}
        </Typography>
        <Button
          startIcon={<SaveIcon />}
          sx={{
            height: 40,
            borderRadius: "10px",
            border: `1px solid ${tokens.border}`,
            color: tokens.textSecondary,
            textTransform: "none",
            "&:hover": { borderColor: tokens.accent, color: tokens.accent, backgroundColor: "rgba(20,184,166,0.06)" },
          }}
        >
          Save Draft
        </Button>
        <Button
          startIcon={<VisibilityIcon />}
          sx={{
            height: 40,
            borderRadius: "10px",
            border: `1px solid ${tokens.border}`,
            color: tokens.textSecondary,
            textTransform: "none",
            "&:hover": { borderColor: tokens.accent, color: tokens.accent, backgroundColor: "rgba(20,184,166,0.06)" },
          }}
        >
          Preview
        </Button>
        <Button
          startIcon={<PictureAsPdfIcon />}
          sx={{
            height: 40,
            borderRadius: "10px",
            backgroundColor: tokens.accent,
            color: "#fff",
            fontWeight: "bold",
            textTransform: "none",
            "&:hover": { backgroundColor: tokens.accentHover },
          }}
        >
          Download PDF
        </Button>
      </Box>

      {/* Split: Form 60% | Preview 40% */}
      <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", lg: "row" } }}>
        <Box sx={{ flex: { lg: "0 0 58%" }, minWidth: 0 }}>
          <Formik
            initialValues={{
              clientName: "",
              address: "",
              agreementDate: "",
              clauses: "",
              notes: "",
            }}
            validationSchema={DocumentSchema}
            onSubmit={(values) => console.log("Document data:", values)}
          >
            {({ handleChange, values }) => (
              <Form>
                <Accordion defaultExpanded sx={{ boxShadow: "none", border: `1px solid ${tokens.border}`, borderRadius: "12px !important", mb: 2, "&:before": { display: "none" } }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontWeight: 600, color: tokens.primary }}>
                    Party Details
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <TextField fullWidth name="clientName" label="Client Name" value={values.clientName} onChange={handleChange} sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
                    <ErrorMessage name="clientName" render={(msg) => <Typography variant="caption" color="error">{msg}</Typography>} />
                    <TextField fullWidth name="address" label="Address" value={values.address} onChange={handleChange} multiline rows={2} sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
                    <TextField fullWidth name="agreementDate" label="Agreement Date" type="date" InputLabelProps={{ shrink: true }} value={values.agreementDate} onChange={handleChange} sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
                  </AccordionDetails>
                </Accordion>
                <Accordion sx={{ boxShadow: "none", border: `1px solid ${tokens.border}`, borderRadius: "12px !important", mb: 2, "&:before": { display: "none" } }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontWeight: 600, color: tokens.primary }}>
                    Terms & Conditions
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <TextField fullWidth name="clauses" label="Clauses" value={values.clauses} onChange={handleChange} multiline rows={4} sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
                  </AccordionDetails>
                </Accordion>
                <Accordion sx={{ boxShadow: "none", border: `1px solid ${tokens.border}`, borderRadius: "12px !important", mb: 2, "&:before": { display: "none" } }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontWeight: 600, color: tokens.primary }}>
                    Payment Details
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <TextField fullWidth label="Amount" type="number" sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
                    <TextField fullWidth label="Payment Method" sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
                  </AccordionDetails>
                </Accordion>
                <Accordion sx={{ boxShadow: "none", border: `1px solid ${tokens.border}`, borderRadius: "12px !important", mb: 2, "&:before": { display: "none" } }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontWeight: 600, color: tokens.primary }}>
                    Signature
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <TextField fullWidth name="notes" label="Additional Notes" value={values.notes} onChange={handleChange} multiline rows={2} sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }} />
                  </AccordionDetails>
                </Accordion>
                <Button type="submit" sx={{ mt: 2, height: 44, borderRadius: "10px", backgroundColor: tokens.accent, color: "#fff", fontWeight: "bold", textTransform: "none", boxShadow: tokens.shadowButton, "&:hover": { backgroundColor: tokens.accentHover } }}>
                  Save Draft
                </Button>
              </Form>
            )}
          </Formik>
        </Box>

        {/* Live preview - A4 style */}
        <Box
          sx={{
            flex: { lg: "0 0 38%" },
            position: { lg: "sticky" },
            top: 100,
            alignSelf: { lg: "flex-start" },
          }}
        >
          <Box
            sx={{
              backgroundColor: tokens.paper,
              boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
              borderRadius: "4px",
              minHeight: 420,
              p: 3,
              aspectRatio: "210 / 297",
              maxWidth: "100%",
              border: `1px solid ${tokens.border}`,
            }}
          >
            <Typography variant="h6" fontWeight="bold" sx={{ color: tokens.primary, mb: 2 }}>
              {templateName}
            </Typography>
            <Typography variant="body2" sx={{ color: tokens.textSecondary }}>
              Document preview updates in real time as you fill the form. Your content will appear here once you connect the builder to the preview.
            </Typography>
          </Box>
        </Box>
      </Box>
    </AppLayout>
  );
}
