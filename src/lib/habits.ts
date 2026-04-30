import { v4 as uuidv4 } from "uuid";
import type { Habit } from "@/types/habit";
import { STORAGE_KEYS } from "./constants";
import { storageGet, storageSet, storageRemove } from "./storage";

function isValidHabit(h: unknown): h is Habit {
	return (
		typeof h === "object" &&
		h !== null &&
		typeof (h as Habit).id === "string" &&
		typeof (h as Habit).userId === "string" &&
		typeof (h as Habit).name === "string" &&
		Array.isArray((h as Habit).completions)
	);
}

export function getHabits(): Habit[] {
	const habits = storageGet<Habit[]>(STORAGE_KEYS.HABITS);
	if (!Array.isArray(habits)) {
		storageRemove(STORAGE_KEYS.HABITS);
		return [];
	}
	const valid = habits.filter(isValidHabit);
	if (valid.length !== habits.length) {
		saveHabits(valid);
	}
	return valid;
}

export function saveHabits(habits: Habit[]): void {
	storageSet(STORAGE_KEYS.HABITS, habits);
}

export function getHabitsForUser(userId: string): Habit[] {
	return getHabits().filter((h) => h.userId === userId);
}

export function createHabit(
	userId: string,
	name: string,
	description: string,
): Habit {
	const habit: Habit = {
		id: uuidv4(),
		userId,
		name,
		description,
		frequency: "daily",
		createdAt: new Date().toISOString(),
		completions: [],
	};
	const habits = getHabits();
	saveHabits([...habits, habit]);
	return habit;
}

export function updateHabit(
	id: string,
	updates: Pick<Habit, "name" | "description">,
): Habit | null {
	const habits = getHabits();
	const index = habits.findIndex((h) => h.id === id);
	if (index === -1) return null;

	const updated: Habit = {
		...habits[index],
		name: updates.name,
		description: updates.description,
	};

	const next = [...habits];
	next[index] = updated;
	saveHabits(next);
	return updated;
}

export function deleteHabit(id: string): void {
	const habits = getHabits();
	saveHabits(habits.filter((h) => h.id !== id));
}

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
	const completions = Array.from(new Set(habit.completions));
	const idx = completions.indexOf(date);

	const nextCompletions =
		idx === -1 ? [...completions, date] : completions.filter((d) => d !== date);

	return { ...habit, completions: nextCompletions };
}

export function persistHabitCompletion(habit: Habit, date: string): Habit {
	const updated = toggleHabitCompletion(habit, date);
	const habits = getHabits();
	const next = habits.map((h) => (h.id === updated.id ? updated : h));
	saveHabits(next);
	return updated;
}
