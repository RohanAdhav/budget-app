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

  const save = () => {
    const parsed = parseAmount(draft);
    if (parsed === null || parsed < 0) return;
    setLimit(roundToCents(parsed));
    close();
  };

  return { limit, setDraft, isEditing, draft, open, close, save };
}
