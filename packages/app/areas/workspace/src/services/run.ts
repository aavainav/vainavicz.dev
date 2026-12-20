import { EventEmitter, IEvent } from "@common/event-emitter";
import { createService, Singleton } from "@shrub/core";

import { IProject } from "../models/project";

export const IRunService = createService<IRunService>("workspace-run-service");

/** Where a run has got to. */
export type RunStatus = "done" | "running";

/** Defines a project's run: what it has printed so far, and whether it has finished. */
export interface IRun {
    /** The lines printed so far. */
    readonly lines: string[];
    /** The id of the project that ran. */
    readonly projectId: string;
    /** Whether the run is still printing or has finished. */
    readonly status: RunStatus;
}

/** Defines the service that runs projects. */
export interface IRunService {
    /** Raised with a run each time it starts, prints a line or finishes. */
    readonly onChanged: IEvent<IRun>;

    /** Gets the project's last run, or `undefined` when it has not run. */
    getRun: (projectId: string) => IRun | undefined;
    /** Runs the project: prints its output a line at a time, then finishes; a run already going starts over. */
    run: (project: IProject) => void;
}

/** How long a run waits between lines, so its output reads as being printed. */
const lineDelay = 120;

@Singleton
export class RunService implements IRunService {
    private readonly changed = new EventEmitter<IRun>("run-changed");
    private readonly runs = new Map<string, IRun>();
    private readonly timers = new Map<string, ReturnType<typeof setInterval>>();

    get onChanged(): IEvent<IRun> { return this.changed.event; }

    getRun(projectId: string): IRun | undefined {
        return this.runs.get(projectId);
    }

    run(project: IProject): void {
        this.stop(project.id);
        this.update({ lines: [], projectId: project.id, status: "running" });

        let printed = 0;
        const timer = setInterval(() => {
            printed++;
            const done = printed >= project.output.length;
            if (done) {
                this.stop(project.id);
            }

            this.update({ lines: project.output.slice(0, printed), projectId: project.id, status: done ? "done" : "running" });
        }, lineDelay);
        this.timers.set(project.id, timer);
    }

    private stop(projectId: string): void {
        clearInterval(this.timers.get(projectId));
        this.timers.delete(projectId);
    }

    private update(run: IRun): void {
        this.runs.set(run.projectId, run);
        void this.changed.emit(run);
    }
}
