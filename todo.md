# AI App Builder - Project TODO

## Critical Bugs & Fixes
- [ ] Fix "Start Building Now" CTA button navigation for authenticated users
- [ ] Fix authentication flow and redirect logic
- [ ] Implement proper auth state management and loading states

## Nvidia NIM API Integration
- [x] Set up Nvidia NIM API credentials and environment variables
- [x] Replace Gemini API with Nvidia NIM (google/gemma-2-27b-it) in LLM service
- [x] Implement Nvidia NIM chat completions endpoint integration
- [x] Add code-specialized model (nvidia/llama-3.1-nemotron-ultra-253b-v1) for code generation
- [x] Add fast model for chat responses
- [ ] Update server/_core/llm.ts to support multiple NIM models
- [x] Update server/services/gemini.ts to use NIM instead of Gemini

## Core Features - Dashboard
- [ ] Build dashboard page with project listing
- [ ] Implement project creation with modal/form
- [ ] Implement project deletion with confirmation
- [ ] Implement project duplication functionality
- [ ] Add empty state messaging for new users
- [ ] Implement project search/filtering

## Core Features - Editor
- [ ] Build editor page with project details
- [ ] Implement AI generation prompt input and button
- [ ] Implement live preview of generated app structure
- [ ] Add mobile/desktop device toggle for preview
- [ ] Implement code view/export functionality
- [ ] Add settings panel for project configuration
- [ ] Implement save/update project functionality

## Core Features - Chat Builder
- [ ] Build chat sidebar in editor
- [ ] Implement message history display
- [ ] Implement message input and send functionality
- [ ] Integrate Nvidia NIM for chat responses
- [ ] Implement real-time UI updates based on chat modifications
- [ ] Add markdown rendering for AI responses
- [ ] Implement chat message persistence

## Core Features - Templates Gallery
- [ ] Create templates database schema
- [ ] Seed pre-built templates (SaaS, Mobile, Dashboard, Landing)
- [ ] Build templates gallery page/modal
- [ ] Implement template preview functionality
- [ ] Implement "Use Template" functionality
- [ ] Add template creation from existing projects

## Core Features - Deployments
- [ ] Implement deployment database schema
- [ ] Build deployment creation/publishing functionality
- [ ] Generate shareable live URLs for deployments
- [ ] Implement deployment history tracking per project
- [ ] Build deployment history view in editor
- [ ] Add deployment status tracking

## Design System & Styling
- [ ] Apply dark neon design system globally (black #000000, neon green #D7FF00)
- [ ] Update index.css with design tokens
- [ ] Apply consistent styling to Home page
- [ ] Apply consistent styling to Dashboard page
- [ ] Apply consistent styling to Editor page
- [ ] Apply consistent styling to Templates page
- [ ] Add neon glow effects and animations
- [ ] Ensure all text is visible against backgrounds
- [ ] Implement responsive design across all pages

## Database Schema & Migrations
- [ ] Create projects table schema
- [ ] Create messages table schema
- [ ] Create templates table schema
- [ ] Create deployments table schema
- [ ] Run database migrations
- [ ] Seed templates data

## Backend API (tRPC Procedures)
- [ ] Implement projects.list procedure
- [ ] Implement projects.get procedure
- [ ] Implement projects.create procedure
- [ ] Implement projects.update procedure
- [ ] Implement projects.delete procedure
- [ ] Implement projects.duplicate procedure
- [ ] Implement ai.generateApp procedure with NIM
- [ ] Implement messages.list procedure
- [ ] Implement messages.create procedure
- [ ] Implement messages.generateResponse procedure with NIM
- [ ] Implement messages.processModification procedure
- [ ] Implement templates.list procedure
- [ ] Implement templates.get procedure
- [ ] Implement deployments.list procedure
- [ ] Implement deployments.create procedure
- [ ] Implement deployments.updateStatus procedure

## Testing & Quality Assurance
- [ ] Write vitest tests for project CRUD operations
- [ ] Write vitest tests for AI generation flow
- [ ] Write vitest tests for deployment functionality
- [ ] Write vitest tests for authentication
- [ ] Test all features in browser
- [ ] Test responsive design on mobile/tablet
- [ ] Test dark mode consistency
- [ ] Fix any bugs discovered during testing

## Deployment & Documentation
- [ ] Update ENV_TEMPLATE.txt with Nvidia NIM variables
- [ ] Update README.md with new features and Nvidia NIM info
- [ ] Update SETUP.md with configuration instructions
- [ ] Create QUICK_START.md guide
- [ ] Test production build
- [ ] Verify all environment variables are set correctly
