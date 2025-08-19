# Toast Notification: Learning-Focused Figma → Code Architecture

## 🎯 **Learning Objectives**

A **simplified Toast Notification** implementation focused on understanding:
- **Design token extraction process** from Figma to CSS
- **CodeConnect mapping** between Figma properties and React props  
- **Real-time sync workflow** for design-to-code automation

**Implementation approach**: Thin wrapper around `react-toastify` + design token integration

---

## 🏗️ **Learning-Focused Architecture**

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FIGMA SIDE (SIMPLIFIED)                    │
└─────────────────────────────────────────────────────────────────────┘

    📐 Toast Component Design
    ├── 🎨 Simple Toast Container
    ├── 🎭 4 Variants: Success | Error | Warning | Info
    ├── 🏷️  Basic Properties:
    │   ├── Type: Variant (Success/Error/Warning/Info)
    │   └── Message: String
    │
    └── 🎨 Design Token Strategy (REUSE EXISTING)
        ├── Success: var(--sds-color-background-positive-tertiary)
        ├── Error: var(--sds-color-background-danger-tertiary)  
        ├── Warning: var(--sds-color-background-warning-tertiary)
        ├── Info: var(--sds-color-background-neutral-tertiary)
        └── Spacing: var(--sds-size-space-*) for padding

            ⬇️ Focus: Token Extraction Process ⬇️

┌─────────────────────────────────────────────────────────────────────┐
│                      SYNC MECHANISM (KEY LEARNING)                 │
└─────────────────────────────────────────────────────────────────────┘

    🔄 Real-Time Token Sync Workflow
    ├── 1. Designer changes color in Figma
    ├── 2. Run: npm run script:tokens  
    ├── 3. Script extracts Figma variables via API
    ├── 4. Generates/updates: src/theme.css
    ├── 5. Browser automatically picks up changes
    └── 6. Toast colors update in real-time!

    📊 What Gets Extracted:
    ├── --sds-color-background-positive-tertiary: #f0f9ff
    ├── --sds-color-background-danger-tertiary: #fef2f2  
    ├── --sds-color-background-warning-tertiary: #fffbeb
    └── --sds-size-space-300: 0.75rem

            ⬇️ Focus: CodeConnect Mapping ⬇️

┌─────────────────────────────────────────────────────────────────────┐
│                    CODE SIDE (MINIMAL WRAPPER)                     │
└─────────────────────────────────────────────────────────────────────┘

    📁 Simplified File Structure
    src/ui/primitives/Toast/
    ├── 📄 Toast.tsx              # Thin wrapper around react-toastify
    ├── 🎨 toast.css              # Uses design tokens from theme.css
    └── 📚 index.ts               # Clean exports
    
    src/figma/primitives/
    └── 📄 Toast.figma.tsx        # CodeConnect mapping (KEY LEARNING)
    
    src/stories/
    └── 📄 Toast.stories.tsx      # Storybook with live examples

    🔧 Minimal Implementation
    ├── react-toastify integration
    ├── CSS that uses design tokens
    ├── Simple wrapper function: showToast(type, message)
    └── CodeConnect mapping for Figma Dev Mode
```

---

## 🎓 **Key Learning Areas**

### **1. Design Token Extraction Process**

**What happens when you run `npm run script:tokens`:**

```javascript
// 1. Script connects to Figma API
const variables = await figma.getVariables(fileKey);

// 2. Extracts color/spacing values  
const tokens = {
  '--sds-color-background-positive-tertiary': '#f0f9ff',
  '--sds-color-background-danger-tertiary': '#fef2f2'
};

