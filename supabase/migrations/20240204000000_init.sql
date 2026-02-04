-- Initial schema for creatives.ke

-- Enums
CREATE TYPE user_role AS ENUM ('admin', 'client', 'commissioner', 'developer');
CREATE TYPE project_status AS ENUM ('lead', 'proposal_sent', 'deposit_pending', 'deposit_paid', 'in_progress', 'completed', 'halted', 'disputed', 'cancelled');
CREATE TYPE milestone_status AS ENUM ('pending', 'submitted', 'approved', 'rejected');
CREATE TYPE dispute_status AS ENUM ('open', 'in_review', 'resolved', 'cancelled');

-- Profiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  role user_role DEFAULT 'client' NOT NULL,
  timezone TEXT DEFAULT 'Africa/Nairobi',
  currency TEXT DEFAULT 'KES',
  kyc_status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL, -- e.g. KEA-001
  title TEXT NOT NULL,
  description TEXT,
  status project_status DEFAULT 'deposit_pending' NOT NULL,
  total_value DECIMAL(12, 2) NOT NULL,
  currency TEXT DEFAULT 'KES',
  escrow_balance DECIMAL(12, 2) DEFAULT 0 NOT NULL,
  risk_score INTEGER DEFAULT 0,
  started_at TIMESTAMPTZ,
  deadline_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Project Participants
CREATE TABLE project_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles ON DELETE CASCADE NOT NULL,
  role user_role NOT NULL,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(project_id, user_id)
);

-- Milestones
CREATE TABLE milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  amount DECIMAL(12, 2) NOT NULL,
  position INTEGER NOT NULL,
  status milestone_status DEFAULT 'pending' NOT NULL,
  due_date TIMESTAMPTZ,
  acceptance_criteria TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Submissions
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  milestone_id UUID REFERENCES milestones ON DELETE CASCADE NOT NULL,
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  submitted_by UUID REFERENCES profiles NOT NULL,
  commit_hash TEXT,
  staging_url TEXT,
  notes TEXT,
  demo_video_url TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Messages
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES profiles NOT NULL,
  milestone_id UUID REFERENCES milestones ON DELETE SET NULL,
  content TEXT NOT NULL,
  attachments JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Escrow Transactions (Ledger)
CREATE TABLE escrow_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL, -- 'deposit', 'release', 'refund', 'reversal'
  amount DECIMAL(12, 2) NOT NULL,
  running_balance DECIMAL(12, 2) NOT NULL,
  created_by UUID REFERENCES profiles,
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Commission Entries
CREATE TABLE commission_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  percentage DECIMAL(5, 2) NOT NULL,
  status TEXT DEFAULT 'pending' NOT NULL, -- 'pending', 'available', 'paid'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Leads
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  commissioner_id UUID REFERENCES profiles NOT NULL,
  name TEXT NOT NULL,
  contact TEXT,
  budget_range TEXT,
  status TEXT DEFAULT 'new' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Proposals
CREATE TABLE proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES leads ON DELETE CASCADE NOT NULL,
  commissioner_id UUID REFERENCES profiles NOT NULL,
  total_value DECIMAL(12, 2) NOT NULL,
  milestones JSONB NOT NULL,
  status TEXT DEFAULT 'draft' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit Logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES profiles NOT NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  payload JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Enablement
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE escrow_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE commission_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Basic RLS Policies (Sketch)
CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile." ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Projects are viewable by participants and admins." ON projects FOR SELECT USING (
  EXISTS (SELECT 1 FROM project_participants WHERE project_id = projects.id AND user_id = auth.uid()) OR
  (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
);

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name, avatar_url, role)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'avatar_url', COALESCE((new.raw_user_meta_data->>'role')::user_role, 'client'::user_role));
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
