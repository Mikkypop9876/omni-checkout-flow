# Merchant & Customer Dual-Dashboard Application Plan

A responsive dual-dashboard application featuring a Merchant view for shop management and a Customer view for shopping/checkout. Key features include ETH/NGN exchange rate integration, branch CRUD, and a multi-step checkout with real-time payment notification simulation.

## Scope Summary
- **Merchant Dashboard**: Manage shop branches (CRUD), view exchange rates (ETH/NGN), and dashboard overview.
- **Customer View**: Browse products, multi-step checkout, and dynamic printable receipts.
- **Core Integrations**: Real-time ETH/NGN exchange rate API, simulated WebSocket for payment success, and NGN currency formatting.
- **UI/UX**: Responsive design using Tailwind CSS and Radix UI components.

## Non-Goals
- Server-side persistence (Database/Supabase). All data will be managed in-memory/localStorage.
- Real production blockchain integration for payments.
- Real WebSocket server (will be mocked/simulated via client-side event emitters).

## Assumptions & Open Questions
- **Data Persistence**: Since no database is available, `localStorage` will be used to persist branch data and orders during the session.
- **API for Exchange Rate**: Will use a public API like CryptoCompare or CoinGecko (client-side fetch).
- **WebSocket**: Simulated using a `CustomEvent` or a mock listener to trigger the "Payment Success" flow.

## Affected Areas
- **Frontend Components**: Navigation (Sidebar/Navbar), Dashboard Layouts, CRUD Forms, Multi-step Checkout, Receipt.
- **State Management**: React Context or Zustand for global state (branches, cart, exchange rates).
- **Styles**: Tailwind CSS (already configured).

## Ordered Phases

### Phase 1: Foundation & State Management
- Set up routing (Merchant vs Customer).
- Create a global state hook/context for:
    - Shop branches list (Initial mock data).
    - Exchange rate data.
    - Cart and Order status.
- Implement the ETH/NGN exchange rate fetcher with loading/error handling.
- **Owner**: `frontend_engineer`

### Phase 2: Merchant Dashboard (Branch Management)
- Build the Merchant layout with Sidebar navigation.
- Implement the Branch Management page:
    - List view for branches.
    - Create/Edit/Delete modals/forms with validation.
- Display real-time ETH/NGN ticker in the header/sidebar.
- **Owner**: `frontend_engineer`

### Phase 3: Customer View & Shopping
- Build the Customer layout (Storefront).
- Implement a product list with prices formatted in NGN.
- Add "Add to Cart" functionality.
- **Owner**: `frontend_engineer`

### Phase 4: Checkout Flow & Payment Simulation
- Multi-step checkout UI:
    1. Shipping Info
    2. Order Summary
    3. Payment Selection
- Implement the "Client-side Listener" (Mock WebSocket):
    - A button to "Simulate Payment Success" which emits an event.
    - A listener that reacts to this event.
- **Owner**: `frontend_engineer`

### Phase 5: Receipt & Final Polish
- Design the dynamic, printable receipt component.
- Auto-trigger receipt display on payment success.
- Final CSS adjustments for responsiveness and NGN formatting helper.
- **Owner**: `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build core layouts, state, and complex Merchant/Customer features.
2. quick_fix_engineer — Handle final UI polish, receipt styling, and minor bug fixes.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** 
    - Implement React Router for navigation between `/merchant` and `/customer`.
    - Create a state management solution (Context) for shop branches and exchange rates.
    - Build the Branch CRUD operations.
    - Fetch ETH/NGN rates from a public API (e.g., `https://min-api.cryptocompare.com/data/price?fsym=ETH&tsyms=NGN`).
    - Implement the multi-step checkout.
    - Create a `usePaymentListener` hook that uses `window.addEventListener` to simulate a WebSocket.
- **Files:** `src/App.tsx`, `src/hooks/*`, `src/components/*`, `src/pages/*`
- **Depends on:** none
- **Acceptance criteria:** Merchant can add/edit branches; Customer can go through checkout; ETH/NGN rate is visible and refreshes.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:**
    - Create the Printable Receipt component with specific print-friendly CSS (`@media print`).
    - Ensure all currency displays use a consistent NGN format helper.
    - Fix any responsive layout issues in the Sidebar or Checkout steps.
- **Files:** `src/components/Receipt.tsx`, `src/index.css`
- **Depends on:** frontend_engineer
- **Acceptance criteria:** Clicking "Simulate Payment" shows a receipt; Receipt looks good when `window.print()` is triggered.

**Do not dispatch:** supabase_engineer (No database required).
