import React, { useState, useEffect } from 'react';
import { ResearchProject } from '../types';
import { ONGOING_PROJECTS } from '../data/projectsData';
import {
  Bell,
  CheckCircle2,
  ExternalLink,
  Mail,
  Copy,
  Check,
  X,
  Send,
} from 'lucide-react';

const SUBSCRIBED_STORAGE_KEY = 'teic_subscribed_project_ids';

export const OngoingProjects: React.FC = () => {
  const [subscribedIds, setSubscribedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SUBSCRIBED_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal state for subscribing to one or multiple projects
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([]);
  const [subscriberName, setSubscriberName] = useState('');
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subscriberOrg, setSubscriberOrg] = useState('');
  const [subscriberNote, setSubscriberNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SUBSCRIBED_STORAGE_KEY, JSON.stringify(subscribedIds));
    } catch {
      // ignore storage errors
    }
  }, [subscribedIds]);

  const openSubscribeModal = (projectId?: string) => {
    setIsSubmitted(false);
    setCopied(false);
    if (projectId) {
      setSelectedProjectIds([projectId]);
    } else {
      setSelectedProjectIds(
        subscribedIds.length > 0 ? subscribedIds : [ONGOING_PROJECTS[0].id]
      );
    }
    setIsModalOpen(true);
  };

  const toggleProjectSelection = (id: string) => {
    setSelectedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedProjects: ResearchProject[] = ONGOING_PROJECTS.filter((p) =>
    selectedProjectIds.includes(p.id)
  );

  const projectTitlesList = selectedProjects.map((p) => p.title).join(', ');
  const mailSubject = `[TEIC PROJECT SUBSCRIBE] ${
    selectedProjects.length === 1
      ? selectedProjects[0].title
      : `${selectedProjects.length} Ongoing Projects`
  }`;

  const mailBody = `Name: ${subscriberName}
Email: ${subscriberEmail}${subscriberOrg ? `\nOrganisation: ${subscriberOrg}` : ''}

Subscribed Project(s):
${selectedProjects.map((p) => `- ${p.title}`).join('\n')}

How I would like to follow or contribute:
${subscriberNote.trim() ? subscriberNote.trim() : 'Please add me to topic-specific meetings, collaboration discussions, and project development roadmaps.'}`;

  const mailtoLink = `mailto:josh.mcgiff@ul.ie?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(mailBody)}`;

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedProjectIds.length === 0) return;

    setIsSubmitting(true);

    // Persist subscriptions locally so cards show Subscribed state
    setSubscribedIds((prev) => {
      const merged = new Set([...prev, ...selectedProjectIds]);
      return Array.from(merged);
    });

    try {
      const existingRaw = localStorage.getItem('teic_project_subscriptions') || '[]';
      const records = JSON.parse(existingRaw);
      records.push({
        fullName: subscriberName,
        email: subscriberEmail,
        organization: subscriberOrg,
        projects: selectedProjects.map((p) => p.title),
        note: subscriberNote,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('teic_project_subscriptions', JSON.stringify(records));
    } catch {
      // ignore storage errors
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      try {
        window.location.href = mailtoLink;
      } catch {
        // fallback buttons shown in confirmation UI
      }
    }, 250);
  };

  const handleCopySubscription = () => {
    navigator.clipboard.writeText(
      `To: josh.mcgiff@ul.ie\nSubject: ${mailSubject}\n\n${mailBody}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleUnsubscribeLocal = (projectId: string) => {
    setSubscribedIds((prev) => prev.filter((id) => id !== projectId));
  };

  return (
    <section
      id="projects"
      className="py-16 lg:py-24 border-b border-[#294B37] bg-[#1C3728]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 text-xs uppercase tracking-widest font-sans font-semibold text-[#BCB6A4] mb-2">
              <span className="text-[#E7E3D3]">Tionscadail Gníomhach</span>
              <span className="hidden sm:inline text-[#4B8263]" aria-hidden="true">
                —
              </span>
              <span className="text-[#918B7A]">Active Research & Open Tooling</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#F5F1E4]">
              Ongoing Projects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#C8C2AF] leading-relaxed">
              Current TEIC research and open-source engineering streams. Subscribing to any project will add you to topic-specific meetings, collaboration discussions, and project development roadmaps.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => openSubscribeModal()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#162B1F] bg-[#E7E3D3] hover:bg-[#F5F1E4] rounded-lg transition-colors whitespace-nowrap shadow-sm cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5 text-[#162B1F]" />
              <span>Subscribe to Updates</span>
            </button>
          </div>
        </div>

        {/* Balanced 6-col Grid: 2 Top Cards (col-span-3), 3 Bottom Cards (col-span-2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-7">
          {ONGOING_PROJECTS.map((project, idx) => {
            const isSubscribed = subscribedIds.includes(project.id);
            const colSpanClass =
              idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <article
                key={project.id}
                className={`${colSpanClass} p-6 sm:p-7 rounded-xl bg-[#224231] border border-[#355D46] hover:border-[#4B8263] shadow-sm transition-colors flex flex-col justify-between`}
              >
                <div>
                  {/* Index & Clean Unboxed Metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-[#918B7A] tracking-wider font-medium tabular-nums">
                      {project.index} / PROJECT
                    </span>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-sans text-[#BCB6A4]">
                      {project.meta.map((item, metaIdx) => (
                        <React.Fragment key={item}>
                          <span>{item}</span>
                          {metaIdx < project.meta.length - 1 && (
                            <span aria-hidden="true" className="text-[#4B8263]">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F5F1E4] leading-snug mb-3">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#C8C2AF] leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Focus Areas */}
                  <div className="space-y-1.5 pt-3 border-t border-[#294B37] mb-6">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#E7E3D3] block mb-2 font-semibold">
                      Key Areas:
                    </span>
                    {project.focusAreas.map((area) => (
                      <div
                        key={area}
                        className="flex items-start gap-2.5 text-xs text-[#C8C2AF] leading-normal"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#E7E3D3]/70 mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="pt-4 border-t border-[#294B37] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => openSubscribeModal(project.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSubscribed
                          ? 'bg-[#162B1F] text-[#E7E3D3] border border-[#4B8263] hover:bg-[#294F3C]'
                          : 'bg-[#E7E3D3] text-[#162B1F] hover:bg-[#F5F1E4] shadow-sm'
                      }`}
                    >
                      {isSubscribed ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Subscribed</span>
                        </>
                      ) : (
                        <>
                          <Bell className="w-3.5 h-3.5 text-[#162B1F]" />
                          <span>Subscribe</span>
                        </>
                      )}
                    </button>

                    {isSubscribed && (
                      <button
                        onClick={() => handleUnsubscribeLocal(project.id)}
                        className="text-[11px] text-[#918B7A] hover:text-[#E7E3D3] transition-colors cursor-pointer"
                        title="Remove local subscribed marker"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  {project.referenceLink && (
                    <a
                      href={project.referenceLink.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E7E3D3] hover:text-[#F5F1E4] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>{project.referenceLink.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Subscription Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="subscribe-modal-title"
        >
          <div className="w-full max-w-xl rounded-xl bg-[#224231] border border-[#4B8263] shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#162B1F] border-b border-[#355D46] flex items-center justify-between gap-4">
              <div>
                <h3
                  id="subscribe-modal-title"
                  className="font-serif text-xl font-semibold text-[#F5F1E4]"
                >
                  Subscribe to Ongoing Projects
                </h3>
                <p className="text-xs text-[#BCB6A4] mt-0.5">
                  Subscribing adds you to topic-specific meetings, collaboration discussions, and project development roadmaps
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                aria-label="Close subscription dialog"
                className="p-1.5 text-[#BCB6A4] hover:text-[#F5F1E4] hover:bg-[#224231] rounded-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5">
              {isSubmitted ? (
                <div className="py-4 text-center space-y-5">
                  <CheckCircle2 className="w-11 h-11 text-[#E7E3D3] mx-auto" />
                  <div>
                    <h4 className="font-serif text-2xl font-semibold text-[#F5F1E4]">
                      Go raibh maith agat!
                    </h4>
                    <p className="text-sm text-[#C8C2AF] max-w-md mx-auto mt-2 leading-relaxed">
                      Your subscription request has been formatted to send to{' '}
                      <strong className="text-[#F5F1E4]">josh.mcgiff@ul.ie</strong>. If your email client did not open automatically, use the button below or copy the message.
                    </p>
                  </div>

                  <div className="p-4 bg-[#162B1F] rounded-lg border border-[#355D46] text-left text-xs space-y-2 text-[#C8C2AF]">
                    <div>
                      <span className="text-[#918B7A] font-semibold">Projects: </span>
                      <span className="text-[#F5F1E4]">{projectTitlesList}</span>
                    </div>
                    <div>
                      <span className="text-[#918B7A] font-semibold">Subscriber: </span>
                      <span className="text-[#E7E3D3]">
                        {subscriberName} ({subscriberEmail})
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#162B1F] bg-[#E7E3D3] hover:bg-[#F5F1E4] rounded-lg transition-colors shadow-sm"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <button
                      onClick={handleCopySubscription}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#E7E3D3] bg-[#162B1F] hover:bg-[#294F3C] border border-[#355D46] rounded-lg transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-300 font-semibold">
                            Copied!
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#BCB6A4]" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="text-xs font-medium text-[#BCB6A4] hover:text-[#F5F1E4] hover:underline cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribeSubmit} className="space-y-4">
                  {/* Project Checkboxes */}
                  <div>
                    <label className="block text-xs font-semibold text-[#E7E3D3] mb-2">
                      Select project(s) to subscribe to *
                    </label>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {ONGOING_PROJECTS.map((project) => {
                        const checked = selectedProjectIds.includes(project.id);
                        return (
                          <label
                            key={project.id}
                            className={`flex items-start gap-3 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#162B1F] border-[#E7E3D3] text-[#F5F1E4]'
                                : 'bg-[#162B1F]/50 border-[#355D46] text-[#C8C2AF] hover:border-[#4B8263]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleProjectSelection(project.id)}
                              className="mt-0.5 accent-[#E7E3D3] rounded cursor-pointer"
                            />
                            <div>
                              <div className="font-semibold text-[#F5F1E4]">
                                {project.title}
                              </div>
                              <div className="text-[11px] text-[#918B7A] mt-0.5">
                                {project.meta.join(' · ')}
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                    {selectedProjectIds.length === 0 && (
                      <p className="text-[11px] text-amber-300 mt-1.5">
                        Please select at least one project above.
                      </p>
                    )}
                  </div>

                  {/* Subscriber Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-[#BCB6A4] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={subscriberName}
                        onChange={(e) => setSubscriberName(e.target.value)}
                        placeholder="e.g. Máire Ní Shé"
                        className="w-full px-3.5 py-2 text-sm bg-[#162B1F] border border-[#355D46] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E7E3D3] text-[#F5F1E4] placeholder-[#918B7A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#BCB6A4] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={subscriberEmail}
                        onChange={(e) => setSubscriberEmail(e.target.value)}
                        placeholder="e.g. maire@example.ie"
                        className="w-full px-3.5 py-2 text-sm bg-[#162B1F] border border-[#355D46] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E7E3D3] text-[#F5F1E4] placeholder-[#918B7A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#BCB6A4] mb-1">
                      Organisation{' '}
                      <span className="text-[#918B7A] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={subscriberOrg}
                      onChange={(e) => setSubscriberOrg(e.target.value)}
                      placeholder="University, community group, or company"
                      className="w-full px-3.5 py-2 text-sm bg-[#162B1F] border border-[#355D46] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E7E3D3] text-[#F5F1E4] placeholder-[#918B7A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#BCB6A4] mb-1">
                      Interests or how you would like to follow{' '}
                      <span className="text-[#918B7A] font-normal">(Optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      value={subscriberNote}
                      onChange={(e) => setSubscriberNote(e.target.value)}
                      placeholder="e.g. Happy to receive project updates, share dialect feedback, or contribute code..."
                      className="w-full px-3.5 py-2 text-sm bg-[#162B1F] border border-[#355D46] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E7E3D3] text-[#F5F1E4] placeholder-[#918B7A]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#294B37]">
                    <span className="text-[11px] text-[#918B7A]">
                      Sent directly to{' '}
                      <strong className="text-[#BCB6A4]">josh.mcgiff@ul.ie</strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(false)}
                        className="px-3.5 py-2 text-xs font-medium text-[#BCB6A4] hover:text-[#F5F1E4] transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting || selectedProjectIds.length === 0}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#162B1F] bg-[#E7E3D3] hover:bg-[#F5F1E4] rounded-lg transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmitting ? 'Preparing...' : 'Subscribe'}</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
