
<div align="center">

  <h1>WhoLeaked.me?</h1>
  <p><strong>Take control of your digital footprint. An AI-powered privacy dashboard to detect data breaches, assess your risk, and secure your online identity.</strong></p>
  
  <p>
    <a href="#-core-features">Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-contributing">Contributing</a>
  </p>

  ![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript)
  ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css)
  ![Gemini AI](https://img.shields.io/badge/Gemini_API-1.x-purple?style=for-the-badge&logo=google-gemini)

---

`WhoLeaked.me?` is an interactive, multi-page web application designed to empower users in the fight for digital privacy. It leverages the power of Google's Gemini AI to simulate scans for exposed user information across public breach datasets, presenting the findings in a comprehensive and actionable privacy dashboard. The app doesn't just show you the problem—it guides you toward the solution.

<img width="1872" height="857" alt="Screenshot 2025-10-27 10 28 22 PM" src="https://github.com/user-attachments/assets/56b1a8a1-3e2b-44e0-9ac3-fc4e7c9fa176" />
<img width="1892" height="852" alt="Screenshot 2025-10-27 10 28 33 PM" src="https://github.com/user-attachments/assets/1eef4e49-78a1-4a42-abe3-4590e9b650c9" />
<img width="1892" height="852" alt="Screenshot 2025-10-27 10 28 40 PM" src="https://github.com/user-attachments/assets/c6a81e34-c418-44ff-9041-5a846a3c6252" />
<img width="1892" height="852" alt="Screenshot 2025-10-27 10 29 02 PM" src="https://github.com/user-attachments/assets/8af84f89-8954-4477-93c9-d50eb6220269" />


## 🎯 Core Features

-   **🔍 AI-Powered Breach Check**: Enter an email, phone number, or username to instantly simulate a scan for data breaches.
-   **📊 Interactive Dashboard**: Visualize your exposure with a dynamic risk score gauge, privacy grade (A-F), breach timeline, and data breakdown charts.
-   **💡 Actionable Recommendations**: Get clear, prioritized steps to take after a breach, such as changing passwords and enabling 2FA.
-   **🤖 AI Privacy Assistant**: A built-in chatbot, powered by Gemini, to answer your questions about cybersecurity, explain breach impacts, and offer personalized security tips.
-   **🔐 Password Safety Center**: Check if your passwords have been exposed in known breaches (using a privacy-preserving k-anonymity model) and assess password strength in real-time.
-   **📫 Takedown Center**: Identify data brokers who might have your information and use pre-generated templates (GDPR/CCPA) to request data removal.
-   **🛡️ Dark Web Monitor (PRO)**: A simulated premium feature for continuous monitoring of dark web forums and marketplaces for your credentials.
-   **📚 Educational Resources**: An in-app library of articles and guides on topics like creating strong passwords, recognizing phishing scams, and using VPNs.
-   **⚙️ Account Management**: A dedicated page to manage your profile, notification preferences, and subscription status.
-   **🎨 Sleek & Modern UI**: A professionally designed interface with a tech-inspired dark theme, built for a seamless user experience.

## 🛠️ Tech Stack

This project is built with a modern, performant, and scalable technology stack.

-   **Frontend**:
    -   [**React 19**](https://react.dev/): For building a dynamic and component-based user interface.
    -   [**TypeScript**](https://www.typescriptlang.org/): For static typing, enhancing code quality and developer experience.
    -   [**Tailwind CSS**](https://tailwindcss.com/): A utility-first CSS framework for rapid and custom UI development.
    -   [**Recharts**](https://recharts.org/): For creating beautiful and interactive data visualizations.
-   **Artificial Intelligence**:
    -   [**Google Gemini API**](https://ai.google.dev/): The core AI engine for simulating breach data, powering the AI assistant, and providing intelligent insights.
-   **Build & Development**:
    -   **Vite**: A next-generation frontend tooling for a blazing-fast development experience.

## 🚀 Getting Started

Follow these instructions to get a local copy of the project up and running on your machine for development and testing purposes.

### Prerequisites

-   Node.js (v18.x or later)
-   npm, yarn, or pnpm

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/who-leaked-me.git
    cd who-leaked-me
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**
    You need a Google Gemini API key to use the application's AI features.

    -   Sign up for a free API key at [Google AI Studio](https://makersuite.google.com/).
    -   Create a file named `.env` in the root of the project.
    -   Add your API key to the `.env` file:
        ```env
        API_KEY=YOUR_GEMINI_API_KEY_HERE
        ```
    > **Note**: This project's code expects the API key to be available via `process.env.API_KEY`. The setup in the template might be configured to use this variable directly.

4.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The application should now be running on `http://localhost:5173` (or another port if 5173 is in use).

## 📁 Project Structure

The project follows a standard component-based structure to keep the codebase organized and maintainable.

```
/
├── public/                # Static assets
├── src/
│   ├── components/        # Reusable React components (Sidebar, Header, etc.)
│   │   ├── icons/         # SVG icon components
│   │   └── ...
│   ├── services/          # API service calls (e.g., geminiService.ts)
│   ├── constants.ts       # Mock data and constants
│   ├── types.ts           # TypeScript type definitions
│   ├── App.tsx            # Main application component and routing logic
│   └── index.tsx          # Entry point of the React application
├── .env                   # Environment variables (API Key) - Untracked
├── index.html             # Main HTML file
├── package.json           # Project dependencies and scripts
└── README.md              # You are here!
```

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1.  **Fork the Project**
2.  **Create your Feature Branch** (`git checkout -b feature/AmazingFeature`)
3.  **Commit your Changes** (`git commit -m 'Add some AmazingFeature'`)
4.  **Push to the Branch** (`git push origin feature/AmazingFeature`)
5.  **Open a Pull Request**

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🙏 Acknowledgements

-   **Unsplash** for the beautiful background image on the dashboard.
-   **HaveIBeenPwned** for the inspiration behind breach checking services.
-   The creators of the amazing open-source libraries used in this project.

