"use client";

import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import type { Result } from "@/app/espace-client/actions";

const CRASH: Result = { error: "La connexion a échoué. Réessayez." };

export function Feedback({ result }: { result: Result }) {
  return (
    <div aria-live="polite">
      {result.error && <p className="mt-3 border-l-2 border-[#c43c2c] pl-3 text-sm text-[#f4ead0]">{result.error}</p>}
      {result.notice && <p className="mt-3 border-l-2 border-[#e4d7b0] pl-3 text-sm text-[#e4d7b0]">{result.notice}</p>}
    </div>
  );
}

/** Formulaire relié au serveur : bloque les doubles envois et garde la saisie en cas d'erreur. */
export function ActionForm({
  action,
  children,
  className,
  onDone,
}: {
  action: (form: FormData) => Promise<Result>;
  children: ReactNode;
  className?: string;
  onDone?: () => void;
}) {
  const [pending, start] = useTransition();
  const [result, setResult] = useState<Result>({});
  return (
    <form
      onSubmit={(e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form, (e.nativeEvent as SubmitEvent).submitter);
        setResult({});
        start(async () => {
          const answer = (await action(data).catch((error) => {
            // Les redirections de Next.js passent par une erreur : on les laisse agir.
            if (String(error?.digest ?? "").startsWith("NEXT_")) throw error;
            return CRASH;
          })) ?? {};
          setResult(answer);
          if (!answer.error) {
            form.reset();
            onDone?.();
          }
        });
      }}
    >
      <fieldset disabled={pending} className={`min-w-0 ${className ?? ""}`}>
        {children}
      </fieldset>
      <Feedback result={result} />
    </form>
  );
}

/** Bouton relié au serveur, avec une confirmation facultative. */
export function ActionButton({
  action,
  children,
  className,
  confirm,
}: {
  action: () => Promise<Result | void>;
  children: ReactNode;
  className?: string;
  confirm?: string;
}) {
  const [pending, start] = useTransition();
  const [result, setResult] = useState<Result>({});
  return (
    <>
      <button
        type="button"
        disabled={pending}
        className={`${className ?? ""} disabled:opacity-50`}
        onClick={() => {
          if (confirm && !window.confirm(confirm)) return;
          setResult({});
          start(async () => {
            const answer = await action().catch((error) => {
              if (String(error?.digest ?? "").startsWith("NEXT_")) throw error;
              return CRASH;
            });
            setResult(answer ?? {});
          });
        }}
      >
        {children}
      </button>
      {(result.error || result.notice) && <Feedback result={result} />}
    </>
  );
}
