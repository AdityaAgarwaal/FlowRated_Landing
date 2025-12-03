# Flowrated.ai - Voice AI Agent Landing Page

Flowrated is a modern, high-performance landing page for a Voice AI service. It demonstrates the capabilities of AI agents powered by Vapi, OpenAI, and n8n, featuring a real-time lead capture form and an interactive AI Script Lab.

## 🚀 Features

### 1. **Instant Call Demo**
-   **Lead Capture**: Users can enter their name and phone number to request an immediate call.
-   **Real-time Integration**: Data is stored in **Firebase Firestore** and simultaneously triggers an **n8n webhook** to initiate a Vapi voice call.
-   **Secure**: Uses Firebase Authentication (Anonymous) to secure database writes.

### 2. **AI Script Lab**
-   **Script Generation**: Users can generate high-converting sales scripts tailored to their business niche using **Google Gemini API**.
-   **Text-to-Speech Preview**: Instantly listen to the generated script using **Gemini's Text-to-Speech** capabilities with a natural-sounding voice.
-   **Interactive UI**: A sleek, glassmorphic interface for designing and previewing agent behaviors.

### 3. **Modern UI/UX**
-   **Responsive Design**: Fully responsive layout built with **Tailwind CSS v4**.
-   **Visual Effects**: Glassmorphism, smooth gradients, and micro-animations using CSS transitions.
-   **Performance**: Optimized for speed with Vite and lightweight icons from Lucide React.

## 🛠️ Tech Stack

-   **Frontend Framework**: [React](https://react.dev/) (via Vite)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **Backend / Database**: [Firebase](https://firebase.google.com/) (Firestore, Auth)
-   **AI Services**: [Google Gemini API](https://ai.google.dev/) (Text Generation & TTS)
-   **Automation**: [n8n](https://n8n.io/) (Webhook handling for Vapi calls)
-   **Icons**: [Lucide React](https://lucide.dev/)

## 📦 Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd flowrated-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Copy `.env.example` to `.env` and fill in your keys:
    ```env
    VITE_FIREBASE_API_KEY=...
    VITE_GEMINI_API_KEY=...
    VITE_N8N_WEBHOOK_URL=...
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```

## 🔧 Configuration

-   **Tailwind CSS**: Configured via `@tailwindcss/vite` plugin in `vite.config.js`.
-   **Firebase**: Initialized in `src/lib/firebase.js`.
