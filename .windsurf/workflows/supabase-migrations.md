---
description: Supabase migrations management for AcademiaPro
auto_execution_mode: 2
---

# Supabase Migrations Workflow

## Prerequisites

Install Supabase CLI:
```bash
# macOS
brew install supabase/tap/supabase

# Or use npm
npm install -g supabase
```

Login to Supabase:
```bash
supabase login
```

## Local Development

### 1. Start local Supabase
// turbo
```bash
supabase start
```

### 2. Run migrations
// turbo
```bash
supabase db reset
```

### 3. Seed with test data
// turbo
```bash
supabase db seed
```

### 4. Stop local Supabase
// turbo
```bash
supabase stop
```

## Creating New Migrations

### Generate a new migration
```bash
supabase migration new migration_name
```

### Apply migrations to local
// turbo
```bash
supabase db reset
```

### Check migration status
// turbo
```bash
supabase migration list
```

## Deploying to Production

### 1. Link your project
```bash
supabase link --project-ref <your-project-ref>
```

### 2. Push migrations to production
```bash
supabase db push
```

### 3. Apply seed data (optional, be careful in production!)
```bash
supabase db seed
```

## Troubleshooting

### Reset local database
// turbo
```bash
supabase db reset --debug
```

### View logs
// turbo
```bash
supabase logs db
```

### Diff local vs remote schema
```bash
supabase db diff
```
