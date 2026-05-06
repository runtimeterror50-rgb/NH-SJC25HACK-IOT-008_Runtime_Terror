import streamlit as st
import tensorflow as tf
import numpy as np
from PIL import Image
import pandas as pd
import io

# Load the TensorFlow Lite model for image
interpreter = tf.lite.Interpreter(model_path="image_model.tflite")
interpreter.allocate_tensors()

# Get input and output tensors
input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()

# Function to preprocess the image (resize and normalize)
def preprocess_image(image):
    image = image.resize((224, 224))  # Resize to 224x224 (assuming model requires this)
    image = np.array(image) / 255.0  # Normalize to [0, 1]
    image = np.expand_dims(image, axis=0)  # Add batch dimension
    return image.astype(np.float32)

# Function to run inference on the image
def run_image_inference(image):
    preprocessed_image = preprocess_image(image)
    interpreter.set_tensor(input_details[0]['index'], preprocessed_image)
    interpreter.invoke()
    output = interpreter.get_tensor(output_details[0]['index'])
    return output

# Function to analyze logs based on error keywords
def analyze_logs(log_data):
    errors = ["error", "fail", "critical", "shutdown"]
    log_data = log_data.lower()  # Make log data case insensitive
    for error in errors:
        if error in log_data:
            return f"Alert: Found '{error}' in the logs!"  # Return alert message
    return "No critical issues detected in logs."

# Streamlit UI for image and log uploads
def upload_files():
    st.title("Defect Detection Using Image and Log Files")
    
    # Image file upload
    image_file = st.file_uploader("Choose an image...", type=["jpg", "png", "jpeg"])
    
    # Log file upload
    log_file = st.file_uploader("Upload log file...", type=["txt", "csv"])

    if image_file:
        # Process image file
        image = Image.open(image_file)
        st.image(image, caption="Uploaded Image", use_column_width=True)
        
        # Run inference on the image
        output = run_image_inference(image)
        st.write("Model Output (Image):")
        st.write(output)

        # Assuming the output is class probabilities, display prediction and confidence
        prediction = np.argmax(output)  # Get the class with highest probability
        st.write(f"Predicted Class: {prediction}")
        st.write(f"Confidence: {output[0][prediction]:.2f}")

    if log_file:
        # Read and process log file
        log_data = log_file.read().decode('utf-8')
        st.text_area("Log File Content", log_data, height=200)

        # Analyze the log file
        log_analysis = analyze_logs(log_data)
        st.write(f"Log Analysis: {log_analysis}")

# Run the Streamlit app
if __name__ == "__main__":
    upload_files()
