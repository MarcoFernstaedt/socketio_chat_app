# Real-Time Chat Application

A production-grade real-time one-to-one messaging application built with a modern full-stack architecture. Features secure authentication, optimistic UI rendering, online presence indicators, and image messaging.

![Screenshot](./frontend/public/screenshot-for-readme.png)

---

## Features

### Authentication & Security
- Full authentication flow powered by **Arcjet** — bot protection and rate limiting
- JWT-based auth stored in **HTTP-only cookies**
- Password hashing via **bcryptjs**
- `toSafeUser` serializer ensures sensitive fields never leak to the client
- Global error handling with a custom `AppError` class
- Protected REST routes and authenticated WebSocket connections

### Real-Time Messaging
- Instant 1:1 messaging via **Socket.IO**
- Optimistic messages — appear immediately, confirmed on server response
- Online/offline presence indicators updated in real time
- Graceful connect/disconnect handling

### Image Messaging
- Upload and send images via **Cloudinary**
- Inline image preview within chat bubbles

### User Management
- **Chats** tab — shows only active conversation partners
- **Contacts** tab — shows all registered users
- Live online status across the entire app

### UX
- Fully responsive — phones, tablets, and desktops
- Toggleable keyboard and notification sounds
- LocalStorage persistence for user preferences
- Auto-scroll to the latest message

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React, TypeScript, Vite, Zustand, Axios, Socket.IO Client, Tailwind CSS, DaisyUI, Lucide |
| **Backend** | Node.js, Express, MongoDB, Mongoose, Socket.IO, Cloudinary, Arcjet, JWT |

---

## Project Structure

```
├── backend/
│   └── src/
│       ├── controllers/
│       │   ├── auth.controller.ts
│       │   └── messages.controller.ts
│       ├── middleware/
│       │   ├── auth.middleware.ts
│       │   ├── arcjet.middleware.ts
│       │   ├── error.ts
│       │   └── socket.auth.middleware.ts
│       ├── models/
│       │   ├── User.ts
│       │   └── Message.ts
│       ├── routes/
│       │   ├── auth.routes.ts
│       │   ├── users.routes.ts
│       │   └── messages.routes.ts
│       ├── lib/
│       │   ├── AppError.ts
│       │   ├── asyncHandler.ts
│       │   ├── arcjet.ts
│       │   ├── cloudinary.ts
│       │   ├── db.ts
│       │   ├── env.ts
│       │   ├── resend.ts
│       │   ├── socket.ts
│       │   ├── utils.ts
│       │   └── serializers/
│       │       └── user.ts
│       └── app.ts
│
└── frontend/
    └── src/
        ├── components/
        │   ├── BorderAnimatedContainer.tsx
        │   ├── ChatContainer.tsx
        │   ├── ChatHeader.tsx
        │   ├── ChatsList.tsx
        │   ├── ContactsList.tsx
        │   ├── MessageInput.tsx
        │   ├── MessagesLoadingSkeleton.tsx
        │   ├── NoChatHistoryPlaceholder.tsx
        │   ├── NoChatsFound.tsx
        │   ├── NoConversationPlaceholder.tsx
        │   ├── PageLoader.tsx
        │   ├── ProfileHeader.tsx
        │   └── UsersLoadingSkeleton.tsx
        ├── hooks/
        │   ├── useForm.ts
        │   └── useKeyboardSound.ts
        ├── lib/
        │   ├── axios.ts
        │   └── error.ts
        ├── pages/
        │   ├── ChatPage.tsx
        │   ├── LoginPage.tsx
        │   └── SignUpPage.tsx
        ├── store/
        │   ├── useAuthStore.ts
        │   └── useChatStore.ts
        ├── App.tsx
        └── index.css
```

---

## Getting Started

### Backend

**1. Install dependencies**
```bash
cd backend
npm install
```

**2. Create `backend/.env`**
```env
PORT=3000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=sender@example.com
EMAIL_FROM_NAME=YourAppName

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ARCJET_API_KEY=your_arcjet_api_key
ARCJET_ENV=development

CLIENT_URL=http://localhost:5173
```

**3. Start the server**
```bash
npm run dev
```

---

### Frontend

**1. Install dependencies**
```bash
cd frontend
npm install
```

**2. Create `frontend/.env`**
```env
VITE_API_URL=http://localhost:3000
```

**3. Start the dev server**
```bash
npm run dev
```

---

## Real-Time Events

### Server → Client

| Event | Description |
|-------|-------------|
| `newMessage` | Delivers a new incoming message |
| `getOnlineUsers` | Broadcasts the current list of online user IDs |

### Client → Server

| Event | Description |
|-------|-------------|
| `connect` | Establishes an authenticated socket connection |
| `disconnect` | Triggers cleanup and broadcasts the user as offline |

---

## Architecture

- **Fully typed** — TypeScript across the entire stack
- **Zustand** manages auth lifecycle, chat messages, online users, and socket subscriptions
- **SafeUser serializer** whitelists fields returned to the client, preventing data leaks
- **Socket.IO** server requires a valid JWT on every connection
- **Messages** stored in MongoDB with `senderId`/`receiverId` indexing
- **Layered middleware** — auth, Arcjet rate-limiting, and socket auth run before any handler

---

## Roadmap

- [ ] Read receipts
- [ ] Message editing and deletion
- [ ] Group chats
- [ ] Push notifications
- [ ] End-to-end encryption
- [ ] User profile customization
