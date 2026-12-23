import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

export const IRecordService = createService<IRecordService>("workspace-record-service");

/** Defines the service a preview page's audit records reach the site through, as a host's server is handed a report's history: it keeps none, and raises each batch for whatever listens. */
export interface IRecordService {
    /** Raised with each batch of records a preview page sends, as it sent them: unchecked, since only what reads a record knows what it reads, and a record sent twice raised twice. */
    readonly onReceived: IEvent<ReadonlyArray<unknown>>;

    /** Hands on a batch of records a preview page sent. */
    receive: (records: ReadonlyArray<unknown>) => void;
}

/** Keeps no records: hands each batch on through `onReceived` as it came. */
@Singleton
export class RecordService implements IRecordService {
    private readonly received = new EventEmitter<ReadonlyArray<unknown>>("records-received");

    get onReceived(): IEvent<ReadonlyArray<unknown>> { return this.received.event; }

    receive(records: ReadonlyArray<unknown>): void {
        void this.received.emit(records);
    }
}
