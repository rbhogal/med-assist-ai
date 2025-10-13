# MedAssist Chatbot & Booking

An AI-powered medical assistant chatbot and appointment scheduler. It helps answer patients's frequently asked questions and quickly books appointments through the booking page.
<br><br>
<div align="center" width="600">
  <img src="https://raw.githubusercontent.com/rbhogal/med-assist-ai/refs/heads/main/public/screenshots/med-assist-chat.png" alt="Med Assist Chat Screenshot" width="600"/>
</div>

### Try Demo: 
https://med-assist-ai.vercel.app/

### Django Backend Repo
https://github.com/rbhogal/med-assist-ai-backend

## ✨ Demo Features

- **ChatGPT-4.1** powered chatbot answering FAQs (via OpenAI API)
- **Appointment Booking Calender** (via Google Calender API)
- **Rate limiting** with Upstash Redis (e.g., 20 requests per 8 hours)
- **Django Admin Dashboard**: https://med-assist-ai-backend-u6j6.onrender.com/admin/

## 🛠️ Tech Stack

- **Frontend**: Next.js
- **Backend**: ~~Server Actions / API routes~~ Replaced with Django
- **AI**: OpenAI GPT-4.1 API
- **Booking API:** Google Calendar API (For demo)
- **UI Components**: Tailwind CSS + shadcn/ui
- **PostgreSQL (Supabase)**: Database
- **Caching & Rate Limiting**: Redis (Upstash)
- **Backend Deployment**: Render
- **Frontend Deployment**: Vercel

## 🗓️ Planned Features
- ~~**Login** using Clerk for user authentication~~ Used Django for auth
- ~~**Admin Dashboard** to view patients and update incoming appointments~~ Django Admin
- ~~**Backend Storage** Right now, I’m just using localStorage and it works totally fine for a simple MVP. But I’m planning to switch to Django + PostgreSQL (mostly because I’m learning Python and want the full-stack practice). That said, if you just want to get something working fast, Django is probably overkill. I’d recommend something like Supabase instead: it gives you a hosted Postgres DB and an auto-generated API so it's super quick to set up.~~

