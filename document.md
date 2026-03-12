 Prompt 1: Initialize Project Structure
You are a senior full‑stack developer. Create a new project called "smart-stock-predictor" with the following exact folder structure:

/smart-stock-predictor
  /frontend
  /backend
  /supabase

Initialize the project:

1. In /frontend:
   - Run: npx create-next-app@latest . --typescript --tailwind --app
   - Install dependencies: npm install lucide-react recharts
   - Set up shadcn/ui: npx shadcn-ui@latest init (choose default options)
   - Create a folder /frontend/components for custom components.

2. In /backend:
   - Create a Python virtual environment: python -m venv venv
   - Activate it (show commands for both Windows and Mac/Linux).
   - Create a requirements.txt file with: fastapi, uvicorn, google-generativeai, supabase, python-dotenv, httpx
   - Install all dependencies.

3. In /supabase:
   - Create a file schema.sql (leave empty for now, we'll fill later).

After finishing, show the full file tree and tell me the next step.

Prompt 2: Set Up Supabase Database Schema
Now populate /supabase/schema.sql with the following SQL schema. Also explain how to run it in Supabase SQL editor.

-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  is_pro BOOLEAN DEFAULT false,
  stripe_customer_id TEXT
);

-- Inventory table
CREATE TABLE inventory (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  sku TEXT,
  name TEXT,
  current_stock INTEGER,
  unit_cost DECIMAL(10,2),
  min_threshold INTEGER
);

-- Sales history table
CREATE TABLE sales_history (
  id BIGSERIAL PRIMARY KEY,
  item_id BIGINT REFERENCES inventory(id),
  quantity_sold INTEGER,
  date DATE,
  sale_price DECIMAL(10,2)
);

-- Enable Row Level Security
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_history ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage their own inventory" 
  ON inventory FOR ALL 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own sales" 
  ON sales_history FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM inventory 
      WHERE inventory.id = sales_history.item_id 
      AND inventory.user_id = auth.uid()
    )
  );

