"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import SplashScreen from "@/components/shared/SplashScreen";
import { useSession } from "@/lib/useSession";

export default function HomePage() {
	const { session } = useSession();
	const router = useRouter();

	useEffect(() => {
		if (session) {
			router.replace("/dashboard");
		} else {
			router.replace("/login");
		}
	}, [session, router]);

	return <SplashScreen visible={true} />;
}
