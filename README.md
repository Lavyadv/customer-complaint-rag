<div align="center">

# 🤖 AI Customer Complaint Intelligence Platform

### Enterprise AI-Powered Customer Complaint Management System

Automatically classify, prioritize, analyze, and manage customer complaints using **Retrieval-Augmented Generation (RAG)**, **Google Gemini**, **FAISS**, and **FastAPI**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38BDF8?logo=tailwindcss)
![Gemini](https://img.shields.io/badge/Google-Gemini-4285F4?logo=google)
![FAISS](https://img.shields.io/badge/Vector_DB-FAISS-orange)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

# 📌 Overview

AI Customer Complaint Intelligence Platform is a **full-stack AI SaaS application** that leverages **Retrieval-Augmented Generation (RAG)** to automatically classify customer complaints, retrieve semantically similar historical cases, prioritize issues, and generate intelligent responses.

The platform combines **Google Gemini**, **Sentence Transformers**, **FAISS Vector Search**, and **FastAPI** to deliver context-aware complaint analysis with an intuitive React-based dashboard.

---

# ✨ Features

## 🤖 AI Complaint Classification

- Automatic complaint categorization
- Subcategory prediction
- Priority prediction
- Confidence score
- AI-generated explanation
- Recommended response

---

## 🔍 Retrieval-Augmented Generation (RAG)

- Semantic document retrieval
- FAISS vector database
- Sentence Transformer embeddings
- Context-aware prompting
- Similar complaint retrieval

---

## 👤 Authentication

- JWT Authentication
- Secure Login
- User Registration
- Password Hashing
- Protected APIs

---

## 📊 Dashboard

- Complaint Overview
- Recent Complaints
- Analytics
- AI Insights
- Status Tracking

---

## 📈 Analytics

- Complaint Categories
- Monthly Trends
- Priority Distribution
- Resolution Statistics
- Interactive Charts

---

## 📂 Complaint Management

- Submit Complaint
- Complaint History
- Search & Filter
- AI Analysis
- Complaint Details

---

## 📚 Knowledge Base

- Upload Company Documents
- Policies
- FAQs
- Semantic Search
- Vector Indexing

---

## 💬 AI Assistant (Upcoming)

- Complaint Drafting
- Knowledge Retrieval
- AI Suggestions
- Company Policy Search

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- shadcn/ui
- Framer Motion
- React Router
- React Hook Form
- Axios
- TanStack Query
- TanStack Table
- Recharts
- Lucide Icons

---

## Backend

- FastAPI
- Python
- SQLAlchemy
- PostgreSQL
- JWT Authentication
- REST APIs

---

## AI / Machine Learning

- Google Gemini API
- Retrieval-Augmented Generation (RAG)
- Sentence Transformers
- FAISS Vector Database
- Semantic Search
- Prompt Engineering

---

## Tools

- Git
- GitHub
- Docker (Planned)
- Postman
- VS Code

---

# 🏗 Architecture

```
                React + Tailwind CSS
                         │
                    Axios REST API
                         │
                    FastAPI Backend
                         │
      ┌──────────────────┼──────────────────┐
      │                  │                  │
 PostgreSQL         Gemini API         FAISS Vector DB
      │                  │                  │
      └────────────── RAG Pipeline ─────────┘
                         │
               AI Complaint Analysis
```

---

# 📁 Project Structure

```
customer-complaint-rag/

├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── auth/
│   ├── database/
│   ├── faiss_index/
│   ├── app.py
│   ├── rag_pipeline.py
│   └── requirements.txt
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/Lavyadv/customer-complaint-rag.git

cd customer-complaint-rag
```

---

## Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt
```

Create `.env`

```env
GEMINI_API_KEY=YOUR_API_KEY
DATABASE_URL=postgresql://username:password@localhost:5432/complaint_rag
```

Run

```bash
uvicorn app:app --reload
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 🔑 API Endpoints

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | `/register` | Register User |
| POST | `/login` | Login User |
| POST | `/classify` | AI Complaint Classification |

---

# 📷 Screenshots

Coming Soon

- Login
- Dashboard
- Complaint Analysis
- Analytics
- AI Assistant

---

# 🔮 Roadmap

- Modern SaaS UI
- AI Chat Assistant
- Knowledge Base Upload
- Admin Dashboard
- Role-Based Access Control
- Docker Deployment
- CI/CD Pipeline
- Email Notifications
- Real-time Updates

---

# 📊 Resume Highlights

- Developed a full-stack AI-powered complaint intelligence platform using **React**, **FastAPI**, **PostgreSQL**, and **Google Gemini**.
- Implemented **Retrieval-Augmented Generation (RAG)** using **Sentence Transformers** and **FAISS** for semantic complaint retrieval.
- Built secure authentication with **JWT**, complaint history management, and RESTful APIs.
- Designed a scalable architecture with reusable components and a modern SaaS-inspired frontend.

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

---

# 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

### ⭐ If you found this project helpful, consider giving it a star!

Built with ❤️ using React, FastAPI, PostgreSQL, Google Gemini & RAG

</div>
