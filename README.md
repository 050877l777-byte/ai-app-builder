# 🤖 AI App Builder - Complete SaaS Platform

A production-ready AI-powered app builder that generates, edits, and deploys applications using Google Gemini API and Supabase backend.

## ✨ Features

### Core Capabilities
- **🎨 AI Generator**: Natural language → Complete app structure via Gemini API
- **💬 Chat Builder**: Real-time chat with AI-powered modifications
- **📊 Dashboard**: Full project management (create, list, delete, duplicate)
- **🖱️ Visual Editor**: Drag-drop interface with inline editing
- **📱 Mobile Preview**: Device toggle for responsive design
- **🎭 Templates**: Pre-built SaaS, Mobile, Dashboard, Landing templates
- **🚀 Deployments**: One-click publish with live URLs
- **🔐 Auth**: Email signup/login with Supabase

### Technical Stack
- **Frontend**: React 19 + Tailwind CSS 4 + TypeScript
- **Backend**: Express 4 + tRPC 11 + Drizzle ORM
- **Database**: MySQL/TiDB via Supabase
- **AI**: Google Gemini API
- **Auth**: Supabase Auth + Manus OAuth
- **Testing**: Vitest (19 tests, all passing)

### Design
- **Color Scheme**: Black (#000000) + Neon Lemon Green (#D7FF00)
- **Theme**: Dark mode with premium typography
- **Responsive**: Mobile-first design
- **Performance**: Optimized for speed and reliability

## 🚀 Quick Start

### Prerequisites
- Node.js v22+
- pnpm v10+
- Gemini API key
- Supabase project
- MySQL database

### Installation

```bash
# 1. Extract and enter directory
tar -xzf ai-app-builder.tar.gz
cd ai-app-builder

# 2. Install dependencies
pnpm install

# 3. Configure environment
cp ENV_TEMPLATE.txt .env.local
# Edit .env.local with your credentials

# 4. Setup database
pnpm drizzle-kit generate
pnpm drizzle-kit migrate

# 5. Start development
pnpm dev

# 6. Run tests
pnpm test
```

Visit: **http://localhost:3000**

## 📁 Project Structure

```
ai-app-builder/
├── client/                 # React frontend
│   ├── src/pages/         # Page components
│   ├── src/components/    # Reusable components
│   ├── src/lib/           # Utilities
│   └── src/index.css      # Global styles
├── server/                # Express backend
│   ├── routers.ts         # tRPC procedures
│   ├── db.ts              # Database queries
│   ├── services/gemini.ts # AI integration
│   └── *.test.ts          # Tests
├── drizzle/               # Database schema
├── shared/                # Shared types
├── SETUP.md              # Detailed setup guide
├── QUICK_START.md        # 5-minute setup
└── package.json
```

## 🎯 Core Features Explained

### 1. AI Generator
- Input: Natural language prompt (e.g., "Build a todo app")
- Process: Sent to Gemini API
- Output: Complete app structure (pages, components, layout)
- Result: Live preview rendered in browser

### 2. Chat Builder
- Sidebar chat interface
- Messages stored in Supabase
- Gemini responds to requests
- Live UI updates as config changes

### 3. Dashboard
- List all user projects
- Create new projects
- Delete with confirmation
- Duplicate existing projects
- Real Supabase CRUD operations

### 4. Visual Editor
- Drag-and-drop blocks
- Inline text editing
- Mobile device preview toggle
- Save layouts to Supabase

### 5. Templates Gallery
- Pre-built templates (SaaS, Mobile, Dashboard, Landing)
- Preview modal
- One-click "Use Template"
- Create projects from templates

### 6. Deployments
- Publish button generates live URLs
- Deployment history tracking
- Share deployment links
- Records saved to Supabase

## 🧪 Testing

All 19 tests passing:

```bash
pnpm test
```

Tests cover:
- ✅ Project CRUD operations
- ✅ Message creation and retrieval
- ✅ Deployment management
- ✅ Authentication flow
- ✅ Template queries

## 📚 API Documentation

### tRPC Procedures

**Projects**
- `projects.list()` - Get user's projects
- `projects.get(id)` - Get project details
- `projects.create(name, description, templateId)` - Create new project
- `projects.update(id, data)` - Update project
- `projects.delete(id)` - Delete project
- `projects.duplicate(id)` - Duplicate project

**Messages**
- `messages.list(projectId)` - Get project messages
- `messages.create(projectId, role, content)` - Create message
- `messages.generateResponse(projectId, userMessage)` - Generate AI response

**Templates**
- `templates.list()` - Get all templates
- `templates.get(id)` - Get template details

**Deployments**
- `deployments.list(projectId)` - Get project deployments
- `deployments.create(projectId, url)` - Create deployment
- `deployments.updateStatus(id, status)` - Update deployment status

**Auth**
- `auth.me()` - Get current user
- `auth.logout()` - Logout user

## 🔧 Configuration

### Environment Variables

See `ENV_TEMPLATE.txt` for all required variables:

```env
GEMINI_API_KEY=your_key
SUPABASE_URL=your_url
SUPABASE_ANON_KEY=your_key
DATABASE_URL=your_connection_string
# ... and more
```

### Database Schema

Tables included:
- `users` - User accounts
- `projects` - User projects
- `messages` - Chat messages
- `templates` - Pre-built templates
- `deployments` - Deployment records
- `teams` - Team collaboration (optional)
- `plugins` - Plugin system (optional)

## 🚢 Production Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## 📊 Performance

- **TypeScript**: Full type safety, zero runtime errors
- **tRPC**: End-to-end type safety for API
- **Drizzle ORM**: Type-safe database queries
- **Tailwind CSS**: Optimized CSS bundles
- **Vite**: Fast dev server and builds

## 🐛 Troubleshooting

### Port Already in Use
```bash
PORT=3001 pnpm dev
```

### Database Connection Error
- Verify `DATABASE_URL` in `.env.local`
- Check MySQL/TiDB server is running

### Gemini API Errors
- Verify `GEMINI_API_KEY` is valid
- Check API quota and billing

### Supabase Issues
- Verify credentials in `.env.local`
- Check Supabase project is active
- Ensure migrations have been applied

## 📖 Documentation

- **SETUP.md** - Detailed setup and troubleshooting
- **QUICK_START.md** - 5-minute quick start
- **README.md** - This file

## 🎓 Learning Resources

- [Gemini API Docs](https://ai.google.dev/)
- [Supabase Docs](https://supabase.com/docs)
- [tRPC Documentation](https://trpc.io/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

This is a complete, production-ready application. For improvements or bug reports, please document the issue clearly.

## 📞 Support

For issues:
1. Check `SETUP.md` troubleshooting section
2. Review test output: `pnpm test`
3. Check server logs during `pnpm dev`
4. Verify all environment variables are set correctly

## 🎯 Next Steps

1. **Seed Templates**: Add template data to Supabase
2. **Customize Branding**: Update logo and app name
3. **Deploy**: Use Manus, Vercel, or your hosting
4. **Monitor**: Set up analytics and error tracking
5. **Scale**: Add more AI features and integrations

---

**Version**: 1.0.0  
**Status**: Production Ready ✅  
**Last Updated**: April 3, 2026

Built with ❤️ for creators and developers.
