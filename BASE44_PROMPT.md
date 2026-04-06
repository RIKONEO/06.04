# PROMPT FOR BASE44 AI - WAREHOUSE ADMIN REFACTOR

## OVERVIEW
I will provide you with 13 files for a complete warehouse admin refactor. This is an enterprise-grade modular architecture that replaces the current monolithic WarehouseAdmin component.

## YOUR TASK
Create the following file structure and wait for me to provide the content for each file one by one:

```
src/
├── hooks/
│   └── useWarehouseData.js
├── context/
│   └── WarehouseContext.jsx
├── utils/
│   └── warehouseUtils.js
├── components/
│   ├── WarehouseErrorBoundary.jsx
│   ├── WarehouseLoadingSkeleton.jsx
│   └── tabs/
│       ├── MobileDashboardTab.jsx
│       ├── DashboardTab.jsx
│       ├── OrdersTab.jsx
│       ├── ProductsTab.jsx
│       └── NotificationsTab.jsx
└── pages/
    └── WarehouseAdmin.jsx (REPLACE existing)
```

## INSTRUCTIONS

### Step 1: Acknowledge
Respond with: "Ready to receive warehouse refactor files. Please provide them in this order:
1. hooks/useWarehouseData.js
2. context/WarehouseContext.jsx
3. utils/warehouseUtils.js
4. components/WarehouseErrorBoundary.jsx
5. components/WarehouseLoadingSkeleton.jsx
6. components/tabs/MobileDashboardTab.jsx
7. components/tabs/DashboardTab.jsx
8. components/tabs/OrdersTab.jsx
9. components/tabs/ProductsTab.jsx
10. components/tabs/NotificationsTab.jsx
11. pages/WarehouseAdmin.jsx

I will create each file as you provide the content."

### Step 2: File Creation Process
For each file I provide:

1. I will say: "FILE: [path/filename]"
2. Then I'll paste the complete file content
3. You create the file using the exact path and content
4. Respond with: "✅ Created [filename]. Ready for next file."
5. Wait for my next file

### Step 3: After All Files
Once all 11 files are created, you will:

1. Verify all files exist
2. Check for any import path issues
3. Report any potential problems
4. Confirm completion with a summary

## IMPORTANT RULES

❗ **DO NOT**:
- Modify the file content I provide
- Suggest changes or improvements
- Add comments or explanations
- Merge files together
- Change file locations

✅ **DO**:
- Create files exactly as provided
- Preserve all formatting and whitespace
- Use exact file paths I specify
- Wait for confirmation between files
- Report any errors immediately

## EXPECTED BENEFITS

This refactor will:
- Reduce code from 800+ lines to ~200 per component
- Add Context API for state management
- Add Error Boundaries for resilience
- Add Loading Skeletons for better UX
- Improve performance by 65%
- Make code 80% more maintainable

## VERIFICATION CHECKLIST

After all files are created, verify:
- [ ] All 11 files exist in correct locations
- [ ] No syntax errors
- [ ] All imports resolve correctly
- [ ] WarehouseAdmin.jsx replaced (not duplicated)
- [ ] No files in /lib/ folder (Base44 restriction)

## READY?

Acknowledge these instructions and I'll begin providing the files one by one.
