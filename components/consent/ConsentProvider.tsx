"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import CookieBanner from "./CookieBanner";
import {
  clearHubSpotCookies,
  readConsent,
  writeConsent,
  type ConsentChoice,
} from "@/lib/consent/storage";

type ConsentContextValue = {
  consent: ConsentChoice | null;
  open: boolean;
  setOpen: (open: boolean) => void;
  decide: (choice: ConsentChoice) => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

const CONSENT_EVENT = "vs-consent-change";

function subscribeConsent(callback: () => void) {
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(CONSENT_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CONSENT_EVENT, handler);
  };
}

function subscribeHydration() {
  return () => {};
}

export function useConsent() {
  const value = useContext(ConsentContext);
  if (!value) throw new Error("useConsent must be used inside ConsentProvider");
  return value;
}

export default function ConsentProvider({ children }: { children: ReactNode }) {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null);
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const open = preferencesOpen || (hydrated && consent === null);

  const decide = useCallback(
    (choice: ConsentChoice) => {
      const previous = consent;
      writeConsent(choice);
      window.dispatchEvent(new Event(CONSENT_EVENT));
      setPreferencesOpen(false);

      if (choice === "rejected") {
        clearHubSpotCookies();
        if (previous === "accepted") {
          window.location.reload();
        }
      }
    },
    [consent],
  );

  const value = useMemo(
    () => ({ consent, open, setOpen: setPreferencesOpen, decide }),
    [consent, open, decide],
  );

  return (
    <ConsentContext.Provider value={value}>
      {children}
      {open ? (
        <CookieBanner
          onAccept={() => decide("accepted")}
          onReject={() => decide("rejected")}
        />
      ) : null}
    </ConsentContext.Provider>
  );
}
