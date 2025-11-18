import { Context } from '@b9g/crank';
import { effect, state } from './primitives';
Context.prototype.state = state;
Context.prototype.effect = effect;
