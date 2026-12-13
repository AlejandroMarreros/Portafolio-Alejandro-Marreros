export function safeLink(value) {
  const s = String(value || "").trim();
  if (!s || Array.from(s).some(char => {
    const code = char.charCodeAt(0);
    return code < 32 || code === 127 || code === 92;
  })) return "#";
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(s)) return s;
  if (/^(?:www\.|github\.com\/|linkedin\.com\/|wa\.me\/)/i.test(s)) return "https://" + s;
  if (/^\/(?![/\\])/.test(s)) return s;
  return "#";
}
export const uid = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const readPath = (root, path) => path.reduce((v,k)=>v?.[k],root);
export function writePath(root,path,value) {
  if (!path.length) return value;
  const [key,...rest]=path;
  const next=Array.isArray(root)?[...root]:{...(root||{})};
  next[key]=writePath(root?.[key],rest,value);
  return next;
}
