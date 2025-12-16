# Flowrated.ai - Voice AI Agent Landing Page

Flowrated is a modern, high-performance landing page for a Voice AI service. It demonstrates the capabilities of AI agents powered by Vapi, featuring a real-time instant call demo and a sleek, transparent UI.

## 🚀 Features

### 1. **Instant Call Demo**
-   **International Support**: Users can select their country code and enter their phone number.
-   **Direct Integration**: Directly initiates calls via the **Vapi API** using a secure serverless backend, removing the dependency on third-party automation tools like n8n.
-   **Real-time Feedback**: Instant visual confirmation when the call is queued.

### 2. **Modern & Transparent UI**
-   **Splash Screen Aesthetic**: A visually striking "splash screen" hero section with complex gradient layers and texture overlays.
-   **Glassmorphism**: Extensive use of glassmorphism (transparency + blur) for cards, navbars, and form elements.
-   **Animations**: "Shine" text effects, pulse animations, and smooth transitions.
-   **Responsive**: Fully optimized for mobile and desktop screens.

## 🛠️ Tech Stack

-   **Frontend Framework**: [React](https://react.dev/) (via Vite)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **Voice AI**: [Vapi](https://vapi.ai/) (Direct API Integration)
-   **Backend**: Node.js Serverless Function (`api/call.js`)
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
    Create a `.env` file and add your Vapi Private Key:
    ```env
    VAPI_PRIVATE_KEY=your_vapi_private_key
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    *Note: Local development uses a custom Vite middleware to proxy API calls, simulating the production serverless environment.*

## 🔧 Deployment

The project is ready for deployment on Vercel.

1.  Push to your GitHub repository.
2.  Import the project into Vercel.
3.  **Crucial**: Add the `VAPI_PRIVATE_KEY` environment variable in the Vercel project settings.
