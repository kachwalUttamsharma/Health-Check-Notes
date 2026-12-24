export default function InputField({
  label, id, value, onChange, unit, hint, ...props
}) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrapper">
        <input id={id} value={value} onChange={onChange} {...props} />
        {unit && <span className="input-unit">{unit}</span>}
      </div>
      {hint && <small className="field-hint">{hint}</small>}
    </div>
  );
}
