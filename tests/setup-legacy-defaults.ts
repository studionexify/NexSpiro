// Engine unit tests run on the pre-parity process defaults so each one tests a single engine feature with fixed, explicit settings.
// Files that test what the app really ships (core snapshot, printer matrix, orca base) set profileFlags.orcaBase = true themselves.
import { profileFlags } from '../src/profiles/resolve';
profileFlags.orcaBase = false;
