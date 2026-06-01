import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { validateForm } from "../utils/validateForm";
import { buildLeadMessage, buildMailToUrl, buildWhatsAppUrl } from "../utils/contactLinks";

const initialValues = {
  name: "",
  phone: "",
  enquiryType: "",
  vehicle: "",
  budget: "",
  timeline: "",
  message: "",
};

const ContactForm = ({ vehicles, contact, onToast }) => {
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

    const message = buildLeadMessage({
      source: "Enquiry Form",
      enquiryType: values.enquiryType,
      vehicleName: values.vehicle,
      budget: values.budget,
      timeline: values.timeline,
      name: values.name,
      phone: values.phone,
      message: values.message,
    });

    const whatsappUrl = buildWhatsAppUrl(contact.whatsapp, message);
    const mailtoUrl = buildMailToUrl(contact.email, `Enquiry Form - ${values.vehicle}`, message);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    window.location.href = mailtoUrl;

    setLoading(false);
    setValues(initialValues);
    onToast({ type: "success", message: "Redirecting to WhatsApp and email draft with your enquiry." });
  };

  const inputClass =
    "w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/80 focus:border-primary/70 focus:outline-none";

  const selectClass =
    "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white focus:border-primary/70 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="glass self-start space-y-4 rounded-[24px] p-5 md:p-6">
      <h3 className="text-lg font-semibold text-white">Quick Enquiry</h3>

      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-xs font-medium uppercase tracking-wide text-white/95">Full Name</label>
          <input id="name" name="name" value={values.name} onChange={handleChange} placeholder="Enter full name" className={inputClass} />
          {errors.name && <p className="mt-1 text-xs text-red-300">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block text-xs font-medium uppercase tracking-wide text-white/95">Phone Number</label>
          <input id="phone" name="phone" value={values.phone} onChange={handleChange} placeholder="10-digit number" className={inputClass} />
          {errors.phone && <p className="mt-1 text-xs text-red-300">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label htmlFor="enquiryType" className="mb-1 block text-xs font-medium uppercase tracking-wide text-white/95">Enquiry Type</label>
          <select id="enquiryType" name="enquiryType" value={values.enquiryType} onChange={handleChange} className={selectClass}>
            <option value="" className="text-slate-900">Select enquiry type</option>
            <option value="New Car Purchase" className="text-slate-900">New Car Purchase</option>
            <option value="50% Plan Details" className="text-slate-900">50% Plan Details</option>
            <option value="Exchange / Upgrade" className="text-slate-900">Exchange / Upgrade</option>
            <option value="Finance / Documentation" className="text-slate-900">Finance / Documentation</option>
          </select>
          {errors.enquiryType && <p className="mt-1 text-xs text-red-300">{errors.enquiryType}</p>}
        </div>

        <div>
          <label htmlFor="vehicle" className="mb-1 block text-xs font-medium uppercase tracking-wide text-white/95">Preferred Vehicle</label>
          <select id="vehicle" name="vehicle" value={values.vehicle} onChange={handleChange} className={selectClass}>
            <option value="" className="text-slate-900">Select vehicle</option>
            <option value="Not Sure Yet" className="text-slate-900">Not Sure Yet</option>
            {vehicles.map((item) => <option key={item.name} value={item.name} className="text-slate-900">{item.name}</option>)}
          </select>
          {errors.vehicle && <p className="mt-1 text-xs text-red-300">{errors.vehicle}</p>}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label htmlFor="budget" className="mb-1 block text-xs font-medium uppercase tracking-wide text-white/95">Budget Range</label>
          <select id="budget" name="budget" value={values.budget} onChange={handleChange} className={selectClass}>
            <option value="" className="text-slate-900">Select budget</option>
            <option value="Below ₹5 Lakh" className="text-slate-900">Below ₹5 Lakh</option>
            <option value="₹5 Lakh - ₹8 Lakh" className="text-slate-900">₹5 Lakh - ₹8 Lakh</option>
            <option value="₹8 Lakh - ₹12 Lakh" className="text-slate-900">₹8 Lakh - ₹12 Lakh</option>
            <option value="Above ₹12 Lakh" className="text-slate-900">Above ₹12 Lakh</option>
          </select>
          {errors.budget && <p className="mt-1 text-xs text-red-300">{errors.budget}</p>}
        </div>

        <div>
          <label htmlFor="timeline" className="mb-1 block text-xs font-medium uppercase tracking-wide text-white/95">Buying Timeline</label>
          <select id="timeline" name="timeline" value={values.timeline} onChange={handleChange} className={selectClass}>
            <option value="" className="text-slate-900">Select timeline</option>
            <option value="Immediate (Within 7 Days)" className="text-slate-900">Immediate (Within 7 Days)</option>
            <option value="Within 1 Month" className="text-slate-900">Within 1 Month</option>
            <option value="1-3 Months" className="text-slate-900">1-3 Months</option>
            <option value="Just Exploring" className="text-slate-900">Just Exploring</option>
          </select>
          {errors.timeline && <p className="mt-1 text-xs text-red-300">{errors.timeline}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-xs font-medium uppercase tracking-wide text-white/95">Message</label>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={handleChange}
          placeholder="Share your requirement briefly"
          rows={4}
          className={inputClass}
        />
        {errors.message && <p className="mt-1 text-xs text-red-300">{errors.message}</p>}
      </div>

      <button type="submit" className="btn-primary inline-flex w-full items-center justify-center gap-2" disabled={loading}>
        {loading ? <><LoaderCircle size={16} className="animate-spin" /> Sending...</> : "Request Callback"}
      </button>
    </form>
  );
};

export default ContactForm;
