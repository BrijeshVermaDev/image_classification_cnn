import React, { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Box,
} from "@mui/material";

const App: React.FC = () => {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    class: string;
  } | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handlePredict = async () => {
    if (!image) return;

    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("file", image);

    try {
      const res = await fetch("http://127.0.0.1:5000/image-classification/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setResult({
        class: data.label
      });
    } catch (error) {
      console.error("Prediction error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card sx={{ borderRadius: 4, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Image Classifier
          </Typography>

          {/* Upload Button */}
          <Button
            variant="contained"
            component="label"
            fullWidth
            sx={{ mb: 2 }}
          >
            Upload Image
            <input type="file" hidden onChange={handleImageChange} />
          </Button>

          {/* Image Preview */}
          {preview && (
            <Box>
              <img
                src={preview}
                alt="preview"
                style={{
                  width: "100%",
                  maxHeight: 250,
                  objectFit: "contain",
                  borderRadius: 12,
                }}
              />
            </Box>
          )}

          {/* Predict Button */}
          <Button
            variant="contained"
            color="primary"
            fullWidth
            disabled={!image || loading}
            onClick={handlePredict}
          >
            {loading ? <CircularProgress size={24} /> : "Predict"}
          </Button>

          {/* Result */}
          {result && (
            <Box >
              <Typography variant="h6">
                Prediction: <b>{result.class}</b>
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default App;