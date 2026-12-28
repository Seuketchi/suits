// Types for logic.mjs, so register.tsx type-checks under the engine's strict settings.
// The deciding stays in logic.mjs; its own tests hold the behaviour.
import type { ActionLog, CastBoard, Checklist } from '../types'

export const RULES_PATH: string
export const NO_FILE_TEXT: string
export const MAX_SUBJECT: number
export const MAX_STEPS: number
export const MAX_STEP_LENGTH: number
export const MAX_HANDOFFS: number
export const ACTION_LOG_PATH: string
export const MAX_ACTION_ROWS: number
export const HELPER_DENY: string
export const HELPER_TOAST: string
export const HELPER_PROMPT: string
export const EMPTY_CHECKLIST: Checklist
export const EMPTY_CAST: CastBoard

export function unreadableRules(message: string): any
export function canRunAway(pattern: string): boolean
export function parseRules(text: string): any
export function describeInput(call: any): string
export function decide(rules: any, call: any): any
export function searchDirs(start: string): string[]
export function toastFor(decision: any, tool: string): string | undefined
export function warnNotes(decision: any): string[]
export function rulesReport(path: string | undefined, parsed: any): string
export function helperOn(value: string | undefined): boolean
export function charactersFrom(manifestText: string): string[]
export function characterOf(skill: string, characters: string[], pluginName?: string): string | undefined
export function statusFor(character: string | undefined, helper: boolean): string | undefined
export function applyChecklist(current: Checklist, input: any): any
export function checklistCount(list: Checklist): string
export function checklistRows(list: Checklist): { number: number; isDone: boolean; text: string }[]
export function checklistText(checklist: Checklist, notes?: string[]): string
export function paneText(opened: { isPlaced: boolean; reason?: string } | undefined, title?: string): string
export function castEvent(board: CastBoard, event: any, characters: string[]): CastBoard
export function castRows(board: CastBoard): { holder: string; handoffs: string[]; tools: { character: string; tool: string }[] }
export function parseActionLog(text: string | undefined): ActionLog
export function actionLogLines(log: ActionLog): string[]
export function isActionLogPath(path: unknown): boolean
