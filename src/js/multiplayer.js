/**
 * SEOULMATE Multiplayer Adapter
 * Real multiplayer requires a hosted backend (e.g., Firebase Realtime DB or Supabase).
 * Keep `remotePlayers` empty in local sandbox mode so fake players are never shown as real users.
 */

export class MultiplayerClient {
  constructor() {
    this.connected = false;
    this.roomId = "seoul-seongsu-01";
    this.remotePlayers = [];
    this.onPeersUpdate = null;
  }

  async connect(config = null) {
    // Plug in Firebase / Supabase WebSocket or Realtime subscription here later.
    if (!config || !config.endpointUrl) {
      this.connected = false;
      this.remotePlayers = [];
      if (this.onPeersUpdate) this.onPeersUpdate(this.remotePlayers);
      return {
        connected: false,
        mode: "local-sandbox",
        message: "No multiplayer backend configured yet. Running in local single-player mode."
      };
    }

    // Example placeholder for future backend handshake:
    this.connected = true;
    return { connected: true, mode: "live", roomId: this.roomId };
  }

  sendPosition(x, y, zone, appearance) {
    if (!this.connected) return;
    // Future: publish { x, y, zone, appearance, updatedAt: Date.now() } to room channel.
    void x; void y; void zone; void appearance;
  }

  sendChat(messagePayload) {
    if (!this.connected) return;
    // Future: broadcast verified chat message to room channel.
    void messagePayload;
  }

  disconnect() {
    this.connected = false;
    this.remotePlayers = [];
    if (this.onPeersUpdate) this.onPeersUpdate(this.remotePlayers);
  }
}