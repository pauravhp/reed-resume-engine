const RETIRED_HETZNER_API_ORIGIN = "https://5-78-200-61.nip.io"

export const API_BASE = import.meta.env.VITE_API_URL.replace(
  RETIRED_HETZNER_API_ORIGIN,
  "https://reed.pauravhp.com",
)
