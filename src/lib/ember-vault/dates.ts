export function getUnlockCopy(unlockAt: string, now = new Date()) {
  const unlockDate = new Date(unlockAt);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfUnlockDay = new Date(
    unlockDate.getFullYear(),
    unlockDate.getMonth(),
    unlockDate.getDate(),
  ).getTime();
  const days = Math.ceil((startOfUnlockDay - startOfToday) / 86_400_000);

  if (days <= 0) return "Ready to open";
  if (days === 1) return "Opens tomorrow";

  return `Opens in ${days} days`;
}

export function isEmberUnlocked(unlockAt: string, now = new Date()) {
  return new Date(unlockAt).getTime() <= now.getTime();
}

export function getSealDateCopy(sealedAt: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(new Date(sealedAt));
}
