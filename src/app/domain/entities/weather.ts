export class Weather {
  constructor(
    public readonly city: string,
    public readonly country: string,
    public readonly temperature: number,
    public readonly humidity: number,
    public readonly condition: number,
    public readonly description: string,
    public readonly icon: string,
    public readonly windSpeed: number,
    public readonly updatedAt: Date
  ) { }
}
