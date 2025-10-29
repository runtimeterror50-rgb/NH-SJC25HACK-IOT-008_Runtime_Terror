import streamlit as st
from components.monitoring import monitoring_tab
from components.alerts import alert_tab
from components.upload import upload_tab
from components.warranty import warranty_tab

def dashboard_tabs():
    st.sidebar.title("Navigation")
    tabs = ['Monitoring', 'Alerts', 'Upload', 'Warranty']
    
    # Add tab navigation
    selected_tab = st.sidebar.radio("Select Tab", tabs)

    # Add icons for each tab (make sure to add them)
    if selected_tab == 'Monitoring':
        monitoring_tab()
    elif selected_tab == 'Alerts':
        alert_tab()
    elif selected_tab == 'Upload':
        upload_tab()
    elif selected_tab == 'Warranty':
        warranty_tab()
