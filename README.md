# Cross-Modal-Deepfake-Detection-using-Audio-and-Video-Features

This project presents a multimodal deepfake detection system that analyzes both video and audio information to identify manipulated multimedia content. Unlike traditional approaches that rely on a single modality, the proposed system combines visual and audio features to improve detection accuracy and robustness.

The system classifies uploaded media into the following categories:
* FakeVideo-FakeAudio
* FakeVideo-RealAudio
* RealVideo-FakeAudio
* RealVideo-RealAudio


## Technology Stack:
### Programming Language
* Python
### Frameworks
* Flask
* PyTorch
* Torchvision
### Libraries
* OpenCV
* NumPy
* Librosa
* MoviePy
* Matplotlib
* Scikit-learn
### Frontend
* HTML
* CSS
* JavaScript
* Bootstrap
### Database
* SQLite


## Models Implemented
### ResNet18-LSTM-MM
* ResNet18 for spatial feature extraction
* LSTM for temporal sequence learning
* Higher accuracy

### LiteCNN-TAP-MM
* Lightweight CNN architecture
* Temporal Average Pooling
* Faster inference and deployment


## Performance
* Accuracy: 97.78%
* High Precision
* High Recall
* High F1-Score

The results demonstrate that combining audio and visual features significantly improves deepfake detection performance compared to unimodal approaches.

## Project Structure
project/
├── Model/
├── static/
├── templates/
├── app.py
└── DeepFake.ipynb

## Authors
V. Bindu Sri
K. Srikanth
Department of Information Technology
Mahatma Gandhi Institute of Technology (MGIT)
