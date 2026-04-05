# HydroCivic: Project Status & Control Flow Report

## Project Overview
HydroCivic is a high-fidelity water management and infrastructure maintenance platform designed for forward-thinking municipalities. It bridges the gap between active citizen stewardship and efficient municipal response through a dual-portal ecosystem:

1.  **Citizen Portal**: Empowers community members to report issues, track their environmental impact, and earn rewards for civic responsibility.
2.  **Admin Infrastructure Portal**: Provides municipal leads with geospatial monitoring, incident triage, deep analytics, and citizen network management tools.

---

## Route Audit & Functional Status
A comprehensive functional audit was performed on **April 5, 2026**. All routes are confirmed **Active and Functional** with zero 404s or critical layout issues.

### Citizen Portal Routes
| Route | Purpose | Status |
| :--- | :--- | :--- |
| `/` | **Landing Page**: Brand positioning, impact stats, and entry points. | ✅ Functional |
| `/dashboard` | **Central Hub**: Summary of alerts, next rewards, and recent reports. | ✅ Functional |
| `/report` | **Incident Entry**: Multi-step issue reporting with geo-location. | ✅ Functional |
| `/rewards` | **Impact Tracking**: Point accumulation and reward redemption. | ✅ Functional |
| `/notifications`| **Alert Feed**: Categorized infrastructure and community updates. | ✅ Functional |
| `/profile` | **Identity**: User settings, contribution levels, and badges. | ✅ Functional |

### Admin Portal Routes
| Route | Purpose | Status |
| :--- | :--- | :--- |
| `/admin` | **Command Center**: High-level KPI dashboard for water supply. | ✅ Functional |
| `/admin/map` | **Geospatial View**: Real-time asset monitoring and incident pins. | ✅ Functional |
| `/admin/reports` | **Triage Console**: Management and assignment of citizen reports. | ✅ Functional |
| `/admin/analytics` | **Intelligence**: Deep-dive analytics on usage and response times. | ✅ Functional |
| `/admin/users` | **User Management**: Network oversight and accuracy auditing. | ✅ Functional |
| `/admin/rewards` | **Logistics**: Inventory management and swag fulfillment. | ✅ Functional |
| `/admin/alerts` | **Broadcast**: Emergency notification and system alert entry. | ✅ Functional |

---

## System Control Flow

The HydroCivic ecosystem facilitates a closed-loop response system:

```mermaid
graph TD
    A[Citizen identifies issue] --> B(Report Issue /report)
    B --> C{Admin Triage /admin/reports}
    C -->|Assigns| D[Technician Dispatch]
    C -->|Rejects| E[Citizen Notified]
    D --> F[Issue Resolved]
    F --> G[Citizen Earns Points]
    G --> H(Redeem Rewards /rewards)
    
    I[Infrastructure Sensors] --> J{System Alerts /admin/alerts}
    J --> K[Automated Notification /notifications]
    
    L[Admin Analytics /admin/analytics] --> M[Resource Allocation Plans]
    M --> N[Infrastructure Improvements]
```

### 1. Citizen Reporting Loop
- **Identify & Locate**: Citizens use the mobile-first `/report` tool to capture photos and GPS coordinates of leaks or blockages.
- **Verification**: Reports appear in the Admin `/admin/reports` console for validation.
- **Resolution**: Once verified and fixed, the reporting citizen is automatically awarded **Governance Points**.

### 2. Reward & Logistics Loop
- **Engagement**: Citizens track their rank (Elite, Gold, etc.) in the `/rewards` section.
- **Redemption**: Admins manage physical inventory and fulfillment via the `/admin/rewards` module, ensuring tangible benefits for civic participation.

### 3. Monitoring & Response Loop
- **Active Monitoring**: Admins use the `/admin/map` and `/admin/analytics` to identify pressure drops or quality clusters.
- **Direct Communication**: Emergency alerts are broadcasted via the `/admin/alerts` console directly to the citizen notification feed.

---

## Technical Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4 (using `@theme` variables)
- **Typography**: `next/font/google` (Public Sans for headlines, Inter for body copy)
- **Icons**: Material Symbols Outlined (FILL variation enabled for active states)
- **Architecture**: Modular Component-Driven Design (Atomic components for cards, charts, and tables).
