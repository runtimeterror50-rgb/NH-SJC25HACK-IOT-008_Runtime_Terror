import streamlit as st
from components.header import dashboard_header
from components.tabs import dashboard_tabs

# Add custom CSS for styling the app
st.markdown("""
    <style>
        .header {
            background: #2e3a59;
            padding: 20px;
            border-radius: 5px;
            color: white;
            text-align: center;
        }
        
        .stButton>button {
            background-color: #0066CC;
            color: white;
            border-radius: 5px;
            font-weight: bold;
        }
        
        .stButton>button:hover {
            background-color: #004b99;
        }

        .stAlert {
            border-radius: 10px;
            padding: 15px;
            font-weight: bold;
        }

        .stProgressBar {
            background-color: #0066CC;
        }

        .card-title {
            color: #2e3a59;
            font-weight: bold;
        }

        .stTextInput input {
            border-radius: 5px;
        }

        .stSelectbox select {
            border-radius: 5px;
            padding: 5px;
        }

        .stRadio>label {
            font-weight: bold;
        }
        
        /* Sidebar Styling */
        .sidebar .sidebar-content {
            background-color: #f5f5f5;
            padding: 10px;
            border-radius: 5px;
        }

        .stSelectbox>div {
            margin-bottom: 15px;
        }

    </style>
""", unsafe_allow_html=True)


# Main function that controls the layout and structure of the app
def main():
    # Display the header section
    dashboard_header()  
    
    # Display the tab-based navigation
    dashboard_tabs()

# Run the app if this script is executed
if __name__ == "__main__":
    main()
