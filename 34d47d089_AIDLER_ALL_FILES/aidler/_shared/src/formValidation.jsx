// ============================================================
// AIDLER SHARED — Form Validation
// ============================================================
import { useState } from "react";

export function useForm(initialValues, validationRules = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (vals = values) => {
    const newErrors = {};
    Object.entries(validationRules).forEach(([field, rules]) => {
      const val = vals[field];
      if (rules.required && (!val || val.toString().trim() === "")) {
        newErrors[field] = rules.required === true ? `${field} ist erforderlich` : rules.required;
      } else if (rules.email && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newErrors[field] = "Gültige E-Mail-Adresse eingeben";
      } else if (rules.phone && val && !/^[\d\s\+\-\(\)]{6,}$/.test(val)) {
        newErrors[field] = "Gültige Telefonnummer eingeben";
      } else if (rules.min && val && val.length < rules.min) {
        newErrors[field] = `Mindestens ${rules.min} Zeichen`;
      } else if (rules.pattern && val && !rules.pattern.test(val)) {
        newErrors[field] = rules.patternMsg || "Ungültiges Format";
      }
    });
    return newErrors;
  };

  const set = (field, value) => {
    const newVals = { ...values, [field]: value };
    setValues(newVals);
    if (touched[field]) {
      const errs = validate(newVals);
      setErrors(e => ({ ...e, [field]: errs[field] }));
    }
  };

  const touch = (field) => {
    setTouched(t => ({ ...t, [field]: true }));
    const errs = validate();
    setErrors(e => ({ ...e, [field]: errs[field] }));
  };

  const submit = () => {
    const allTouched = Object.keys(validationRules).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);
    const errs = validate();
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const reset = () => { setValues(initialValues); setErrors({}); setTouched({}); };

  return { values, errors, touched, set, touch, submit, reset, isValid: Object.keys(validate()).length === 0 };
}

export function ValidatedInput({ label, field, form, placeholder, type = "text", style = {} }) {
  const hasError = form.touched[field] && form.errors[field];
  const isValid = form.touched[field] && !form.errors[field] && form.values[field];
  return (
    <div style={{ marginBottom: 4 }}>
      {label && <label style={{ fontSize: 11, color: "#64748b", fontWeight: 700, display: "block", marginBottom: 4, letterSpacing: 0.5 }}>{label.toUpperCase()}</label>}
      <div style={{ position: "relative" }}>
        <input
          type={type}
          value={form.values[field] || ""}
          onChange={e => form.set(field, e.target.value)}
          onBlur={() => form.touch(field)}
          placeholder={placeholder}
          style={{
            width: "100%", background: "#1e293b",
            border: `1px solid ${hasError ? "#ef4444" : isValid ? "#22c55e" : "#334155"}`,
            borderRadius: 10, padding: "11px 36px 11px 14px", color: "#fff", fontSize: 14, outline: "none",
            boxSizing: "border-box", fontFamily: "Inter, sans-serif", ...style
          }} />
        {isValid && <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#22c55e", fontSize: 14 }}>✓</span>}
        {hasError && <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#ef4444", fontSize: 14 }}>✕</span>}
      </div>
      {hasError && <div style={{ fontSize: 11, color: "#ef4444", marginTop: 4, paddingLeft: 2 }}>{form.errors[field]}</div>}
    </div>
  );
}
