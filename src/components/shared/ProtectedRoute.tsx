"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSession } from "@/lib/useSession";

export default function ProtectedRoute({
	children,
}: {
	children: React.ReactNode;
}) {
	const { session } = useSession();
	const router = useRouter();

	useEffect(() => {
		if (!session) {
			router.replace("/login");
		}
	}, [session, router]);

	if (!session) return null;
	return <>{children}</>;
}
