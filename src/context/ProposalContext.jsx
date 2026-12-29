import { createContext, useContext, useState } from 'react';

const defaultDraft = {
  eventCategory: '',
  eventLocation: '',
  expectedAudience: '',
  eventDuration: '',
  venueType: '',
  requiredServices: [],
  customRequirements: '',
};

const ProposalContext = createContext(null);

// Temporary in-memory React state ONLY — no localStorage, sessionStorage or backend persistence.
export function ProposalProvider({ children }) {
  const [proposalDraft, setProposalDraft] = useState(defaultDraft);

  const updateProposalDraft = (partial) => {
    setProposalDraft((prev) => ({ ...prev, ...partial }));
  };

  const resetProposalDraft = () => {
    setProposalDraft(defaultDraft);
  };

  return (
    <ProposalContext.Provider
      value={{ proposalDraft, updateProposalDraft, resetProposalDraft }}
    >
      {children}
    </ProposalContext.Provider>
  );
}

export function useProposal() {
  const ctx = useContext(ProposalContext);
  if (!ctx) {
    throw new Error('useProposal must be used inside ProposalProvider');
  }
  return ctx;
}
