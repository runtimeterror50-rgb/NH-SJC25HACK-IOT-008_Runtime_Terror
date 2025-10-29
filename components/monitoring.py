import streamlit as st
import random  # Importing random module to generate random data
import matplotlib.pyplot as plt

def monitoring_tab():
    st.header("Live Monitoring Feed")

    # Simulate trend data (defect probabilities over time)
    timestamps = [f"Time {i}" for i in range(1, 11)]
    defect_probs = [random.randint(0, 100) for _ in timestamps]  # Generate random defect probabilities for the chart
    
    # Plotting the trend data using Matplotlib
    fig, ax = plt.subplots()
    ax.plot(timestamps, defect_probs, marker='o', color='blue', linestyle='-', linewidth=2)
    ax.set_xlabel('Time (minutes)')
    ax.set_ylabel('Defect Probability')
    ax.set_title('Defect Probability Trend Over Time')

    st.pyplot(fig)  # Display the plot
