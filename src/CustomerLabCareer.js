import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  Box,
  FormControl,
  InputLabel,
  Typography,
} from "@mui/material";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];
const CustomerLabCareer = () => {
  const [open, setOpen] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [schemas, setSchemas] = useState([]);
  const [selectedSchema, setSelectedSchema] = useState("");

  const handleAddSchema = () => {
    if (selectedSchema) {
      const selectedLabel = schemaOptions.find(
        (opt) => opt.value === selectedSchema
      )?.label;

      setSchemas([...schemas, { key: selectedSchema, label: selectedLabel }]);
      setSelectedSchema(""); // reset dropdown
    }
  };

  const handleSchemaChange = (index, newValue) => {
    const updatedSchemas = [...schemas];
    const newLabel = schemaOptions.find((opt) => opt.value === newValue)?.label;
    updatedSchemas[index] = { key: newValue, label: newLabel };
    setSchemas(updatedSchemas);
  };

  const handleSaveSegment = async () => {
    const payload = {
      segment_name: segmentName,
      schema: schemas.map((s) => ({ [s.key]: s.label })),
    };

    console.log("Payload to send:", payload);

    // Example: send to backendh
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await response.json();
      console.log("Server Response:", data);
      alert("Segment saved successfully!");
    } catch (err) {
      console.error("Error saving segment:", err);
    }

    setOpen(false);
    setSegmentName("");
    setSchemas([]);
  };

  const availableOptions = schemaOptions.filter(
    (opt) => !schemas.some((s) => s.key === opt.value)
  );

  return (
    <div style={{ padding: "40px" }}>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Save Segment
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Saving Segment</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2 }}>Enter the Name of the Segment</Typography>
          <TextField
            label="Name of the segment"
            variant="outlined"
            fullWidth
            value={segmentName}
            onChange={(e) => setSegmentName(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Typography sx={{ mb: 1 }}>
            To save your segment, add schemas to build the query
          </Typography>

          {/* Blue box container */}
          <Box
            sx={{
              border: "2px solid #1976d2",
              borderRadius: "8px",
              padding: "16px",
              mb: 2,
              backgroundColor: "#e3f2fd",
            }}
          >
            {schemas.map((schema, index) => (
              <FormControl fullWidth sx={{ mb: 2 }} key={index}>
                <InputLabel>Select schema</InputLabel>
                <Select
                  value={schema.key}
                  label="Select schema"
                  onChange={(e) => handleSchemaChange(index, e.target.value)}
                >
                  {schemaOptions.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            ))}

            {/* Dropdown to add new schema */}
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Add schema to segment</InputLabel>
              <Select
                value={selectedSchema}
                label="Add schema to segment"
                onChange={(e) => setSelectedSchema(e.target.value)}
              >
                {availableOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Typography
              sx={{
                color: "#007FFF",
                cursor: "pointer",
                fontWeight: 500,
                "&:hover": { textDecoration: "underline" },
              }}
              onClick={handleAddSchema}
            >
              + Add new schema
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)} color="error">
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSaveSegment}
            disabled={!segmentName || schemas.length === 0}
          >
            Save the Segment
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CustomerLabCareer;
