# Talha AI Content Engine

An AI-powered content management system that helps content agencies and marketers create strategic, platform-specific content for multiple clients at scale.

## 🚀 Features

- **AI-Powered Brand Analysis**: Automatically analyze company websites to generate comprehensive brand strategies
- **Multi-Platform Content Creation**: Generate content optimized for LinkedIn, Twitter, and email newsletters
- **Strategic Content Planning**: AI-driven content angles and ideas based on brand strategy
- **Human-in-the-Loop Workflow**: AI generates, humans refine and approve
- **Multi-Client Management**: Manage multiple brand profiles from a single dashboard
- **N8N Integration**: Seamless workflow automation for content generation

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 with React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API routes, Node.js
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Authentication**: Supabase Auth with SSR support
- **AI Integration**: Claude/GPT APIs via N8N webhooks
- **Automation**: N8N for workflow orchestration

## 📋 Prerequisites

- Node.js 18+ and npm
- Supabase account and project
- N8N instance for workflow automation
- AI API access (Claude/OpenAI)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd talha-ai-content-engine
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # N8N Webhook Configuration
   N8N_WEBHOOK_URL=https://n8n-instance.com/webhook/content-automation
   N8N_API_KEY=your_n8n_api_key

   # Application Configuration
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Set up Supabase database**
   
   Run the SQL schema in your Supabase SQL editor:
   ```bash
   # Copy the content from supabase-schema.sql and run it in Supabase SQL editor
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   └── login/             # Login page
├── components/            # React components
│   ├── ui/               # UI components
│   └── auth/             # Auth components
├── lib/                   # Utility libraries
│   ├── supabase/         # Supabase client configurations
│   └── n8n.ts            # N8N integration
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions
```

## 🔄 User Flow

1. **Authentication**: Users sign up/login via Supabase Auth
2. **Brand Creation**: Add brand profiles with company URLs
3. **AI Analysis**: N8N workflow analyzes website and generates brand strategy
4. **Content Strategy**: Review and approve AI-generated brand strategies
5. **Content Generation**: Generate platform-specific content angles and ideas
6. **Content Creation**: Create final content pieces with AI assistance
7. **Content Management**: Edit, approve, and export content

## 🔗 N8N Integration

The system integrates with N8N workflows via webhooks for:

### Webhook Endpoint
```
POST /webhook/content-automation
```

### Automation Types

1. **Autofill** - Brand context generation from website
2. **GenerateAngles** - Platform-specific content angles
3. **GenerateIdeas** - Content ideas from selected angles
4. **GenerateContent** - Final content creation

### Request Format
```json
{
  "automationType": "autofill|generateAngles|generateIdeas|generateContent",
  "brandId": "uuid",
  "data": {
    // Specific data for each automation type
  },
  "apiKey": "secure-api-key"
}
```

## 🗄️ Database Schema

Key tables:
- `brands` - Brand profiles and information
- `content_strategies` - AI-generated brand strategies
- `content_angles` - Platform-specific content angles
- `content_ideas` - Specific content ideas
- `generated_content` - Final content pieces
- `automation_logs` - N8N workflow execution logs

## 🚦 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type checking
npm run type-check
```

## 🔐 Security Features

- Row Level Security (RLS) policies in Supabase
- User-scoped data access
- Secure N8N webhook integration
- Authentication middleware for protected routes

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🎯 MVP Features

✅ User authentication and brand management  
✅ AI-powered content strategy generation  
✅ Dashboard for brand overview  
✅ N8N webhook integration  
🔲 Content generation workflow UI  
🔲 Content editing and export  

## 🚀 Future Enhancements

- Content calendar and scheduling
- Team collaboration features
- Direct publishing integrations
- Performance analytics
- Additional platform support
- White-label solutions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the documentation
- Open an issue on GitHub
- Contact the development team

---

Built with ❤️ using Next.js, Supabase, and AI