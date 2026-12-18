import { CATEGORIES, EVENT } from '@/lib/constants';

export default function About() {
  return (
    <section id="about" className="shell py-20">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <span className="section-eyebrow">About the Festival</span>
          <h2 className="section-title">
            Pakistan’s First-Ever <span className="text-gold-light">Girls in Tech</span> Challenge
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400">
            Girls in Tech InnovateHER 2027 is a one day national festival dedicated to empowering young women to
            imagine, innovate and inspire. Organized by <strong className="text-slate-200">{EVENT.organizer}</strong>{' '}
            specialists in {EVENT.organizerDesc} the event brings together female students from across Karachi to
            compete, learn and showcase their potential in technology.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            From Robotics and circuit design to AI creativity and STEM Quiz challenges, InnovateHER 2027 offers a
            platform to build real skills, meet inspiring women in tech, and be recognised on a national stage.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            InnovateHER 2027 is more than a competition. It is an opportunity to inspire innovation, nurture future
            female tech leaders, and create pathways for the next generation of women in technology.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { k: 'Date', v: EVENT.date },
              { k: 'Time', v: EVENT.time },
              { k: 'Venue', v: EVENT.venue },
              { k: 'Open To', v: EVENT.participants },
              { k: 'Format', v: EVENT.duration },
              { k: 'Contact', v: EVENT.contact },
            ].map((x) => (
              <div key={x.k} className="card p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{x.k}</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-100">{x.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-5">
          <p className="font-ui text-sm font-bold uppercase tracking-wider text-slate-300">Participation Categories</p>
          {CATEGORIES.map((c, i) => (
            <div key={c.id} className={`card card-hover p-6 ${i === 0 ? 'border-cyber/40' : 'border-gold/30'}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">{c.name}</h3>
                </div>
                <span className={`chip ${i === 0 ? 'border-cyber/40 bg-cyber/10 text-indigo-200' : 'border-gold/40 bg-gold/10 text-amber-200'}`}>
                  {c.ages}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {i === 0
                  ? 'Designed for younger innovators getting started with technology — beginner-friendly challenges with strong mentorship and support.'
                  : 'For advanced innovators competing at a higher technical level across hardware, electronics, AI and STEM tracks.'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
