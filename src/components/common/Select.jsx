export default function Select({ options, labelKey, valueKey, name, value, onChange }) {
    return (
        <select
            name={name}
            value={value || ""}
            onChange={onChange}
            className="w-full border rounded-lg p-2"
        >
            <option value="">-- Chọn --</option>
            {options.map((item) => (
                <option key={item[valueKey]} value={item[valueKey]}>
                    {item[labelKey]}
                </option>
            ))}
        </select>
    );
}