-- Also create a trigger to automatically create a profile after user signup (we'll handle via Supabase Auth hooks later).

After this, provide instructions to:
1. Create a free Supabase project.
2. Run this schema in the SQL editor.
3. Get the project URL and anon key for later use.

 Prompt 3: Build Backend API with FastAPI + Gemini
 Create the FastAPI backend in /backend with the following files and logic:

1. /backend/main.py – the main FastAPI app with CORS, environment variables, and startup event.
2. /backend/models.py – Pydantic models for requests/responses.
3. /backend/database.py – Supabase client initialization.
4. /backend/auth.py – dependency to get current user from Supabase JWT.
5. /backend/forecast.py – the AI prediction endpoint.

Write the code with detailed comments. Use environment variables for SUPABASE_URL, SUPABASE_KEY, GEMINI_API_KEY.

Key requirements:
- POST /api/forecast endpoint that:
  - Takes { "item_id": int } in request body.
  - Uses the current user from JWT (via Authorization header).
  - Checks if user is pro (profiles.is_pro). If not, return 403 with "Upgrade Required".
  - Fetches last 30 sales_history entries for that item (order by date desc).
  - Calls Gemini 2.0 Flash with the prompt: "You are a Senior Supply Chain Analyst. Analyze this JSON sales data: <sales_data>. Predict the exact day stock reaches 0. Provide a confidence score (0-100%). Return only valid JSON."
  - Returns the Gemini response as JSON.

Also include a simple health check endpoint.

Add instructions on how to run the backend locally (uvicorn main:app --reload) and how to set environment variables.
Prompt 4: Build Frontend with Next.js, shadcn/ui, and Dashboard
Build the Next.js frontend in /frontend with these pages and components:

1. Authentication pages using Supabase Auth (signup, login). Use the Supabase React hooks.
2. Main dashboard page (app/dashboard/page.tsx) – must have a dark theme (slate-950), bento grid layout.
   - Component A: "Stock Pulse" – a line chart (Recharts) showing historical sales (last 30 days) and a dotted line for the AI prediction. For now, use mock data; later connect to API.
   - Component B: "The Chief AI" – a glassmorphic card with a pulsing green "Gemini Active" indicator and text like "Forecast: Stock out in 4.2 days. Order 50 units today to avoid loss." This will be populated from the forecast endpoint.
   - Component C: Inventory table (list of user's products with current stock, min threshold).
   - Add a button "Run AI Forecast" on each product that calls the backend and updates the card.
3. Admin route (app/admin/page.tsx) – protected so only a specific admin email (use your email) can view. Show total registered users and subscription revenue (mock for now).
4. Use shadcn/ui components: Card, Button, Table, etc.
5. Use lucide-react for icons.
6. Create a service file (/frontend/lib/api.ts) to call the backend forecast endpoint with proper authentication (include Supabase JWT).

Provide all code, including the necessary imports and configuration for Supabase client in the frontend.
 Prompt 5: Connect Frontend to Backend & Add Data Analysis
 Now implement the real data flow:

1. In /frontend/lib/api.ts, create a function `runForecast(itemId: number)` that:
   - Gets the current Supabase session token.
   - Calls POST /api/forecast with the itemId.
   - Handles 403 error by showing a "Upgrade to Pro" message.

2. Modify the dashboard to fetch the user's inventory from Supabase directly (using Supabase client) and display in the table.

3. When "Run AI Forecast" is clicked for a product, call the forecast endpoint and update the "Chief AI" card with the result.

4. For the "Stock Pulse" chart, initially show mock data; later modify to fetch actual sales history for the selected product.

Provide all updated code and instructions to set up Supabase Auth in the frontend (including environment variables).
 Prompt 6: Add Subscription Guard & Admin Logic
 Enhance the app with subscription logic:

1. In Supabase, manually set a user as "pro" by updating profiles.is_pro = true for testing.

2. In the frontend, conditionally show a "Upgrade to Pro" banner if the user is not pro. The forecast button should be disabled for non-pro users, and clicking it should show the upgrade message.

3. In the admin dashboard (/admin), implement real data:
   - Total users: count from profiles table.
   - Subscription revenue: count pro users * hypothetical monthly price (e.g., $9.99). (Since we don't have real payments yet, just compute based on pro count.)

4. Protect the admin route by checking the logged-in user's email against your admin email. Use a middleware or a higher-order component.

Write the code for the admin page and the protection logic.
Prompt 7: Integrate AI Studio for UI Polish
I want to use Google AI Studio to generate better UI components from design inspiration. Guide me through:

1. Go to mobbin.com, find a beautiful inventory dashboard screenshot.
2. Upload that screenshot to Google AI Studio (aistudio.google.com).
3. Use a prompt like: "Generate a React component using Tailwind CSS that recreates this dashboard layout. Include a bento grid, dark theme, glassmorphism, and chart placeholders."
4. Take the generated code and integrate it into my /frontend/app/dashboard/page.tsx, replacing the existing layout.

Provide step‑by‑step instructions with example prompts and how to merge the code.
 Prompt 8: Deploy to Vercel and Render

 Now deploy the project for free:

1. Push the entire project to a GitHub repository (provide Git commands).
2. Deploy the frontend to Vercel:
   - Connect GitHub repo.
   - Set environment variables (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY).
   - Deploy.
3. Deploy the backend to Render:
   - Create a new Web Service, point to the /backend directory.
   - Set build command: pip install -r requirements.txt
   - Start command: uvicorn main:app --host 0.0.0.0 --port $PORT
   - Add environment variables (SUPABASE_URL, SUPABASE_KEY, GEMINI_API_KEY).
   - Deploy.
4. Update frontend API base URL to point to the Render backend URL.

Provide exact commands and step‑by‑step with screenshots description.



  this is a PHASE 1: Supabase Automation (via MCP)
  since we have MCP we just need to give it a prompt and it will do the rest 
  You are connected to my Supabase project via MCP. Execute the following database setup exactly:

1. Create tables:
   - profiles (id uuid primary key references auth.users, email text, full_name text, is_pro boolean default false, stripe_customer_id text)
   - inventory (id bigserial primary key, user_id uuid references profiles.id, sku text, name text, current_stock int, unit_cost decimal(10,2), min_threshold int)
   - sales_history (id bigserial primary key, item_id bigint references inventory.id, quantity_sold int, date date, sale_price decimal(10,2))

2. Enable RLS on all tables and create policies:
   - On inventory: policy "Users can CRUD own inventory" using (auth.uid() = user_id)
   - On sales_history: policy "Users can CRUD own sales" using (exists (select 1 from inventory where inventory.id = sales_history.item_id and inventory.user_id = auth.uid()))

3. Create storage bucket "product-images" as public with policy: authenticated users can upload, public can view.

4. Create auth trigger:
   - Function handle_new_user() that inserts into profiles (id, email) values (new.id, new.email)
   - Trigger on auth.users after insert

Execute now. Show me the confirmation that each step succeeded.

PHASE 2: Backend (FastAPI) Generation
Now create the FastAPI backend in a folder named `/backend` with the following structure and code. Use environment variables for secrets.

1. Create `/backend/requirements.txt` with:
   fastapi
   uvicorn
   google-generativeai
   supabase
   python-dotenv
   httpx

2. Create `/backend/.env` (excluded from git) with placeholders:
   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_anon_key
   GEMINI_API_KEY=your_gemini_api_key

3. Create `/backend/database.py`:
   - Initialize Supabase client using env vars.

4. Create `/backend/auth.py`:
   - Dependency to get current user from Bearer token using supabase.auth.get_user.

5. Create `/backend/models.py`:
   - Pydantic models for ForecastRequest, ForecastResponse.

6. Create `/backend/forecast.py`:
   - Function that takes item_id, fetches last 30 sales from Supabase, calls Gemini with prompt: "You are a Senior Supply Chain Analyst. Analyze this JSON sales data: {sales_data}. Predict the exact day stock reaches 0. Provide a confidence score (0-100%). Return only valid JSON with keys 'days_until_stockout' (float) and 'confidence' (float)."
   - Parse and return result.

7. Create `/backend/main.py`:
   - FastAPI app with CORS.
   - Endpoints:
     - GET /health
     - POST /api/forecast (protected, checks is_pro, uses forecast.py)
     - GET /api/inventory (returns user's inventory)
     - POST /api/sales (records a sale, verifies item belongs to user)

Write all code with error handling and comments. After creation, show me the folder structure and tell me how to run it locally.

PHASE 3: Frontend (Next.js) Generation
Now create the Next.js frontend in a folder named `/frontend` with the following:

1. Initialize Next.js 14 with Tailwind, App Router:
   npx create-next-app@latest . --typescript --tailwind --app
   Then install:
   npm install lucide-react recharts
   npx shadcn-ui@latest init (choose default)

2. Create `/frontend/lib/supabaseClient.ts`:
   - Initialize Supabase client with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.

3. Create authentication pages:
   - `/app/login/page.tsx` – email/password login using supabase.auth.signInWithPassword.
   - `/app/signup/page.tsx` – email/password signup using supabase.auth.signUp.
   - After login, redirect to `/dashboard`.

4. Create dashboard `/app/dashboard/page.tsx`:
   - Dark theme (slate-950 background).
   - Bento grid layout (use CSS grid or flex).
   - Component A: "Stock Pulse" – a Recharts line chart showing last 30 days sales (mock data first, later real). Use useState and useEffect.
   - Component B: "Chief AI" – a glassmorphic card with a pulsing green dot and forecast text (initially "Run a forecast to see insights").
   - Component C: Inventory table – fetch from `/api/inventory`, display rows with columns: SKU, Name, Current Stock, Min Threshold, and a "Run Forecast" button.
   - When button clicked, call the backend forecast endpoint via a service, update Component B with result.

5. Create API service `/frontend/lib/api.ts`:
   - Base URL from NEXT_PUBLIC_API_BASE_URL.
   - Function runForecast(itemId) that includes the JWT token from supabase.auth.getSession().
   - Handle 403 error by showing an upgrade message (can use a toast).

6. Create admin route `/app/admin/page.tsx`:
   - Protect with middleware that checks if user email is YOUR_EMAIL (replace).
   - Fetch total users from Supabase (count of profiles).
   - Fetch pro users count and compute revenue (pro count * 15).
   - Display stats.

7. Create a simple middleware `/middleware.ts` to protect admin route based on email.

8. Create `.env.local` with placeholders:
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

Generate all code. After creation, show me the folder structure and how to run the frontend.

PHASE 4: Connect Frontend to Backend & Test
🚀 PHASE 4: Connect Frontend to Backend & Test
Goal: Ensure frontend can call backend, and AI forecast works.

Action: Follow the agent’s instructions to run both servers. Then test manually:

Run backend: cd backend → uvicorn main:app --reload

Run frontend: cd frontend → npm run dev

Open browser to http://localhost:3000, sign up, log in.

Add some inventory items (you can manually insert via Supabase dashboard for now).

Click "Run Forecast" on an item – you should get a 403 (Upgrade Required) because the user is not pro.

In Supabase, manually set is_pro = true for your user in the profiles table.

Try forecast again – it should call Gemini and display the prediction in the Chief AI card.

If any errors, paste them into Antigravity and ask the agent to fix.

🚀 PHASE 5: Polish UI with AI Studio (Optional but Recommended)
Goal: Enhance the dashboard UI using AI Studio with design inspiration.

Action:

Go to mobbin.com (free) and find a beautiful inventory or analytics dashboard. Take a screenshot.

Go to aistudio.google.com → "Freeform" → upload screenshot.

Use prompt:

text
Generate a React component using Tailwind CSS that recreates this dashboard layout. Use a dark theme, glassmorphism, and include a bento grid. The component should be ready to drop into a Next.js page.
Copy the generated code and replace your dashboard component (/app/dashboard/page.tsx) with it, then adjust the data-fetching logic to match your existing code (the AI will have used placeholders).

Repeat for the admin page if desired.

🚀 PHASE 6: Deploy to Production (Free)
Goal: Push to GitHub and deploy frontend to Vercel, backend to Render.

Action: Use this prompt in Antigravity to get deployment instructions:
Now help me deploy the project:

1. Initialize git in the root folder and push to a new GitHub repository named "smart-stock-predictor". Provide the exact commands.

2. Deploy the frontend to Vercel:
   - Connect the GitHub repo.
   - Set environment variables: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_API_BASE_URL (point to Render backend once deployed).
   - Provide step‑by‑step with explanations.

3. Deploy the backend to Render:
   - Create a new Web Service, point to the /backend directory.
   - Build command: pip install -r requirements.txt
   - Start command: uvicorn main:app --host 0.0.0.0 --port $PORT
   - Add environment variables: SUPABASE_URL, SUPABASE_KEY, GEMINI_API_KEY.
   - Provide step‑by‑step.

4. After both are deployed, update the frontend environment variable NEXT_PUBLIC_API_BASE_URL to the Render backend URL.

Show me the live URLs and a summary.


this all the documet about my project you feel confused becaue it have a lot of line but it just the same meanig when you start check it 