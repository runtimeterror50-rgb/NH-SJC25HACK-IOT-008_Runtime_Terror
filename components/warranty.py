import streamlit as st

warranties = [
    {"component_name": "M8 Hex Bolt", "status": "Active", "days_remaining": 78},
    {"component_name": "Power Cable 5mm", "status": "Expiring Soon", "days_remaining": 15},
    {"component_name": "M10 Socket Head Cap", "status": "Expired", "days_remaining": -14}
]

def warranty_tab():
    st.header("Component Warranty Management")

    for warranty in warranties:
        st.write(f"**{warranty['component_name']}**")
        st.write(f"Status: {warranty['status']}")
        st.write(f"Days Remaining: {warranty['days_remaining']}")
