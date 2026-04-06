# 📋 WAREHOUSE REFACTOR - FILE BY FILE GUIDE

## 🎯 IMPLEMENTATION ORDER

Copy this exact sequence when talking to Base44 AI:

---

## 📝 STEP 1: Initial Prompt

**Say to Base44 AI:**

```
I need to implement a warehouse admin refactor. I will provide 11 files one by one.

Please create the following structure and wait for each file content:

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
    └── WarehouseAdmin.jsx (replace existing)

Rules:
- Create files exactly as I provide them
- Do not modify content
- Do not suggest changes
- Wait for confirmation between files
- Report any errors immediately

Acknowledge if ready to receive files.
```

---

## 📂 STEP 2: Provide Files One by One

### FILE 1: useWarehouseData.js

**Say:**
```
FILE: hooks/useWarehouseData.js
```

**Then paste the entire content from useWarehouseData.js file**

**Wait for:** `✅ Created useWarehouseData.js. Ready for next file.`

---

### FILE 2: WarehouseContext.jsx

**Say:**
```
FILE: context/WarehouseContext.jsx
```

**Then paste the entire content from WarehouseContext.jsx file**

**Wait for:** `✅ Created WarehouseContext.jsx. Ready for next file.`

---

### FILE 3: warehouseUtils.js

**Say:**
```
FILE: utils/warehouseUtils.js
```

**Then paste the entire content from warehouseUtils.js file**

**Wait for:** `✅ Created warehouseUtils.js. Ready for next file.`

---

### FILE 4: WarehouseErrorBoundary.jsx

**Say:**
```
FILE: components/WarehouseErrorBoundary.jsx
```

**Then paste the entire content from WarehouseErrorBoundary.jsx file**

**Wait for:** `✅ Created WarehouseErrorBoundary.jsx. Ready for next file.`

---

### FILE 5: WarehouseLoadingSkeleton.jsx

**Say:**
```
FILE: components/WarehouseLoadingSkeleton.jsx
```

**Then paste the entire content from WarehouseLoadingSkeleton.jsx file**

**Wait for:** `✅ Created WarehouseLoadingSkeleton.jsx. Ready for next file.`

---

### FILE 6: MobileDashboardTab.jsx

**Say:**
```
FILE: components/tabs/MobileDashboardTab.jsx
```

**Then paste the entire content from MobileDashboardTab.jsx file**

**Wait for:** `✅ Created MobileDashboardTab.jsx. Ready for next file.`

---

### FILE 7: DashboardTab.jsx

**Say:**
```
FILE: components/tabs/DashboardTab.jsx
```

**Then paste the entire content from DashboardTab.jsx file**

**Wait for:** `✅ Created DashboardTab.jsx. Ready for next file.`

---

### FILE 8: OrdersTab.jsx

**Say:**
```
FILE: components/tabs/OrdersTab.jsx
```

**Then paste the entire content from OrdersTab.jsx file**

**Wait for:** `✅ Created OrdersTab.jsx. Ready for next file.`

---

### FILE 9: ProductsTab.jsx

**Say:**
```
FILE: components/tabs/ProductsTab.jsx
```

**Then paste the entire content from ProductsTab.jsx file**

**Wait for:** `✅ Created ProductsTab.jsx. Ready for next file.`

---

### FILE 10: NotificationsTab.jsx

**Say:**
```
FILE: components/tabs/NotificationsTab.jsx
```

**Then paste the entire content from NotificationsTab.jsx file**

**Wait for:** `✅ Created NotificationsTab.jsx. Ready for next file.`

---

### FILE 11: WarehouseAdmin.jsx (FINAL)

**Say:**
```
FILE: pages/WarehouseAdmin.jsx

IMPORTANT: This should REPLACE the existing WarehouseAdmin.jsx, not create a duplicate.
```

**Then paste the entire content from WarehouseAdmin.jsx file**

**Wait for:** `✅ Created WarehouseAdmin.jsx. All files complete.`

---

## ✅ STEP 3: Final Verification

**After all files are created, say:**

```
Please verify:
1. All 11 files exist in correct locations
2. Check for any import errors
3. Confirm WarehouseAdmin.jsx was replaced (not duplicated)
4. List any potential issues

Then test the warehouse admin at /WarehouseAdmin
```

---

## 🔧 STEP 4: If Errors Occur

If Base44 AI reports errors, ask:

```
What specific error occurred? Please show:
1. The error message
2. The file that failed
3. The line number (if applicable)

I will provide a corrected version.
```

---

## 📌 IMPORTANT NOTES

### Folder Restrictions
Base44 AI CANNOT create files in `/lib/` folder except `lib/PageNotFound.jsx`

All our files go in:
- ✅ `/hooks/` 
- ✅ `/context/`
- ✅ `/utils/`
- ✅ `/components/`
- ✅ `/pages/`

### Import Paths
All imports use `@/` alias which resolves to `src/`:
- `@/hooks/useWarehouseData` → `src/hooks/useWarehouseData.js`
- `@/context/WarehouseContext` → `src/context/WarehouseContext.jsx`
- etc.

### File Count
Total: **11 files**
- 1 hook file
- 1 context file  
- 1 utils file
- 2 component files
- 5 tab component files
- 1 main page file (replacement)

---

## 🎯 SUCCESS CRITERIA

After completion:
- [ ] Warehouse admin loads at `/WarehouseAdmin`
- [ ] All tabs render without errors
- [ ] Auto-refresh timer works
- [ ] Error boundary catches errors gracefully
- [ ] Loading skeletons show during data fetch
- [ ] No console errors

---

## 🆘 TROUBLESHOOTING

### Issue: "Cannot find module"
**Fix:** Check import paths - they should use `@/` alias

### Issue: "useWarehouse is not defined"  
**Fix:** Ensure WarehouseContext.jsx was created correctly

### Issue: "Duplicate WarehouseAdmin.jsx"
**Fix:** Tell Base44 to delete the old one and keep only the new one

### Issue: Syntax error in file
**Fix:** Re-paste the file content exactly as provided

---

## 📞 QUICK REFERENCE

**Total files:** 11  
**Total time:** ~10-15 minutes  
**Difficulty:** Easy (just copy/paste)  

**Order:**
1. Hook → 2. Context → 3. Utils → 4-5. Components → 6-10. Tabs → 11. Main

---

**Ready to start! Follow the steps above and you'll be done in 15 minutes.** 🚀
