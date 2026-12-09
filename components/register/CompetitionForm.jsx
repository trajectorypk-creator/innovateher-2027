'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Image as ImageIcon, Lock } from 'lucide-react';
import { TextInput, SelectInput, Checkbox } from '@/components/ui/Field';
import { useToast } from '@/components/Toast';
import { compressImage } from '@/lib/image';
import { CATEGORIES, EVENT, EARLY_BIRD_NOTE, computeFee } from '@/lib/constants';
import { formatPKR } from '@/lib/utils';
import SummarySidebar from './SummarySidebar';

const STEPS = ['Category & Challenge', 'Lead Participant', 'Team Members', 'Fee & Payment'];

const emptyMember = () => ({ name: '', email: '', phone: '', educationLevel: '', institution: '', degreeClass: '' });

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim());
const phoneOk = (v) => /^[0-9+\-\s()]{7,}$/.test(String(v || '').trim());

export default function CompetitionForm({ competitions = [], bankDetails = {}, registrationOpen = true, preselect = '', onSuccess }) {
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [useMyDetails, setUseMyDetails] = useState(false);
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    category: '',
    competition: preselect || '',
    teamType: 'individual',
    teamSize: 1,
    lead: { fullName: '', phone: '', email: '', institution: '', educationLevel: '' },
    members: [],
    screenshot: '',
    referralCode: '',
    agreeTruth: false,
    agreeRules: false,
  });

  const comp = useMemo(() => competitions.find((c) => c.id === form.competition) || null, [competitions, form.competition]);
  const minTeam = comp?.minTeam || 1;
  const maxTeam = comp?.maxTeam || 1;
  const effectiveTeamSize = form.teamType === 'team' ? Math.min(Math.max(form.teamSize, minTeam), maxTeam) : 1;
  const feeMode = comp?.feeMode || 'per-person';
  const { unit: unitFee, total: totalFee, normalTotal: normalTotalFee } = computeFee(comp, {
    teamType: form.teamType,
    teamSize: effectiveTeamSize,
  });
  const isTeamPrice = form.teamType === 'team' || feeMode === 'per-team';
  const showDiscount = Number(normalTotalFee) > Number(totalFee);

  // Keep the members array length in sync with the effective team size.
  useEffect(() => {
    const needed = Math.max(0, effectiveTeamSize - 1);
    setForm((f) => {
      if (f.members.length === needed) return f;
      const members = [...f.members];
      while (members.length < needed) members.push(emptyMember());
      members.length = needed;
      return { ...f, members };
    });
  }, [effectiveTeamSize]);

  // Reset the participation mode when the competition changes. Hybrid modules
  // (Robo Race / Circuit Design) default to Team up to the full team size; solo
  // modules default to Individual; other modules keep the user's choice.
  useEffect(() => {
    if (!comp) return;
    setForm((f) => {
      if (maxTeam === 1) return { ...f, teamType: 'individual', teamSize: 1 };
      if (comp.feeMode === 'team-or-individual') return { ...f, teamType: 'team', teamSize: maxTeam };
      return {
        ...f,
        teamType: f.teamType,
        teamSize: f.teamType === 'team' ? Math.min(Math.max(f.teamSize || minTeam, minTeam), maxTeam) : 1,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.competition]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setLead = (k, v) => setForm((f) => ({ ...f, lead: { ...f.lead, [k]: v } }));
  const setMember = (i, k, v) =>
    setForm((f) => {
      const members = f.members.map((m, idx) => (idx === i ? { ...m, [k]: v } : m));
      return { ...f, members };
    });

  // "Use my details" for member 1.
  useEffect(() => {
    if (form.members.length === 0) return;
    setForm((f) => {
      if (f.members.length === 0) return f;
      const m1 = f.members[0];
      const members = [...f.members];
      if (useMyDetails) {
        members[0] = {
          ...m1,
          name: m1.name || f.lead.fullName,
          email: f.lead.email,
          phone: f.lead.phone,
          educationLevel: f.lead.educationLevel,
          institution: f.lead.institution,
        };
      }
      return { ...f, members };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useMyDetails]);

  function validate(current) {
    const e = {};
    if (current === 1) {
      if (!form.category) e.category = 'Select a participation category.';
      if (!form.competition) e.competition = 'Select a competition.';
    }
    if (current === 2) {
      const l = form.lead;
      if (!l.fullName.trim()) e.fullName = 'Full name is required.';
      if (!phoneOk(l.phone)) e.phone = 'Enter a valid phone number.';
      if (!emailOk(l.email)) e.email = 'Enter a valid email address.';
      if (!l.institution.trim()) e.institution = 'Institution name is required.';
      if (!l.educationLevel.trim()) e.educationLevel = 'Grade / education level is required.';
    }
    if (current === 3) {
      form.members.forEach((m, i) => {
        if (!m.name.trim()) e[`m${i}name`] = 'Member name is required.';
        if (m.email && !emailOk(m.email)) e[`m${i}email`] = 'Invalid email.';
      });
    }
    if (current === 4) {
      if (!form.screenshot) e.screenshot = 'Upload your payment screenshot.';
      if (!form.agreeTruth) e.agreeTruth = 'Please confirm the details are accurate.';
      if (!form.agreeRules) e.agreeRules = 'Please accept the competition rules.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const next = () => {
    if (!validate(step)) return;
    setStep((s) => Math.min(4, s + 1));
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  async function handleFile(file) {
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImage(file);
      setPreview(dataUrl);
      // The compressed image alone satisfies the payment step, so Step 4
      // validation passes immediately — even if the hosting upload below is
      // unavailable. We then upgrade to the hosted URL when it succeeds.
      set('screenshot', dataUrl);
      setErrors((e) => ({ ...e, screenshot: undefined }));
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUrl }),
        });
        const data = await res.json();
        if (res.ok && data?.url) set('screenshot', data.url);
      } catch {
        // Keep the locally compressed image as the proof of payment.
      }
      toast.success('Payment screenshot uploaded.');
    } catch (err) {
      toast.error(err.message || 'Could not upload screenshot.');
    } finally {
      setUploading(false);
    }
  }

  async function copy(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied.`);
    } catch {
      toast.error('Copy failed — please copy manually.');
    }
  }

  async function submit() {
    // The payment step is satisfied by the uploaded screenshot alone — no
    // transaction ID is required anywhere in the flow.
    if (!validate(4)) {
      toast.error(
        form.screenshot ? 'Please accept the confirmations to continue.' : 'Please upload your payment screenshot.'
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: form.category,
          competition: form.competition,
          teamType: form.teamType,
          teamSize: effectiveTeamSize,
          lead: form.lead,
          members: form.members,
          screenshot: form.screenshot,
          referralCode: form.referralCode,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      toast.success(`Registration successful — ${data.regId}`);
      onSuccess?.(data);
      // Reset for a fresh submission.
      setForm({
        category: '',
        competition: '',
        teamType: 'individual',
        teamSize: 1,
        lead: { fullName: '', phone: '', email: '', institution: '', educationLevel: '' },
        members: [],
        screenshot: '',
        referralCode: '',
        agreeTruth: false,
        agreeRules: false,
      });
      setPreview('');
      setUseMyDetails(false);
      setStep(1);
      setErrors({});
    } catch (err) {
      toast.error(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  }

  if (!registrationOpen) {
    return (
      <div className="card border-gold/30 bg-gold/5 p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
          <Lock className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <h3 className="mt-3 font-display text-lg font-bold uppercase tracking-wide text-gold-light">Registration Closed</h3>
        <p className="mt-2 text-sm text-slate-400">
          Competition registration is currently closed. Please check back soon or contact us at {EVENT.contact}.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
      <div className="card p-6 sm:p-8">
      {/* Stepper */}
      <ol className="mb-8 grid grid-cols-4 gap-2">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const done = n < step;
          const current = n === step;
          return (
            <li key={label} className="flex flex-col items-center gap-2 text-center">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition ${
                  done
                    ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-300'
                    : current
                    ? 'border-gold/60 bg-gold-grad text-obsidian'
                    : 'border-edge bg-obsidian text-slate-500'
                }`}
              >
                {done ? <Check className="h-4 w-4" strokeWidth={2} /> : n}
              </span>
              <span className={`text-[11px] font-semibold uppercase tracking-wide ${current ? 'text-white' : 'text-slate-500'}`}>
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Step 1 */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <p className="label">Participation Category <span className="text-rose-400">*</span></p>
            <div className="grid gap-3 sm:grid-cols-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => set('category', c.id)}
                  className={`rounded-xl border p-4 text-left transition ${
                    form.category === c.id ? 'border-gold/60 bg-gold/10' : 'border-edge bg-obsidian/50 hover:border-cyber/50'
                  }`}
                >
                  <p className="font-ui text-sm font-bold text-white">{c.name}</p>
                  <p className="mt-1 text-xs text-slate-400">{c.grades}</p>
                  <p className="text-xs text-slate-500">{c.ages}</p>
                </button>
              ))}
            </div>
            {errors.category && <p className="field-error">{errors.category}</p>}
          </div>

          <SelectInput
            label="Competition / Challenge"
            required
            value={form.competition}
            error={errors.competition}
            onChange={(e) => set('competition', e.target.value)}
          >
            <option value="">Select a competition…</option>
            {competitions
              .filter((c) => c.selectable !== false)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} —{' '}
                  {c.feeMode === 'team-or-individual'
                    ? `${formatPKR(c.fee)}/team (2–3) · Individual ${formatPKR(c.individualFee ?? c.fee)}`
                    : `${formatPKR(c.fee)}${c.feeMode === 'per-team' ? '/team' : '/person'}`}
                </option>
              ))}
          </SelectInput>

          <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/5 p-4 text-xs leading-relaxed text-cyan-200/90">
            <span className="font-semibold text-cyan-300">Tech Quiz-Jeopardy</span> is mandatory for all teams
            participating — no Registration charges, you are automatically enrolled.
          </div>

          <div>
            <p className="label">Team Type <span className="text-rose-400">*</span></p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(comp && feeMode === 'team-or-individual'
                ? [
                    { id: 'team', label: `Team (Up to ${maxTeam} Members)`, desc: `${formatPKR(comp.fee)} / team` },
                    { id: 'individual', label: 'Interested Individual (Solo)', desc: `${formatPKR(comp.individualFee ?? comp.fee)} / person` },
                  ]
                : [
                    { id: 'individual', label: 'Individual', desc: 'Registering on your own.' },
                    { id: 'team', label: 'Team', desc: comp ? `Up to ${maxTeam} members.` : 'Register with teammates.' },
                  ]
              ).map((t) => {
                const disabled = t.id === 'team' && maxTeam === 1;
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => set('teamType', t.id)}
                    className={`rounded-xl border p-4 text-left transition disabled:opacity-40 ${
                      form.teamType === t.id ? 'border-cyber/60 bg-cyber/10' : 'border-edge bg-obsidian/50 hover:border-cyber/50'
                    }`}
                  >
                    <p className="font-ui text-sm font-bold text-white">{t.label}</p>
                    <p className="mt-1 text-xs text-slate-400">{t.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {form.teamType === 'team' && comp && (
            <SelectInput label="Team Size (including lead)" value={form.teamSize} onChange={(e) => set('teamSize', Number(e.target.value))}>
              {Array.from({ length: maxTeam - minTeam + 1 }, (_, i) => minTeam + i).map((n) => (
                <option key={n} value={n}>{n} members</option>
              ))}
            </SelectInput>
          )}

          {comp && (
            <div className="rounded-xl border border-edge bg-obsidian/50 p-4 text-sm text-slate-400">
              <span className="text-gold-light">Selected:</span> {comp.name} ·{' '}
              {feeMode === 'team-or-individual'
                ? `${formatPKR(comp.fee)} per team (2–3) or ${formatPKR(comp.individualFee ?? comp.fee)} individual`
                : isTeamPrice
                ? `${formatPKR(unitFee)} per team`
                : `${formatPKR(unitFee)} per participant`}{' '}
              · {minTeam === maxTeam ? `${minTeam} member` : `${minTeam}–${maxTeam} members`}
            </div>
          )}
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextInput label="Full Name" required value={form.lead.fullName} error={errors.fullName} onChange={(e) => setLead('fullName', e.target.value)} placeholder="e.g. Ayesha Khan" />
          <TextInput label="Phone / WhatsApp" required value={form.lead.phone} error={errors.phone} onChange={(e) => setLead('phone', e.target.value)} placeholder="03XXXXXXXXX" />
          <TextInput label="Email" type="email" required value={form.lead.email} error={errors.email} onChange={(e) => setLead('email', e.target.value)} placeholder="you@example.com" />
          <TextInput label="Institution / School" required className="sm:col-span-2" value={form.lead.institution} error={errors.institution} onChange={(e) => setLead('institution', e.target.value)} placeholder="School name" />
          <TextInput label="Grade / Education Level" required className="sm:col-span-2" value={form.lead.educationLevel} error={errors.educationLevel} onChange={(e) => setLead('educationLevel', e.target.value)} placeholder="e.g. Grade 10" />
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="space-y-5">
          {effectiveTeamSize <= 1 ? (
            <div className="rounded-xl border border-edge bg-obsidian/50 p-6 text-center text-sm text-slate-400">
              This is an individual registration — no additional team members are required.
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between rounded-xl border border-edge bg-obsidian/50 px-4 py-3">
                <span className="text-sm text-slate-300">Quick-fill Member 1 with the lead participant’s details</span>
                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={useMyDetails} onChange={(e) => setUseMyDetails(e.target.checked)} className="h-4 w-4 accent-amber-500" />
                  Use my details
                </label>
              </div>

              {form.members.map((m, i) => (
                <div key={i} className="rounded-xl border border-edge bg-obsidian/40 p-5">
                  <p className="mb-4 font-ui text-sm font-bold uppercase tracking-wide text-gold-light">Member {i + 1}</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextInput label="Full Name" required value={m.name} error={errors[`m${i}name`]} onChange={(e) => setMember(i, 'name', e.target.value)} />
                    <TextInput label="Email" type="email" value={m.email} error={errors[`m${i}email`]} onChange={(e) => setMember(i, 'email', e.target.value)} disabled={useMyDetails && i === 0} />
                    <TextInput label="Phone" value={m.phone} onChange={(e) => setMember(i, 'phone', e.target.value)} disabled={useMyDetails && i === 0} />
                    <TextInput label="Education Level" value={m.educationLevel} onChange={(e) => setMember(i, 'educationLevel', e.target.value)} disabled={useMyDetails && i === 0} />
                    <TextInput label="Institution" value={m.institution} onChange={(e) => setMember(i, 'institution', e.target.value)} disabled={useMyDetails && i === 0} />
                    <TextInput label="Degree / Class" value={m.degreeClass} onChange={(e) => setMember(i, 'degreeClass', e.target.value)} placeholder="e.g. Grade 11" />
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {/* Step 4 */}
      {step === 4 && (
        <div className="space-y-6">
          {showDiscount && (
            <p className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-amber-300">
              {EARLY_BIRD_NOTE}
            </p>
          )}
          <div className="rounded-xl border border-gold/30 bg-gold/5 p-5">
            <p className="font-ui text-sm font-bold uppercase tracking-wide text-gold-light">Payment Details</p>
            <p className="mt-1 text-xs text-slate-400">
              Transfer the total fee to any account below, then upload your payment screenshot.
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Bank', value: bankDetails.bankName },
                { label: 'Account Name', value: bankDetails.accountTitle },
                { label: 'Account Number', value: bankDetails.accountNumber },
                { label: 'IBAN', value: bankDetails.iban },
                { label: 'Easypaisa Name', value: bankDetails.easypaisaName },
                { label: 'Easypaisa Number', value: bankDetails.easypaisa },
              ]
                .filter((r) => r.value)
                .map((r) => (
                  <div key={r.label} className="flex items-center justify-between gap-3 rounded-lg border border-edge bg-obsidian/60 px-3 py-2">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-slate-500">{r.label}</p>
                      <p className="truncate font-mono text-slate-100">{r.value}</p>
                    </div>
                    <button type="button" onClick={() => copy(r.value, r.label)} className="btn-ghost btn-xs flex-none">
                      Copy
                    </button>
                  </div>
                ))}
            </div>
            <button type="button" onClick={() => copy(bankDetails.accountNumber || '', 'Account number')} className="btn-gold btn-xs mt-3">
              <Copy className="h-4 w-4" strokeWidth={1.75} /> Copy Account Number
            </button>
          </div>

          <div>
            <p className="label">Payment Screenshot <span className="text-rose-400">*</span></p>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
              onClick={() => fileRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition ${
                dragOver ? 'border-gold/60 bg-gold/10' : 'border-edge bg-obsidian/50 hover:border-cyber/50'
              }`}
            >
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
              {uploading ? (
                <p className="text-sm text-gold-light">Uploading &amp; compressing…</p>
              ) : preview ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={preview} alt="Payment screenshot preview" className="max-h-52 rounded-lg border border-edge" />
              ) : (
                <>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300">
                    <ImageIcon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <p className="mt-2 text-sm text-slate-300">Drag &amp; drop your screenshot, or click to browse</p>
                  <p className="mt-1 text-xs text-slate-500">JPG / PNG · auto-compressed · max 6MB</p>
                </>
              )}
            </div>
            {preview && (
              <button type="button" onClick={() => { set('screenshot', ''); setPreview(''); }} className="btn-ghost btn-xs mt-2">
                Remove image
              </button>
            )}
            {errors.screenshot && <p className="field-error">{errors.screenshot}</p>}
          </div>

          <TextInput label="Referral Code (optional)" value={form.referralCode} onChange={(e) => set('referralCode', e.target.value)} placeholder="Optional" />

          <div className="space-y-3 rounded-xl border border-edge bg-obsidian/50 p-4">
            <Checkbox checked={form.agreeTruth} onChange={(v) => set('agreeTruth', v)} error={errors.agreeTruth}>
              I confirm that all the information provided is accurate and complete.
            </Checkbox>
            <Checkbox checked={form.agreeRules} onChange={(v) => set('agreeRules', v)} error={errors.agreeRules}>
              I agree to the competition rules and understand that fees are non-refundable once verified.
            </Checkbox>
          </div>
        </div>
      )}

      {/* Nav */}
      <div className="mt-8 flex items-center justify-between gap-3">
        <button type="button" onClick={back} disabled={step === 1} className="btn-ghost">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} /> Back
        </button>
        {step < 4 ? (
          <button type="button" onClick={next} className="btn-gold px-7">
            Continue <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        ) : (
          <button type="button" onClick={submit} disabled={submitting} className="btn-gold px-7">
            {submitting ? 'Submitting…' : 'Submit Registration'}
          </button>
        )}
      </div>

      {/* Sticky mobile total */}
      <div className="mt-6 flex items-center justify-between rounded-xl border border-edge bg-obsidian/60 px-4 py-3 text-sm lg:hidden">
        <span className="text-slate-400">Total Fee</span>
        <span className="font-display font-bold tabular-nums text-gold-light">{formatPKR(totalFee)}</span>
      </div>
      </div>

      <SummarySidebar
        competition={comp}
        category={form.category}
        teamType={form.teamType}
        teamSize={effectiveTeamSize}
        maxTeam={maxTeam}
        feePerParticipant={unitFee}
        feeMode={feeMode}
        totalFee={totalFee}
        normalTotalFee={normalTotalFee}
        bankDetails={bankDetails}
      />
    </div>
  );
}
