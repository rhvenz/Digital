ZhenzHub — Tools Workspace + Notification Center

Update:
- Image Workspace: selected-image metadata (filename, dimensions, size, format), existing before/after comparison slider, and result workspace heading.
- Notification Center: persistent local notifications, unread badge, mark-all-read, clear-all, and notifications for HD Foto and AM Prem completion/failure.
- Aurora Gradient design tokens: violet, blue, and cyan palette with coordinated light/dark surfaces, glass panels, focus-friendly controls, and responsive notification panel.
- PWA cache version bumped to refresh updated assets.

Privacy:
- Notifications are stored locally in this browser only.
- AM Prem email addresses and magic links are not stored in notification history.
- HD Foto image processing remains local in the browser.

Deployment:
Upload all files and folders from this ZIP to the Netlify site root. No npm install or npm start is required for the static frontend. Keep the netlify/functions/am-prem.js function in the deployed project if AM Prem is still used.
