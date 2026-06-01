import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { validateForm } from "../utils/validateForm";

const initialValues = { name: "", phone: "", vehicle: "", message: "" };

const ContactForm = ({ vehicles, onToast }) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!Object.keys(errors).length) return;
    const timer = setTimeout(() => setErrors({}), 3500);
    return () => clearTimeout(timer);
  }, [errors]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      onToast({ type: "error", message: "Please correct the highlighted fields." });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setValues(initialValues);
      onToast({ type: "success", message: "Request submitted. Team DP Car World will contact you shortly." });
    }, 1200);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="glass space-y-3 rounded-[24px] p-5">
      <input name="name" value={values.name} onChange={handleChange} placeholder="Full Name" className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white" />
      {errors.name && <p className="text-xs text-red-300">{errors.name}</p>}
      <input name="phone" value={values.phone} onChange={handleChange} placeholder="Phone Number" className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white" />
      {errors.phone && <p className="text-xs text-red-300">{errors.phone}</p>}
      <select name="vehicle" value={values.vehicle} onChange={handleChange} className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white">
        <option value="">Preferred Vehicle</option>
        {vehicles.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
      </select>
      {errors.vehicle && <p className="text-xs text-red-300">{errors.vehicle}</p>}
      <textarea name="message" value={values.message} onChange={handleChange} placeholder="Your Message" rows={4} className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white" />
      {errors.message && <p className="text-xs text-red-300">{errors.message}</p>}
      <button type="submit" className="btn-primary inline-flex w-full items-center justify-center gap-2" disabled={loading}>
        {loading ? <><LoaderCircle size={16} className="animate-spin" /> Sending...</> : "Request Callback"}
      </button>
    </form>
  );
};

export default ContactForm;
