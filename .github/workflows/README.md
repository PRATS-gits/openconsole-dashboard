# OpenConsole Dashboard - Git Workflow Standards

> **Created:** August 25, 2025  
> **Last Updated:** August 25, 2025  
> **Status:** ✅ Complete  
> **Purpose:** Standardized Git workflow for all contributor domains

## 🔄 Git Workflow Overview

This document defines the standardized Git workflow for the OpenConsole Dashboard project, ensuring consistent collaboration across all contributor domains (Design, Frontend, UI/UX, Foundation, Project Management, Security, Testing).

## 🌟 Branch Naming Conventions

### **Primary Branches**
- `main` - Production-ready code, protected branch
- `develop` - Integration branch for feature development
- `staging` - Pre-production testing and validation

### **Feature Branch Naming**
**Format:** `{domain}/{type}/{description}`

#### **Domain Prefixes**
- `design/` - Design system and component library work
- `frontend/` - Frontend development and optimization
- `ui/` - UI/UX implementation and user experience
- `foundation/` - Foundation architecture and infrastructure
- `security/` - Security implementation and audits
- `testing/` - Testing and quality assurance
- `docs/` - Documentation and planning updates

#### **Type Classifications**
- `feature/` - New feature implementation
- `fix/` - Bug fixes and corrections
- `refactor/` - Code refactoring and optimization
- `update/` - Dependencies and library updates
- `docs/` - Documentation changes
- `style/` - Styling and visual improvements

#### **Examples**
```bash
# Design domain feature
design/feature/theme-switcher-component

# Frontend bug fix
frontend/fix/resource-table-pagination

# UI/UX refactoring
ui/refactor/navigation-responsiveness

# Foundation documentation
foundation/docs/architecture-guidelines

# Security feature
security/feature/rbac-implementation

# Testing update
testing/update/jest-configuration
```

## 📝 Commit Message Standards

### **Commit Message Format**
```
{domain}: {type}: {description}

{optional body explaining the change}

{optional footer with breaking changes or issues}
```

#### **Domain Tags**
- `design:` - Design system changes
- `frontend:` - Frontend code changes
- `ui:` - UI/UX implementation
- `foundation:` - Foundation architecture
- `security:` - Security-related changes
- `testing:` - Testing and QA
- `docs:` - Documentation updates
- `build:` - Build system changes
- `ci:` - Continuous integration changes

#### **Type Tags**
- `feat:` - New feature
- `fix:` - Bug fix
- `refactor:` - Code refactoring
- `style:` - Formatting, missing semicolons, etc.
- `docs:` - Documentation only changes
- `test:` - Adding missing tests
- `chore:` - Maintenance tasks

#### **Examples**
```bash
# Feature commits
design: feat: add theme switcher component with duotone states
frontend: feat: implement resource table with advanced filtering
ui: feat: create responsive navigation with provider switching

# Fix commits
frontend: fix: resolve pagination issue in resource table
ui: fix: improve mobile responsiveness for dashboard header
foundation: fix: correct TypeScript interface definitions

# Documentation commits
docs: update PLAN_RULE.md with standardized formats
foundation: docs: add comprehensive type system documentation
design: docs: document component library usage patterns
```

## 🔀 Pull Request Workflow

### **PR Title Format**
```
[DOMAIN] Type: Brief description
```

#### **Examples**
```
[DESIGN] Feature: Theme switcher with duotone state management
[FRONTEND] Fix: Resource table pagination and filtering issues
[UI] Refactor: Navigation component for improved responsiveness
[FOUNDATION] Docs: Comprehensive architecture documentation
```

### **PR Template**
```markdown
## 🎯 Purpose
Brief description of what this PR accomplishes

## 🔄 Changes
- [ ] Change 1
- [ ] Change 2
- [ ] Change 3

## 🧪 Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] Responsive design verified

## 📊 Performance Impact
- Bundle size: [No change/+X KB/-X KB]
- Performance: [No impact/Improved/Needs monitoring]

## 📋 Checklist
- [ ] Code follows project standards
- [ ] Documentation updated
- [ ] PLAN file updated (if applicable)
- [ ] No console errors
- [ ] Accessibility validated

## 🔗 Related Issues
Closes #[issue number]
Related to #[issue number]
```

