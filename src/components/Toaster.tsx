import { useEffect, useState } from "react";
import { IconCheck } from "./icons";

const EVENT = "rs-toast";

export function toast(message: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: message }));
}

export async function copyText(text: string, message = "Copied to clipboard") {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
  } catch {
    toast("Couldn't copy — " + text);
  }
}

export default function Toaster() {
  const [msg, setMsg] = useState<{ text: string; id: number } | null>(null);

  useEffect(() => {
    let t = 0;
    const onToast = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      setMsg({ text, id: Date.now() });
      window.clearTimeout(t);
      t = window.setTimeout(() => setMsg(null), 2400);
    };
    window.addEventListener(EVENT, onToast);
    return () => {
      window.removeEventListener(EVENT, onToast);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-[280]">
      {msg && (
        <div
          key={msg.id}
          className="toast-in absolute bottom-8 left-1/2 flex items-center gap-2.5 whitespace-nowrap bg-zinc-900 px-4 py-2.5 font-mono text-xs text-white"
        >
          <IconCheck className="h-3.5 w-3.5" />
          {msg.text}
        </div>
      )}
    </div>
  );
}
