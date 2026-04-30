"use client";

import { useEffect, useRef, useState } from "react";
import { validateHabitName } from "@/lib/validators";
import type { Habit } from "@/types/habit";

interface HabitFormProps {
	open: boolean;
	onClose: () => void;
	onSave: (name: string, description: string) => void;
	initialValues?: Pick<Habit, "name" | "description">;
	mode?: "create" | "edit";
}

export default function HabitForm({
	open,
	onClose,
	onSave,
	initialValues,
	mode = "create",
}: HabitFormProps) {
	const [name, setName] = useState(initialValues?.name ?? "");
	const [description, setDescription] = useState(
		initialValues?.description ?? "",
	);
	const [nameError, setNameError] = useState<string | null>(null);
	const nameRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (open) {
			setName(initialValues?.name ?? "");
			setDescription(initialValues?.description ?? "");
			setNameError(null);
			setTimeout(() => nameRef.current?.focus(), 50);
		}
	}, [open, initialValues]);

	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.key === "Escape") onClose();
		}
		if (open) window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);

	function handleSave() {
		const validation = validateHabitName(name);
		if (!validation.valid) {
			setNameError(validation.error);
			return;
		}
		setNameError(null);
		onSave(validation.value, description.trim());
	}

	return (
		<>
			{/* Backdrop */}
			<div
				onClick={onClose}
				aria-hidden="true"
				className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-250 ease-in-out ${
					open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
				}`}
			/>

			{/* Slide-up panel */}
			<div
				role="dialog"
				aria-modal="true"
				aria-label={mode === "create" ? "Create new habit" : "Edit habit"}
				data-testid="habit-form"
				className={`fixed bottom-0 left-0 right-0 z-50 mx-auto w-full max-w-[560px] rounded-t-[20px] border border-b-0 border-(--color-border) bg-(--color-bg) pb-[env(safe-area-inset-bottom,16px)] shadow-[-8px_32px_rgba(0,0,0,0.15)] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] ${
					open ? "translate-y-0" : "translate-y-full"
				}`}
			>
				{/* Handle bar */}
				<div
					className="mx-auto mt-3 h-1 w-9 rounded-full bg-(--color-border-strong)"
					aria-hidden="true"
				/>

				<div className="px-6 pt-5 pb-7">
					{/* Header */}
					<div className="mb-6 flex items-center justify-between">
						<h2 className="font-(--font-display) text-[1.1rem] font-bold text-(--color-text-primary)">
							{mode === "create" ? "New Habit" : "Edit Habit"}
						</h2>
						<button
							type="button"
							onClick={onClose}
							aria-label="Close form"
							className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-(--color-border) bg-(--color-surface) text-(--color-text-muted)"
						>
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								<path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
							</svg>
						</button>
					</div>

					{/* Name field */}
					<div className="mb-4">
						<label htmlFor="habit-name" className="mb-1.5 block text-xs font-medium text-(--color-text-muted)">
							Habit name <span className="text-(--color-accent)">*</span>
						</label>
						<input
							id="habit-name"
							ref={nameRef}
							data-testid="habit-name-input"
							type="text"
							value={name}
							onChange={(e) => {
								setName(e.target.value);
								if (nameError) setNameError(null);
							}}
							placeholder="e.g. Drink Water"
							maxLength={70}
							className={`w-full rounded-lg border bg-(--color-bg) px-3 py-2 text-sm text-(--color-text-primary) placeholder:text-(--color-text-muted) focus:outline-none ${
								nameError ? "border-(--color-accent)" : "border-(--color-border) focus:border-(--color-accent)"
							}`}
						/>
						{nameError && (
							<p className="mt-1 font-(--font-mono) text-[10px] text-(--color-accent)" role="alert">
								{nameError}
							</p>
						)}
					</div>

					{/* Description field */}
					<div className="mb-4">
						<label htmlFor="habit-description" className="mb-1.5 block text-xs font-medium text-(--color-text-muted)">
							Description <span className="text-(--color-text-muted) font-normal">(optional)</span>
						</label>
						<textarea
							id="habit-description"
							data-testid="habit-description-input"
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							placeholder="Why does this habit matter to you?"
							rows={3}
							className="w-full rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-sm text-(--color-text-primary) placeholder:text-(--color-text-muted) focus:border-(--color-accent) focus:outline-none resize-none"
						/>
					</div>

					{/* Frequency field */}
					<div className="mb-7">
						<label htmlFor="habit-frequency" className="mb-1.5 block text-xs font-medium text-(--color-text-muted)">
							Frequency
						</label>
						<div className="relative">
							<select
								id="habit-frequency"
								data-testid="habit-frequency-select"
								defaultValue="daily"
								className="w-full cursor-pointer appearance-none rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-sm text-(--color-text-primary) focus:border-(--color-accent) focus:outline-none"
							>
								<option value="daily">Daily</option>
							</select>
							<div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-(--color-text-muted)">
								<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
									<path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
							</div>
						</div>
					</div>

					{/* Actions */}
					<div className="flex gap-2.5">
						<button
							type="button"
							onClick={onClose}
							className="btn-ghost flex-1 h-10"
						>
							Cancel
						</button>
						<button
							type="button"
							data-testid="habit-save-button"
							onClick={handleSave}
							className="btn-primary flex-[2] h-10"
						>
							{mode === "create" ? "Save Habit" : "Update Habit"}
						</button>
					</div>
				</div>
			</div>
		</>
	);
}
