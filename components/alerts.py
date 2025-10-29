import streamlit as st
import random
import pandas as pd
import matplotlib.pyplot as plt

def alert_tab():
    # Title of the Alerts Tab
    st.header("Final Verdict - Defect Analysis")
    
    # Simulating defect data (image, audio, and temperature)
    cameras = ['Camera 1', 'Camera 2', 'Camera 3']
    
    # Simulating defect probabilities from image, audio, and temperature models
    image_probs = [random.randint(0, 100) for _ in cameras]  # Image defect probability
    audio_probs = [random.randint(0, 100) for _ in cameras]  # Audio defect probability
    temp_probs = [random.randint(60, 100) for _ in cameras]  # Temperature reading
    
    defect_types = ['Screw', 'Cable', 'Scratch']  # Random defect types
    
    # Create a DataFrame for defect data
    defect_data = pd.DataFrame({
        'Camera': cameras,
        'Image Probability': image_probs,
        'Audio Probability': audio_probs,
        'Temperature': temp_probs,
        'Defect Type': defect_types
    })

    # Determine the most probable cause for each camera
    def determine_cause(row):
        # Find the modality with the highest probability for each camera
        max_prob = max(row['Image Probability'], row['Audio Probability'], row['Temperature'])
        
        if max_prob == row['Image Probability']:
            return "Image"
        elif max_prob == row['Audio Probability']:
            return "Audio"
        else:
            return "Temperature"
    
    defect_data['Cause'] = defect_data.apply(determine_cause, axis=1)
    
    # Display defect data in a table
    st.subheader("Defect Data with Causing Modality")
    st.write(defect_data)

    # Calculate the overall defect percentage (average of all cameras' defect probabilities)
    overall_defect_percentage = defect_data[['Image Probability', 'Audio Probability', 'Temperature']].max(axis=1).mean()
    st.write(f"Overall Defect Probability: {overall_defect_percentage:.2f}%")

    # Alert system based on overall defect probability
    if overall_defect_percentage >= 75:
        alert_type = "Critical"
        alert_message = "Immediate attention required."
        st.warning(f"⚠️ {alert_type} - {alert_message}")
    elif overall_defect_percentage >= 40:
        alert_type = "Minor"
        alert_message = "Minor defect detected. Schedule inspection."
        st.info(f"⚠️ {alert_type} - {alert_message}")
    else:
        alert_type = "Normal"
        alert_message = "All systems operating normally."
        st.success(f"✅ {alert_type} - {alert_message}")

    # Bar chart showing defect probability per camera
    st.subheader("Defect Probability Chart")
    fig, ax = plt.subplots()
    ax.bar(cameras, defect_data[['Image Probability', 'Audio Probability', 'Temperature']].max(axis=1), color='orange')
    ax.set_xlabel('Cameras')
    ax.set_ylabel('Defect Probability (%)')
    ax.set_title('Defect Probability per Camera')
    st.pyplot(fig)  # Display the bar chart

    # CSV Download: Allow user to download the defect data as CSV (including the cause column)
    st.subheader("Download Defect Data as CSV")
    csv = defect_data.to_csv(index=False)
    st.download_button(
        label="Download CSV",
        data=csv,
        file_name="defect_data_with_cause.csv",
        mime="text/csv",
    )
