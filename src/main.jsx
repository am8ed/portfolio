import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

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
            execute: async () => {
              return {
                projects: [
                  { name: "Dealers State Real Estate Marketplace", url: "https://dealersstate.com" },
                  { name: "3atlan Roadside Assistance", url: "https://3atlan.am8ed.site" },
                  { name: "WA-Sender WhatsApp Automation", url: "https://wa-sender.am8ed.site" },
                  { name: "Sham Tours Travel Platform", url: "https://shamtours.am8ed.site" }
                ]
              };
            }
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
                name: "Amged Sayed",
                email: "amgd.sayed@gmail.com",
                github: "https://github.com/am8ed",
                linkedin: "https://linkedin.com/in/amged-sayed",
                website: "https://am8ed.site"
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
