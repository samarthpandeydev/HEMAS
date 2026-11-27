-- Create workspaces table
create table public.workspaces (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    slug text unique not null,
    owner_id uuid references auth.users(id) on delete cascade,
    company_size text,
    purpose text,
    category text,
    context text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on workspaces
alter table public.workspaces enable row level security;

-- Workspace policies
create policy "Users can view own workspaces" on public.workspaces
    for select using (auth.uid() = owner_id);

create policy "Users can insert own workspaces" on public.workspaces
    for insert with check (auth.uid() = owner_id);

create policy "Users can update own workspaces" on public.workspaces
    for update using (auth.uid() = owner_id);

-- Create memories table
create table public.memories (
    id uuid default gen_random_uuid() primary key,
    content text not null,
    type text default 'note' not null,
    workspace_id uuid references public.workspaces(id) on delete cascade,
    user_id uuid references auth.users(id) on delete cascade,
    tags text[] default '{}',
    metadata jsonb default '{}',
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on memories
alter table public.memories enable row level security;

-- Memory policies
create policy "Users can view own memories" on public.memories
    for select using (auth.uid() = user_id);

create policy "Users can insert own memories" on public.memories
    for insert with check (auth.uid() = user_id);

create policy "Users can update own memories" on public.memories
    for update using (auth.uid() = user_id);

create policy "Users can delete own memories" on public.memories
    for delete using (auth.uid() = user_id);

-- Create channels table
create table public.channels (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    type text default 'integration' not null,
    workspace_id uuid references public.workspaces(id) on delete cascade,
    user_id uuid references auth.users(id) on delete cascade,
    config jsonb default '{}',
    is_active boolean default true,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on channels
alter table public.channels enable row level security;

-- Channel policies
create policy "Users can view own channels" on public.channels
    for select using (auth.uid() = user_id);

create policy "Users can insert own channels" on public.channels
    for insert with check (auth.uid() = user_id);

create policy "Users can update own channels" on public.channels
    for update using (auth.uid() = user_id);

-- Create integrations table
create table public.integrations (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    type text not null,
    workspace_id uuid references public.workspaces(id) on delete cascade,
    user_id uuid references auth.users(id) on delete cascade,
    config jsonb default '{}',
    is_active boolean default true,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on integrations
alter table public.integrations enable row level security;

-- Integration policies
create policy "Users can view own integrations" on public.integrations
    for select using (auth.uid() = user_id);

create policy "Users can insert own integrations" on public.integrations
    for insert with check (auth.uid() = user_id);

create policy "Users can update own integrations" on public.integrations
    for update using (auth.uid() = user_id);

-- Create user profiles table
create table public.profiles (
    id uuid references auth.users(id) on delete cascade primary key,
    full_name text,
    avatar_url text,
    workspace_id uuid references public.workspaces(id),
    onboarding_completed boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on profiles
alter table public.profiles enable row level security;

-- Profile policies
create policy "Users can view own profile" on public.profiles
    for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
    for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.profiles
    for insert with check (auth.uid() = id);

-- Function to handle user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
    insert into public.profiles (id, full_name, onboarding_completed)
    values (new.id, new.raw_user_meta_data->>'full_name', false);
    return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- Function to update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
    new.updated_at = timezone('utc'::text, now());
    return new;
end;
$$ language plpgsql;

-- Triggers for updated_at
create trigger workspaces_updated_at before update on public.workspaces
    for each row execute procedure public.handle_updated_at();

create trigger memories_updated_at before update on public.memories
    for each row execute procedure public.handle_updated_at();

create trigger profiles_updated_at before update on public.profiles
    for each row execute procedure public.handle_updated_at();
