import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/registry/new-york-v4/ui/card";
import { Skeleton } from "@/registry/new-york-v4/ui/skeleton";

const rows = [0, 1];

export function SavingsTargets() {
	return (
		<Card>
			<CardHeader className="gap-2">
				<Skeleton className="h-5 w-36 rounded-md" />
				<div className="flex flex-col gap-1.5">
					<Skeleton className="h-4 w-full max-w-64 rounded-md" />
					<Skeleton className="h-4 w-48 rounded-md" />
				</div>
			</CardHeader>
			<CardContent>
				<div className="flex flex-col gap-3">
					{rows.map((row) => (
						<div
							key={row}
							className="bg-muted flex flex-col gap-3 rounded-xl p-4"
						>
							<Skeleton className="bg-muted-foreground/15 h-3 w-24 rounded-md" />
							<Skeleton className="bg-muted-foreground/15 h-8 w-36 rounded-md" />
							<Skeleton className="bg-muted-foreground/15 h-2 w-full rounded-full" />
							<div className="flex items-center justify-between">
								<Skeleton className="bg-muted-foreground/15 h-3 w-24 rounded-md" />
								<Skeleton className="bg-muted-foreground/15 h-3 w-20 rounded-md" />
							</div>
						</div>
					))}
				</div>
			</CardContent>
			<CardFooter className="justify-center">
				<Skeleton className="h-3 w-56 rounded-md" />
			</CardFooter>
		</Card>
	);
}
