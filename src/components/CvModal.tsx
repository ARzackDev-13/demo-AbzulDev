import { useEffect, useState } from 'react';
import { Check, Download, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { buildCvDocument } from '../utils/portfolioLogic';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setDownloaded(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profile, skillPillars, featuredProject, moreProjects } = portfolioData;

  const handleDownloadFile = () => {
    const content = buildCvDocument(
      profile.fullName,
      profile.cvSummary.headline,
      profile.cvSummary.email,
      profile.aboutLead,
      skillPillars,
      featuredProject,
      moreProjects
    );
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Arya-Randani-CV.txt';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E1E1E]/75 backdrop-blur-xs"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFFDF9] border-2 border-[#222222] shadow-[8px_8px_0px_#222222]"
      >
        <div className="px-6 py-4 bg-[#FDB022] border-b-2 border-[#222222] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold text-[#1E1E1E]/80">Curriculum Vitae</p>
            <h3
              id="cv-modal-title"
              className="text-2xl text-[#F04438]"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              {profile.fullName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV preview"
            className="w-10 h-10 inline-flex items-center justify-center bg-[#FFFDF9] text-[#1E1E1E] border-2 border-[#222222] hover:bg-[#1E1E1E] hover:text-[#FFFDF9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <p className="text-sm font-bold text-[#1E1E1E]">{profile.cvSummary.headline}</p>
            <p className="text-xs font-medium text-[#1E1E1E]/75 mt-1">
              {profile.cvSummary.education} · {profile.cvSummary.email}
            </p>
          </div>

          <div className="p-4 bg-[#F5F0E6] border-2 border-[#222222] space-y-2">
            <h4 className="text-xs font-extrabold text-[#1E1E1E] tracking-wide">
              Core Strengths
            </h4>
            <ul className="space-y-1.5 text-sm text-[#1E1E1E]/85">
              {profile.cvSummary.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 bg-[#F04438] shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-extrabold text-[#1E1E1E] tracking-wide">
              Featured Experience &amp; Projects
            </h4>
            <div className="text-sm text-[#1E1E1E]/85 space-y-1.5">
              <p>
                <strong>{featuredProject.title}</strong> — {featuredProject.roles.join(', ')} (
                {featuredProject.year})
              </p>
              {moreProjects.map((item) => (
                <p key={item.id}>
                  <strong>{item.title}</strong> — {item.category} ({item.year})
                </p>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t-2 border-[#222222]/15 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-[#1E1E1E]/75">
              {downloaded
                ? 'Arya-Randani-CV.txt downloaded to your device.'
                : 'Ready to save a clean copy for offline review.'}
            </p>
            <button
              type="button"
              onClick={handleDownloadFile}
              className="brutal-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1E1E] text-[#FFFDF9] text-sm font-bold hover:bg-[#52FF00] hover:text-[#1E1E1E] cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Downloaded CV</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV File</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
