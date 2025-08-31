# Quick Setup Guide

## 1. Environment Setup

1. **Copy environment file**:
   ```bash
   cp .env.local.example .env.local
   ```

2. **Fill in your Supabase credentials** in `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

3. **Configure N8N (optional for now)**:
   ```env
   N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/content-automation
   N8N_API_KEY=your_n8n_api_key
   ```

## 2. Database Setup

1. **Create a new Supabase project** at https://supabase.com
2. **Run the SQL schema** from `supabase-schema.sql` in your Supabase SQL editor
3. **Enable Row Level Security** (this should be done automatically by the script)

## 3. Start Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 4. Test the Application

1. **Register a new account** at `/login`
2. **Create your first brand** from the dashboard
3. **Explore the interface** - note that N8N integration will need to be configured for full functionality

## Current Features

✅ User authentication with Supabase  
✅ Brand management (CRUD operations)  
✅ Dashboard with brand overview  
✅ Responsive design with Tailwind CSS  
✅ TypeScript support  
✅ API routes for brand management  
✅ N8N webhook integration (endpoints ready)  

## Next Steps

- Set up N8N workflows for AI content generation
- Implement content creation workflow UI
- Add content editing and export features
- Set up AI API integrations (Claude/OpenAI)

## Troubleshooting

**Build Errors**: Make sure all environment variables are set
**Auth Issues**: Check Supabase project settings and RLS policies
**Type Errors**: Run `npm run type-check` to identify issues