### **PR Review Process**
1. **Self-Review** - Author reviews own changes
2. **Domain Review** - Domain expert reviews for technical accuracy
3. **Cross-Domain Review** - Other domains review for integration impact
4. **Final Approval** - Project lead provides final approval
5. **Merge Strategy** - Squash and merge to maintain clean history

## 🏷️ Tagging Strategy

### **Release Tags**
- **Format:** `v{major}.{minor}.{patch}`
- **Examples:** `v1.0.0`, `v1.1.0`, `v1.1.1`

### **Phase Tags**
- **Format:** `phase-{number}-{domain}`
- **Examples:** `phase-1-foundation`, `phase-2-design`, `phase-3-frontend`

### **Milestone Tags**
- **Format:** `milestone-{name}`
- **Examples:** `milestone-mvp`, `milestone-beta`, `milestone-release`

## 🔒 Branch Protection Rules

### **Main Branch Protection**
- Require pull request reviews before merging
- Require status checks to pass before merging
- Require branches to be up to date before merging
- Include administrators in restrictions
- Allow squash merging only

### **Develop Branch Protection**
- Require pull request reviews before merging
- Require status checks to pass before merging
- Allow merge commits and squash merging

## 🔧 Git Hooks and Automation

### **Pre-commit Hooks**
```bash
# Lint staged files
npm run lint:staged

# Format code
npm run format:check

# Type check
npm run type-check

# Run affected tests
npm run test:affected
```

### **Pre-push Hooks**
```bash
# Full test suite
npm run test

# Build verification
npm run build

# Bundle size check
npm run analyze
```

## 📊 Workflow Metrics

### **Branch Metrics**
- **Feature branch lifetime:** Target 3-5 days
- **PR review time:** Target 24 hours
- **Merge to main frequency:** Weekly releases
- **Hotfix response time:** Within 4 hours

### **Quality Metrics**
- **Test coverage:** Maintain >80%
- **Build success rate:** >95%
- **Code review participation:** 100%
- **Documentation coverage:** 100% for new features

## 🚀 Domain-Specific Workflows

### **Design Domain**
```bash
# Design feature workflow
git checkout develop
git pull origin develop
git checkout -b design/feature/theme-system-enhancement
# Make changes
git add .
git commit -m "design: feat: enhance theme system with custom properties"
git push origin design/feature/theme-system-enhancement
# Create PR to develop
```

### **Frontend Domain**
```bash
# Frontend optimization workflow
git checkout develop
git pull origin develop
git checkout -b frontend/refactor/component-performance
# Make changes
git add .
git commit -m "frontend: refactor: optimize component rendering performance"
git push origin frontend/refactor/component-performance
# Create PR to develop
```

### **UI Domain**
```bash
# UI improvement workflow
git checkout develop
git pull origin develop
git checkout -b ui/feature/responsive-navigation
# Make changes
git add .
git commit -m "ui: feat: implement responsive navigation with mobile support"
git push origin ui/feature/responsive-navigation
# Create PR to develop
```

## 🔗 Integration with PLAN Files

### **PLAN File Updates**
When making changes that affect project planning:

1. **Update relevant PLAN file** - Modify status, add notes, update metrics
2. **Reference in commit message** - Include PLAN file updates in commits
3. **Link in PR description** - Reference PLAN file changes in PR
4. **Update status tracking** - Ensure status icons reflect current state

### **Cross-Domain Coordination**
- **Dependency tracking** - Update cross-domain dependencies in PLAN files
- **Impact assessment** - Document impact on other domains
- **Coordination commits** - Use coordinated commits for cross-domain changes

---

**Git Workflow Standards Status: ✅ COMPLETE**  
**Comprehensive Git workflow established for all contributor domains with standardized branching, commits, and PR processes.**
