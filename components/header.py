import streamlit as st

def dashboard_header():
    # Add custom CSS for header style
    st.markdown("""
        <style>
            .header-container {
                background: #003366;
                color: white;
                padding: 30px;
                border-radius: 10px;
            }
            .header-container h1 {
                font-size: 2.5em;
                font-weight: bold;
            }
            .status-container {
                background-color: #0066CC;
                border-radius: 15px;
                padding: 10px;
                color: white;
                text-align: center;
            }
        </style>
    """, unsafe_allow_html=True)

    st.markdown("""
        <div class="header-container">
            <h1>Real-Time Defect Detection System</h1>
            <p>Predictive Maintenance & Quality Assurance for Manufacturing</p>
        </div>
        <div class="status-container">
            <span>System Active</span>
        </div>
    """, unsafe_allow_html=True)
