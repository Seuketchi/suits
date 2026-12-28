// Types for readonly.mjs, so register.tsx type-checks under the engine's strict settings.
export const ADR: string
export const MAX_COMMAND: number
export function readOnlyCharacter(type: unknown, plugin: unknown): string | undefined
export function denyMessage(name: string, why: string): string
export function checkReadOnly(command: string): any
