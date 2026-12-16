import { useState } from "react";

export default function useDeleteConfirmation(
  deleteTransaction: (id: number) => void,
) {
  const [pendingId, setPendingId] = useState<number | null>(null);

  const ask = (id: number) => setPendingId(id);

  const cancel = () => setPendingId(null);

  const confirm = () => {
    if (pendingId !== null) {
      deleteTransaction(pendingId);
      setPendingId(null);
    }
  };
  return { pendingId, ask, cancel, confirm };
}
