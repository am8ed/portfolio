import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PROJECTS, SITE } from './seo.js'

// WebMCP API Implementation (Chrome/W3C WebMCP Standard)
if (typeof window !== 'undefined') {
  if (!navigator.modelContext) {
    navigator.modelContext = {
      provideContext: (ctx) => {
        window.__webMcpContext = ctx;
      },
      tools: []
    };
  }

  if (typeof navigator.modelContext.provideContext === 'function') {
    try {
      navigator.modelContext.provideContext({
        tools: [
          {
            name: "get_amged_projects",
            description: "Get list of featured projects created by Amged Sayed",
            inputSchema: {
              type: "object",
              properties: {}
            },
            execute: async () => ({ projects: PROJECTS })
          },
          {
            name: "contact_amged_sayed",
            description: "Get official contact details for Amged Sayed",
            inputSchema: {
              type: "object",
              properties: {}
            },
            execute: async () => {
              return {
                name: SITE.name,
                email: SITE.email,
                github: SITE.github,
                linkedin: SITE.linkedin,
                website: SITE.url
              };
            }
          }
        ]
      });
    } catch (e) {
      console.warn("WebMCP initialization notice:", e);
    }
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
