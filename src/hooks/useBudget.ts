import { useEffect, useState } from "react";
import { loadBudget, saveBudget } from "../services/storage";
import { parseAmount, roundToCents } from "../utils/money";

export default function useBudget() {
  const [limit, setLimit] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    loadBudget().then((saved) => {
      setLimit(saved);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) saveBudget(limit);
  }, [limit, loaded]);

  const open = () => {
    setDraft(limit > 0 ? String(limit) : "");
    setIsEditing(true);
  };

  const close = () => setIsEditing(false);

  // Returns true when the limit was saved, false when the text was not a valid amount.
  const save = (): boolean => {
    const parsed = parseAmount(draft);
    if (parsed === null || parsed < 0) return false;
    setLimit(roundToCents(parsed));
    close();
    return true;
  };

  return { limit, setDraft, isEditing, draft, open, close, save };
}