// 3. Generates CSS file
writeFileSync('src/theme.css', cssVariables);
```

**The magic**: Change a color in Figma → run sync → CSS updates automatically!

### **2. CodeConnect Mapping (Core Learning)**

**How Figma properties become React props:**

```typescript
// In Toast.figma.tsx
figma.connect(ToastDemo, "FIGMA_TOAST_NODE_ID", {
  props: {
    // Map Figma variant to code enum
    type: figma.enum("Variant", {
      Success: "success",    // Figma "Success" → code "success"  
      Error: "error",        // Figma "Error" → code "error"
      Warning: "warning",    // Figma "Warning" → code "warning"
      Info: "info"          // Figma "Info" → code "info"
    }),
    
    // Map Figma text property to code string
    message: figma.string("Message")
  },
  
  // Live example that appears in Figma Dev Mode
  example: ({ type, message }) => (
    <button onClick={() => showToast(type, message)}>
      Show {type} toast: {message}
    </button>
  )
});
```

**The magic**: Properties you set in Figma automatically appear as props in the code example!

### **3. Real-Time Sync Workflow**

**Complete design-to-code loop:**

```
1. 🎨 Designer: Changes toast success color in Figma (green → blue)
2. 🔄 Developer: Runs `npm run script:tokens`  
3. 📄 System: Updates CSS variable in src/theme.css
4. 🌐 Browser: Automatically uses new color (no restart needed)
5. 🎉 Result: Success toasts are now blue instead of green!
```

---

## ⚙️ **Simplified Implementation Details**

### **React Component (Wrapper Approach)**
```typescript
// Toast.tsx - Thin wrapper around react-toastify
import { toast } from 'react-toastify';
import './toast.css';

type ToastType = 'success' | 'error' | 'warning' | 'info';

export const showToast = (type: ToastType, message: string) => {
  toast[type](message, {
    className: `custom-toast-${type}` // Uses our CSS with design tokens
  });
};

// Demo component for CodeConnect
export const ToastDemo = ({ type, message }: { type: ToastType, message: string }) => (
  <button onClick={() => showToast(type, message)}>
    Show {type} toast
  </button>
);
```

### **CSS with Design Tokens**
```css
/* toast.css - Uses tokens from Figma */
.custom-toast-success {
  background: var(--sds-color-background-positive-tertiary) !important;
  border-left: 4px solid var(--sds-color-border-positive-default) !important;
  color: var(--sds-color-text-positive-default) !important;
}

.custom-toast-error {
  background: var(--sds-color-background-danger-tertiary) !important;
  border-left: 4px solid var(--sds-color-border-danger-default) !important;
  color: var(--sds-color-text-danger-default) !important;
}

/* When you change colors in Figma and run token sync, 
   these CSS variables automatically update! */
```

### **CodeConnect Mapping**
```typescript
// Toast.figma.tsx - Links Figma to code
import figma from "@figma/code-connect";
import { ToastDemo } from "primitives/Toast";

figma.connect(ToastDemo, "YOUR_FIGMA_TOAST_NODE_ID", {
  props: {
    type: figma.enum("Variant", {
      Success: "success",
      Error: "error", 
      Warning: "warning",
      Info: "info"
    }),
    message: figma.string("Message")
  },
  example: ({ type, message }) => (
    <ToastDemo type={type} message={message} />
  )
});
```

---

## 🎯 **Learning Workflow Process**

### **Phase 1: Design (10 min)**
1. Create simple Toast component in Figma
2. Add 4 variants (Success, Error, Warning, Info)
3. Set Message property
4. **Don't create new tokens** - reuse existing semantic colors

### **Phase 2: Extract Tokens (5 min)**
1. Run `npm run script:tokens`
2. **Watch**: How existing semantic tokens are already available
3. **Learn**: Which CSS variables control toast colors

### **Phase 3: Build Wrapper (15 min)**
1. Install react-toastify: `npm install react-toastify`
2. Create thin wrapper using design tokens
3. **Focus**: How CSS variables from Figma become component styles

### **Phase 4: Map with CodeConnect (10 min)**
1. Create `Toast.figma.tsx` mapping file
2. Map Figma variants to React props
3. Publish: `npx figma connect publish`
4. **Test**: See live examples in Figma Dev Mode

### **Phase 5: Test Sync Workflow (10 min)**
1. Change a color in Figma (e.g., make success toasts purple)
2. Run token sync
3. **Watch**: Toast colors update in browser automatically
4. **Understand**: Complete design-to-code pipeline

---

## ✅ **Success Criteria**

After this implementation, you'll understand:

🎓 **Token Extraction**: How Figma variables become CSS variables  
🎓 **CodeConnect Mapping**: How Figma properties link to React props  
🎓 **Sync Workflow**: How design changes flow to code automatically  
🎓 **Design System Integration**: How to reuse existing tokens vs creating new ones  
🎓 **Production Workflow**: How teams keep design and code in sync  

---

## 🚀 **Ready to Build!**

**Total time investment**: ~45 minutes  
**Key learning outcome**: Complete understanding of Figma → Code automation  
**Production applicability**: This workflow scales to complex design systems  

The goal is **learning the pipeline**, not building complex toast functionality. Once you understand this workflow, you can apply it to any component in a real design system! 🎯