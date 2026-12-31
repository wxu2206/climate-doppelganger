import { ErrorBoundary } from '@sentry/react';
import { initializeMonitoring } from './monitoring';
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
initializeMonitoring();
createRoot(document.getElementById("root")!).render(<ErrorBoundary fallback={<main role="alert">The climate explorer could not render. Reload to try again.</main>}><App /></ErrorBoundary>);
