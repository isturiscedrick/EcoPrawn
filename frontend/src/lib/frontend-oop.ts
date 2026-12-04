export abstract class ImmutableStateModel<TState extends object> {
  protected constructor(protected readonly state: Readonly<TState>) {}

  protected abstract copy(state: TState): ImmutableStateModel<TState>;

  getState(): Readonly<TState> {
    return this.state;
  }

  protected replace(changes: Partial<TState>): ImmutableStateModel<TState> {
    return this.copy({ ...this.state, ...changes });
  }
}
