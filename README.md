# ⚛️ QuantumDx — Hybrid Quantum-Classical ML Early Disease Detection Platform

> **Intelligent Clinical Screening & Diagnostic Safety Gateway Powered by Hybrid Quantum Machine Learning**  
> *Developed for Advanced Clinical Diagnostic Decision Support*

[![Live Website](https://img.shields.io/badge/Live%20Demo-quantumdx.onrender.com-0D7C7A?style=for-the-badge&logo=render)](https://quantumdx.onrender.com)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/mahesh-palaparthi/QuantumDx-Hybrid-QML)
[![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite%208-61dafb?logo=react)](https://react.dev/)
[![FastAPI](https://img.shields.io/badge/ML%20Engine-FastAPI-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Node.js](https://img.shields.io/badge/Gateway-Node.js%20Express%205-339933?logo=node.js)](https://nodejs.org/)
[![PennyLane](https://img.shields.io/badge/Quantum%20Backend-PennyLane%20default.qubit-ffd21e?logo=pennylane)](https://pennylane.ai/)
[![scikit-learn](https://img.shields.io/badge/Classical%20ML-scikit--learn-f7931e?logo=scikit-learn)](https://scikit-learn.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 🔗 Quick Links for Evaluators
- 🌐 **Live Web Application:** [https://quantumdx.onrender.com](https://quantumdx.onrender.com)
- ⚙️ **Live Quantum-ML Engine API:** [https://quantumdx-engine.onrender.com](https://quantumdx-engine.onrender.com)
- 📂 **GitHub Repository:** [https://github.com/mahesh-palaparthi/QuantumDx-Hybrid-QML](https://github.com/mahesh-palaparthi/QuantumDx-Hybrid-QML)

---

## 🌟 Key Platform Innovations

### 1. ⚛️ 4-Qubit QSVM ZZ Feature Map Circuit Explorer
- Interactive visualizer for the authentic **Havlíček et al. (Nature 2019)** ZZ Feature Map state-preparation ansatz:
  $$U_{\Phi(\mathbf{x})} = \big[U_{\Phi(\mathbf{x})} H^{\otimes 4}\big]^2$$
- Maps real patient clinical features into exact rotation angles in real-time:
  - **Single-qubit phase rotations:** $\phi_i = 2 \cdot x_i$ radians on $R_z$ gates
  - **Two-qubit $ZZ$ entangling interactions:** $\phi_{ij} = 2 \cdot (\pi - x_i)(\pi - x_j)$ radians on $R_{zz}$ gates
- Interactive gate inspector displaying Bloch sphere rotations, radians, degrees, and clinical feature sources.

### 2. 🩺 4 Comprehensive Clinical Diagnostic Pathways
1. **Early Stage Diabetes:** 251 real patient records (*Sylhet Diabetes Hospital*), evaluated via Tuned SVM (RBF) and 4-Qubit Quantum Neural Network (QNN).
2. **Pediatric Malnutrition:** Anthropometric diagnostic screening based on WHO/UNICEF growth standards (Severe Acute Malnutrition vs Healthy Growth).
3. **Cardiovascular / Heart Disease:** 270 clinical hemodynamic patient records (*Statlog Cleveland Clinic*), evaluated via Logistic Regression and 4-Qubit Variational Quantum Classifier (VQC).
4. **Wisconsin Breast Cancer (WDBC):** 569 fine-needle aspirate biopsy cases (*UCI ML Repository*) with all 30 standard clinical cytopathology features evaluated via Deep MLP and QSVM Hilbert Kernel.

### 3. 🛡️ Tri-State Clinical Consensus Verdict & Quantum Safety Gate
- Moves beyond a single probabilistic risk meter to an actionable **Tri-State Verdict**:
  - **Positive (Dual Confirmed):** Both Classical ML and Quantum VQC agree on elevated risk.
  - **Negative (Dual Confirmed):** Both systems verify normal baseline parameters.
  - **Inconclusive (Safety Gate Active):** When Classical and Quantum systems diverge ($\Delta \ge 45\%$), the safety gate trips automatically to recommend confirmatory clinical lab testing, preventing false negatives.

### 4. 🧬 Explainable AI (XAI) & Diagnostic Transparency
- Real-time feature attribution with connected XAI importance ranking.
- Compares risk factors vs protective factors to explain *why* the models arrived at their conclusion.
- Interactive decision matrix, quantum circuit simulation, and instant 1-click clinical PDF report generation.

### 5. 🔐 Zero-Cloud Dependency PBKDF2 Clinical Authentication
- Standalone authentication with role-based clinical accounts.
- Cryptographic PBKDF2-SHA512 password hashing (100,000 iterations, random salt, `timingSafeEqual`) with HMAC-SHA256 signed session tokens (7-day expiry).

---

## 🏛️ System Architecture

```
[React 19 Frontend (Vite 8)]
      │
      ├── 1. Verified Clinical Cohort Picker: Authentic dataset cases
      │
      ├── 2. Node.js Express 5 Gateway: PBKDF2/HMAC Auth, Cache & Fallback (inference.js)
      │      │
      │      └── 3. Python FastAPI Engine:
      │             ├── Classical ML: Logistic Regression, Calibrated RBF SVM, Random Forest, MLP
      │             └── PennyLane default.qubit Simulator:
      │                 ├── VQC (BasicEntanglerLayers) & QNN (StronglyEntanglingLayers) — serving
      │                 ├── QSVM (ZZ Feature Map Kernel) — benchmarking
      │                 └── QAOA (8-qubit QUBO) — Heart Disease feature selection
      │
      ├── 4. Dual Consensus Matrix & Quantum Disagreement Safety Gating
      │
      ├── 5. Tri-State Clinical Consensus Verdict (Positive / Negative / Inconclusive)
      │
      └── 6. Illustrative ZZ-Feature Map Explorer & Rule-Based Clinical XAI Panel
             (Offline SHAP & Gaussian perturbation computed in qmldd/explain.py)
```

---

## 🔬 Verified Benchmark Performance (`results/*.json`)

All models within each dataset were evaluated on identical **4-dimensional features** (`random_state=42`) using PennyLane's `default.qubit` simulator:

| Condition / Dataset | Classical Best (4D) | Classical Acc | Classical Sens | Quantum Model (4 Qubits) | Quantum Acc | Quantum ROC-AUC |
|---|---|---|---|---|---|---|
| **Breast Cancer** (*UCI WDBC, 569*) | Logistic Regression | **98.60%** | **96.23%** | QSVM (`n_train=100`) / VQC (serving) | **93.71%** / 63.64% | **0.9964** / 0.7138 |
| **Heart Disease** (*Statlog, 270 — PCA*) | Logistic Regression / SVM | **88.24%** | **90.00%** | QSVM (`n_train=100`) / VQC (serving) | **82.35%** / 69.12% | **0.9009** / 0.8018 |
| **Heart Disease** (*Statlog, 270 — QAOA 8Q*) | Logistic Regression / MLP | **88.24%** | **93.33%** | QSVM (`n_train=100`) / VQC (serving) | **83.82%** / 66.18% | **0.8860** / 0.7377 |
| **Pima Diabetes** (*OpenML, 768*) | Calibrated SVM | 71.88% | 46.27% | **QSVM** (`n_train=100`) / VQC | **72.92%** / 57.29% | 0.7350 / 0.6103 |
| **Early Stage Diabetes** (*Sylhet, 251 unique*) | Calibrated SVM | **80.39%** | **80.00%** | QNN (29p) / QSVM / VQC | **76.47%** / 74.51% / 62.75% | **0.9143** / 0.8625 / 0.7286 |
| **Child Malnutrition** (*WHO/UNICEF, 1,658*) | *Pending re-run* | *Not verified* | *Not verified* | *Pending re-run* | *Not verified* | *Not verified* |

> *Honesty notes:* Real quantum hardware (IBM QPU) execution is prepared optionally in `ibm_quantum_runner.py` (OpenQASM 3.0 export) but is not run by default; no QPU results are logged in this repo. When `quantumdx-engine` is asleep on Render free tier, `backend/inference.js` provides a fast classical approximation fallback. `results/child_malnutrition.json` is pending re-verification via `qmldd/pipeline.py`.

---

## 🚀 Local Development Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/mahesh-palaparthi/QuantumDx-Hybrid-QML.git
cd QuantumDx-Hybrid-QML
```

### 2. Set Up Python Quantum-ML Engine
```bash
pip install -r requirements.txt
python -m uvicorn python_api:app --host 127.0.0.1 --port 8000
```

### 3. Set Up Node.js Gateway Server
```bash
cd backend
npm install
node server.js
```

### 4. Set Up Frontend
```bash
cd ../frontend
npm install
npm run dev
```

Open your browser at `http://localhost:5174/` or `http://localhost:5173/`.

---

## 📜 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
