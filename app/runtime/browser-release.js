// The same browser release is displayed in This Device and advertised to peers.
export const browserVersion = "0.5.6";

// The codec supplies the base profile. Add browser release and Chat metadata
// when preparing presence for a peer, before signing or sending it.
export function browserPresence(encoded, chatFleet) {
  if (!encoded) throw new Error("Could not generate the browser device profile.");
  const profile = JSON.parse(encoded);
  profile.version = browserVersion;
  if (chatFleet) profile.chat_fleet = chatFleet;
  return profile;
}

// MyOwnMesh 0.4.2 also repairs old member logs on restore. The browser's
// verifier already merges by signed content. Keep the result across reloads,
// even if the roster size and roles are unchanged. Never write unverified data.
export async function restoreBrowserFleet(credential, protocol, save) {
  const stored = JSON.stringify(credential.proof);
  // There is no trusted in-memory baseline at startup. Pass the saved proof
  // as incoming only so the verifier also checks each persisted member event.
  const verified = protocol.verify(protocol.network(credential.key), credential.owner, undefined, stored);
  if (!verified) return;
  const state = JSON.parse(verified);
  if (stored !== JSON.stringify(state.proof)) {
    // Use the same revision check and retry path as an incoming roster repair.
    await save({ ...credential, proof: state.proof }, true);
  }
  return state;
}
