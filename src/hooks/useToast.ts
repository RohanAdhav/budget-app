import { useCallback, useEffect, useRef, useState } from "react";

export interface ToastAction {
  label: string;
  onPress: () => void;
}

export interface ToastState {
  message: string;
  action?: ToastAction;
}

// How long a message stays up. Messages with an action (Undo) stay a bit longer.
const SHORT_MS = 2500;
const WITH_ACTION_MS = 5000;

// One message at a time at the bottom of the screen; a new one replaces the old.
export default function useToast() {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const hide = useCallback(() => {
    clearTimer();
    setToast(null);
  }, []);

  const show = useCallback((message: string, action?: ToastAction) => {
    clearTimer();
    setToast({ message, action });
    timer.current = setTimeout(
      () => setToast(null),
      action ? WITH_ACTION_MS : SHORT_MS,
    );
  }, []);

  // Don't leave a timer running after the app unmounts.
  useEffect(() => clearTimer, []);

  return { toast, show, hide };
}
