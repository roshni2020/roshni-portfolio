# API Contracts & Backend Integration Plan

## Overview
This document outlines the API contracts, data models, and integration points between frontend and backend for Roshni's AI Engineer Portfolio.

## Current Mock Data (frontend/src/mock.js)
- Profile data (name, title, email, phone, links, resume URL)
- Education history
- Work experience
- Projects (3 detailed projects)
- Skills (categorized)
- Certifications
- Research interests & current focus
- Chatbot responses (keyword-based mock)

## Backend Implementation Plan

### 1. Contact Form Submission API
**Endpoint:** `POST /api/contact`

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "id": "contact_message_id"
}
```

**Database Model:** `ContactMessage`
- id: string (UUID)
- name: string
- email: string
- subject: string
- message: string
- timestamp: datetime
- read: boolean (default: false)

---

### 2. Portfolio Analytics API
Track page views and visitor statistics.

**Endpoint:** `POST /api/analytics/track`

**Request Body:**
```json
{
  "page": "string",
  "action": "string",
  "timestamp": "datetime"
}
```

**Response:**
```json
{
  "success": true
}
```

**Database Model:** `Analytics`
- id: string (UUID)
- page: string
- action: string
- timestamp: datetime
- user_agent: string (optional)
- ip_address: string (optional)

**Endpoint:** `GET /api/analytics/summary`

**Response:**
```json
{
  "total_views": 0,
  "page_views": {
    "home": 0,
    "projects": 0,
    "skills": 0,
    "about": 0,
    "certifications": 0,
    "contact": 0
  },
  "recent_visits": []
}
```

---

### 3. Chatbot API (Ready for LLM Integration)
Currently using mock responses in frontend. Backend API structure ready for future OpenAI integration.

**Endpoint:** `POST /api/chatbot/message`

**Request Body:**
```json
{
  "message": "string",
  "conversation_id": "string (optional)"
}
```

**Response:**
```json
{
  "response": "string",
  "conversation_id": "string"
}
```

**Database Model:** `ChatConversation`
- id: string (UUID)
- conversation_id: string
- user_message: string
- bot_response: string
- timestamp: datetime

**Implementation Notes:**
- Phase 1: Use mock responses (same logic as frontend)
- Phase 2: Integrate OpenAI API when user provides API key
- Store conversation history for analytics

---

### 4. Admin Dashboard API (Optional Future Enhancement)
View contact messages and analytics.

**Endpoint:** `GET /api/admin/messages`
- Requires authentication
- Returns all contact messages

**Endpoint:** `PATCH /api/admin/messages/:id/read`
- Mark message as read

---

## Frontend Integration Points

### Files to Update:
1. **src/pages/Contact.jsx**
   - Replace form alert with actual API call to `/api/contact`
   - Show success/error toast notifications
   - Clear form on success

2. **src/components/ChatBot.jsx** (Optional - Future)
   - Replace `getChatbotResponse()` with API call to `/api/chatbot/message`
   - Add conversation_id management
   - Handle loading states

3. **src/App.js or Layout.jsx** (Optional)
   - Add analytics tracking on page navigation
   - Call `/api/analytics/track` on route changes

---

## Backend File Structure
```
/app/backend/
├── server.py (main FastAPI app)
├── models/
│   ├── contact.py (ContactMessage model)
│   ├── analytics.py (Analytics model)
│   └── chat.py (ChatConversation model)
├── routes/
│   ├── contact.py (contact endpoints)
│   ├── analytics.py (analytics endpoints)
│   └── chatbot.py (chatbot endpoints)
└── utils/
    └── responses.py (chatbot mock responses)
```

---

## Implementation Priority
1. ✅ Contact form submission (HIGH - user requested)
2. ✅ Basic error handling and validation
3. ⚪ Analytics tracking (MEDIUM - nice to have)
4. ⚪ Chatbot backend API structure (LOW - mock works for now)

---

## Environment Variables Required
No additional env vars needed for Phase 1.
For future LLM integration:
- `OPENAI_API_KEY` (when user ready to upgrade chatbot)

---

## Testing Checklist
- [ ] Contact form submission saves to MongoDB
- [ ] Contact form validation (email format, required fields)
- [ ] Error handling for duplicate/spam submissions
- [ ] CORS configured correctly for frontend
- [ ] Backend logs contact submissions
