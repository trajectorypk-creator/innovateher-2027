'use client';

import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import { TextInput, SelectInput, Field } from '@/components/ui/Field';
import { useToast } from '@/components/Toast';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim());
const phoneOk = (v) => /^[0-9+\-\s()]{7,}$/.test(String(v || '').trim());

export default function VolunteerForm() {
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState('');
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    role: 'volunteer',
    fullName: '',
    email: '',
    phone: '',
    cnic: '',
    institution: '',
    educationLevel: '',
    city: '',
    motivation: '',
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!emailOk(form.email)) e.email = 'Enter a valid email.';
    if (!phoneOk(form.phone)) e.phone = 'Enter a valid phone number.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit() {
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Application failed');
      toast.success(`Application submitted — ${data.volId}`);
      setDone(data.volId);
      setForm({ role: 'volunteer', fullName: '', email: '', phone: '', cnic: '', institution: '', educationLevel: '', city: '', motivation: '' });
    } catch (err) {
      toast.error(err.message || 'Application failed.');
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="card p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
          <CircleCheck className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-white">Application Received</h3>
        <p className="mt-2 text-sm text-slate-400">
          Your reference ID is <span className="font-mono font-semibold text-gold-light">{done}</span>. Our team will
          contact you after review.
        </p>
        <button onClick={() => setDone('')} className="btn-ghost mt-6">Submit another application</button>
      </div>
    );
  }

  return (
    <div className="card p-6 sm:p-8">
      <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">Volunteer / Ambassador Registration</h3>
      <p className="mt-1 text-sm text-slate-400">Join the InnovateHER 2027 team on the ground or as a campus ambassador.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <SelectInput label="Role" value={form.role} onChange={(e) => set('role', e.target.value)} className="sm:col-span-2">
          <option value="volunteer">Event Volunteer</option>
          <option value="ambassador">Campus Ambassador</option>
        </SelectInput>
        <TextInput label="Full Name" required value={form.fullName} error={errors.fullName} onChange={(e) => set('fullName', e.target.value)} />
        <TextInput label="Email" type="email" required value={form.email} error={errors.email} onChange={(e) => set('email', e.target.value)} />
        <TextInput label="Phone / WhatsApp" required value={form.phone} error={errors.phone} onChange={(e) => set('phone', e.target.value)} />
        <TextInput label="CNIC (optional)" value={form.cnic} onChange={(e) => set('cnic', e.target.value)} />
        <TextInput label="Institution" value={form.institution} onChange={(e) => set('institution', e.target.value)} />
        <TextInput label="Education Level" value={form.educationLevel} onChange={(e) => set('educationLevel', e.target.value)} />
        <TextInput label="City" value={form.city} onChange={(e) => set('city', e.target.value)} className="sm:col-span-2" />
        <Field label="Why do you want to join?" className="sm:col-span-2">
          <textarea
            rows={4}
            value={form.motivation}
            onChange={(e) => set('motivation', e.target.value)}
            className="input resize-none"
            placeholder="Tell us briefly about your motivation…"
          />
        </Field>
      </div>

      <button onClick={submit} disabled={submitting} className="btn-gold mt-7 w-full sm:w-auto sm:px-10">
        {submitting ? 'Submitting…' : 'Submit Application'}
      </button>
    </div>
  );
}
