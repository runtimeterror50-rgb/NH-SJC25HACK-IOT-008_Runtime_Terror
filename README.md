## ***SmartSight: Multimodal Defect Detection in Manufacturing***

### 

### **AI + IoT Based Predictive Maintenance and Quality Assurance System**



SmartSight is a multimodal AI-powered manufacturing defect detection system developed during a \*\*48-Hour National Level Hackathon\*\* organized by \*\*New Horizon College of Engineering (Oct 28–30)\*\*.



The project combines:



\- Image Analysis

\- Audio Analysis

\- Machine Log Monitoring



into a unified intelligent fusion system for:



\- Predictive Maintenance

\- Industrial Quality Assurance

\- Smart Factory Monitoring



#### **Project Overview**



Traditional defect detection systems often rely on a single monitoring source, leading to delayed fault identification and inaccurate predictions.



SmartSight solves this problem using \*\*Multimodal Sensor Fusion\*\*, where:



\- Image data detects visible physical defects

\- Audio data identifies abnormal machine sounds

\- Machine logs monitor operational anomalies



The outputs from all modalities are fused together to generate:



\- Final defect classification

\- Severity level

\- Root cause analysis

\- Maintenance recommendations



##### **Key Features**



1. Image Defect Detection



Detects:

\- Screw defects

\- Cable defects

\- Surface scratches



Technologies Used

\- TensorFlow Lite

\- Image Classification

\- Confidence-Based Prediction



2\. Audio Anomaly Detection



Identifies:

\- Grinding noises

\- Vibration anomalies

\- Mechanical wear patterns



Additional Capability

Rejects invalid audio such as:

\- Songs/music

\- Environmental noise

\- Non-machine sounds



3\. Log Monitoring System



Analyzes:

\- Temperature trends

\- Error logs

\- Operational anomalies

\- Machine status patterns



Outputs Generated

\- `alerts\_log.csv`

\- `log\_summary.json`

\- `log\_history.csv`

\- `alert\_report.txt`



4\. Fusion Engine



The fusion system combines outputs from:



\- Image model

\- Audio model

\- Log analysis



to generate a unified intelligent decision.



**Fusion Logic**



| Image | Audio | Log   | Final Decision |

|---|---|---|---|---|---|--------|-------|

| Defect| Defect| Defect| Critical       |

| Defect| Normal| Defect| Minor          |

| Normal| Normal| Normal| Normal         |



5\. Root Cause Analysis



The system identifies which parameter contributes most to the detected defect.



Example



| Camera ID | Probability | Cause |

|---|---|---|----|----|---|---|---|

| Camera 1  | 89%         | Image |

| Camera 2  | 77%         | Image |

| Camera 3  | 84%         | Image |





**Dashboard Features**



Built using Streamlit.



Dashboard Tabs

\- Overview

\- Live Monitoring

\- Analytics

\- History

\- Alerts

\- Warranty Management

\- Upload Centre



**Analytics**



\- Defect probability visualization

\- Severity tracking

\- Historical trends

\- Confidence analysis



**Alerts System**



Features:

\- Real-time alerts

\- Root cause detection

\- Maintenance recommendations

\- CSV report generation



**Warranty Monitoring**



Tracks:

\- Component lifecycle

\- Warranty expiry

\- Replacement alerts



**Backend Integration**



Uses Supabase for:

\- Inspection storage

\- Historical records

\- Alert management

\- Dashboard synchronization



#### 

##### **Project Structure**



defect\_detection/

│

├── datasets/

│   ├── fusion\_results.csv

│   ├── sample\_audio/

│   └── sample\_images/

│

├── frontend/

│   ├── dashboard\_code/

│   ├── defect\_dashboard/

│   └── lovable\_dashboard/

│

├── models/

│   ├── audio\_model.tflite

│   └── image\_model.tflite

│

├── app.py

├── requirements.txt

│

├── report/

│   └── project\_report.docx

│

└── README.md



**Technologies Used**



| Technology      | Purpose          |

| --------------- | ---------------- |

| Python          | Core Backend     |

| TensorFlow Lite | AI Inference     |

| Streamlit       | Dashboard UI     |

| Pandas          | Data Processing  |

| Matplotlib      | Graph Generation |

| Supabase        | Cloud Backend    |

| JSON / CSV      | Data Storage     |





##### **Running the Project**



1️⃣ Clone Repository



git clone <your-repository-link>



2️⃣ Navigate to Project Folder



cd defect\_detection



3️⃣ Install Requirements



pip install -r requirements.txt



4️⃣ Run Streamlit Dashboard



streamlit run app.py



###### **Outputs**



Fusion Outputs



\* `fusion\_results.csv`



Log Outputs



\* `alerts\_log.csv`

\* `log\_summary.json`

\* `log\_history.csv`

\* `alert\_report.txt`



##### **Future Enhancements**



\* Real-time IoT integration

\* Edge AI deployment

\* Mobile notifications

\* Advanced multimodal deep learning fusion

\* Automated maintenance scheduling



##### **Hackathon Information**



\* 📍 48-Hour National Level Hackathon

\* 🏫 Organized by: New Horizon College of Engineering

\* 📅 Conducted on: October 28–30



#### **Contributors**

\* Mantripragada Ramaa Gayatri

\* U Bhumika Asritha

\* Arpita I K

\* Krupa L P

\* Vandana H S



License



This project was developed for educational, research, and hackathon purposes.



Final Note



Although we did not take home the trophy, the project provided invaluable experience in:



\* Multimodal AI Systems

\* Real-time Monitoring

\* Predictive Maintenance

\* Full-Stack AI Integration

\* Team Collaboration

\* Industrial Automation Concepts



This project reflects our effort toward building intelligent manufacturing and smart factory solutions aligned with Industry 4.0 principles.



