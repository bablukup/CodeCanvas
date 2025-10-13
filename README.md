# 🎨 CodeCanvas

**AI-Powered Code Snippet Builder** - Create beautiful code snippets with AI-generated explanations and automatic PNG generation.

## ✨ Features

- 📝 **Save Code Snippets** - Store your code with custom themes
- 🤖 **AI Explanations** - Get instant AI-powered code explanations
- 🖼️ **Auto PNG Generation** - Generate beautiful code snippet images
- 👁️ **Live View Counter** - Real-time view tracking with Appwrite Realtime
- 💬 **Comments** - Collaborate with realtime comments (coming soon)
- 🎨 **6 Beautiful Themes** - Dracula, Monokai, GitHub Dark, Nord, One Dark Pro, Synthwave 84
- 🔐 **Secure Authentication** - Built-in user authentication with Appwrite
- 📱 **Responsive Design** - Works seamlessly on all devices

## 🏗️ Tech Stack

### Frontend

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**

### Backend

- **Appwrite** (BaaS)
  - Authentication
  - Database (Snippets & Comments)
  - Storage (Code snippet images)
  - Functions (AI processing)
  - Realtime (Live updates)

### AI Integration

- **Appwrite Functions** - AI code processor for explanations & image generation

## 📂 Project Structure

```
web/
├── app/
│   ├── (auth)/                 # Public auth routes
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── layout.tsx
│   ├── (main)/                 # Protected app routes
│   │   ├── page.tsx            # Dashboard
│   │   ├── [snippetId]/page.tsx # Snippet detail
│   │   ├── layout.tsx          # Protected layout
│   │   └── api/
│   │       └── call-function/route.ts
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthForm.tsx
│   │   ├── editor/
│   │   │   ├── CodeEditor.tsx
│   │   │   ├── SnippetCard.tsx
│   │   │   └── ThemeSelector.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── RealtimeCounter.tsx
│   ├── context/
│   │   └── AppwriteContext.tsx
│   ├── layout.tsx
│   └── globals.css
├── lib/
│   ├── appwrite.ts             # Appwrite config
│   ├── types.ts                # TypeScript types
│   └── functions.ts            # AI processor caller
├── public/
├── .env.local
├── next.config.js
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Appwrite account (self-hosted or cloud)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd CodeCanvas/web
```

2. **Install dependencies**

```bash
npm install
```

3. **Install Tailwind CSS**

```bash
npm install -D tailwindcss postcss autoprefixer
```

4. **Setup environment variables**

Create `.env.local` in the `web/` folder:

```env
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_APPWRITE_BUCKET_ID=your_bucket_id_here
NEXT_PUBLIC_APPWRITE_FUNCTION_ID=your_function_id_here
```

5. **Run the development server**

```bash
npm run dev
```

Visit: `http://localhost:3000`

## 🛠️ Appwrite Setup

### Database Collections

**Snippets Collection** (ID: `65f3a0c0e1234`)

- `code` - String (code content)
- `theme` - String (selected theme)
- `aiExplanation` - String (AI-generated explanation)
- `imageFileId` - String (storage file ID)
- `liveViews` - Number (view counter)
- `$owner` - String (user ID)

**Comments Collection** (ID: `65f3a0c0e5678`)

- `snippetId` - String (parent snippet ID)
- `text` - String (comment content)
- `userName` - String (commenter name)
- `$owner` - String (user ID)

### Storage Bucket

Store generated code snippet PNG images.

### Functions

**AI Processor Function**

- Input: `{ code: string }`
- Output: `{ explanation: string, imageFileId: string }`

## 🎨 Theme Colors

- **Dark Background**: `bg-slate-900` (#0F172A)
- **Card Surface**: `bg-slate-800` (#1E293B)
- **Primary Accent**: `bg-pink-600` (#FF2A6D)
- **Success/AI**: `text-green-500` (#22C55E)
- **Text**: `text-slate-50` (#F8FAFC)

## 📋 Database Schema

### Snippets

```typescript
{
  $id: string;
  code: string;
  theme: CodeTheme;
  aiExplanation: string;
  imageFileId: string;
  $owner: string;
  liveViews: number;
  $createdAt: string;
  $updatedAt: string;
}
```

### Comments

```typescript
{
  $id: string;
  snippetId: string;
  text: string;
  userName: string;
  $owner: string;
  $createdAt: string;
}
```

## 🔐 Authentication Flow

1. User signs up/logs in via AuthForm
2. Appwrite Account creates session
3. AppwriteContext stores user globally
4. Protected routes redirect to login if not authenticated
5. Logout clears session and redirects to login

## 🌐 API Routes

### `/api/call-function`

Wrapper for calling Appwrite AI Processor Function

- Method: POST
- Body: `{ code: string }`
- Response: `{ explanation: string, imageFileId: string }`

## 🔄 Realtime Features

- **Live View Counter**: Updates in real-time using Appwrite Realtime
- **Live Comments**: Comments appear instantly across all users (coming soon)
- **Auto-increment Views**: View count increases when user opens snippet

## 📱 Responsive Design

- Mobile-first approach
- Tailwind breakpoints: `sm`, `md`, `lg`
- Responsive grid layouts
- Touch-friendly buttons and inputs

## 🚢 Deployment

### Appwrite (Recommended for Hackathon)

CodeCanvas is built entirely on Appwrite's BaaS platform:

1. **Appwrite Cloud:** https://cloud.appwrite.io
2. Deploy your Next.js frontend separately (Vercel, Railway, etc.)
3. Backend fully runs on Appwrite infrastructure

**Why Appwrite?**

- ✅ Authentication managed by Appwrite
- ✅ Database fully on Appwrite
- ✅ Storage for images on Appwrite
- ✅ AI Functions run on Appwrite
- ✅ Realtime subscriptions via Appwrite

### Frontend Deployment (Next.js)

**Option 1: Vercel**

```bash
npm run build
vercel deploy
```

**Option 2: Railway/Render/Other Platforms**

```bash
npm run build
npm start
```

### Docker (Self-hosted)

```bash
docker build -t codecanvas .
docker run -p 3000:3000 codecanvas
```

### Environment Variables

Set these in your hosting platform:

- `NEXT_PUBLIC_APPWRITE_ENDPOINT`
- `NEXT_PUBLIC_APPWRITE_PROJECT_ID`
- `NEXT_PUBLIC_APPWRITE_BUCKET_ID`
- `NEXT_PUBLIC_APPWRITE_FUNCTION_ID`

## 📚 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with Next.js 14
- Powered by Appwrite
- Styled with Tailwind CSS
- AI integration via Appwrite Functions

## 📧 Support

For support, email support@codecanvas.dev or open an issue on GitHub.

## 🗺️ Roadmap

- [ ] Comments system with realtime updates
- [ ] User profiles and snippet collections
- [ ] Share snippets via link
- [ ] Code syntax highlighting improvements
- [ ] Dark/Light theme toggle
- [ ] Snippet search and filtering
- [ ] Export snippets as PDF
- [ ] Mobile app (React Native)

---

**Made with ❤️ by the CodeCanvas Team**
