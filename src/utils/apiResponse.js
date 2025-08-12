export const ok = (data) => ({ ok: true, data });
export const fail = (message = "Error") => ({ ok: false, message });
