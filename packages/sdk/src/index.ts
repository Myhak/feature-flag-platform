export interface FlagSet {
  [key: string]: string;
}

export class FeatureFlagClient {
  private edgeUrl: string;

  constructor(edgeUrl: string) {
    this.edgeUrl = edgeUrl;
  }

  async getFlags(context: { user_id: string; country?: string; device?: string }): Promise<FlagSet> {
    const params = new URLSearchParams(context as any);
    const url = `${this.edgeUrl}?${params.toString()}`;
    const res = await fetch(url);
    return res.json();
  }
}
