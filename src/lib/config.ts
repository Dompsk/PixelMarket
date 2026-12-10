// Product decisions (§16) — confirmed by owner
export const CONFIG = {
  currencyLabel: "Pixx",
  scoreStart: 100,
  deal: {
    confirmWindowMinutes: 30,
    lateGraceMinutes: 5, // 30-35
    latePenalty: -1,
    noConfirmPenalty: -10,
    forfeitureReturnsListingToSeller: true, // ลงขายใหม่
  },
  auction: {
    increments: [15, 30, 60, 120], // minutes
    antiSnipingSeconds: 30,
    antiSnipingExtensionSeconds: 30,
    defaultMinIncrement: 1,
  },
  contact: {
    allowExternal: true, // Discord/Facebook based on consent
    webChat: true,
  },
};
