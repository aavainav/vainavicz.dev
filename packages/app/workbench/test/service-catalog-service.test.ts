import { createService, IServiceCollection, ServiceMap, Singleton } from "@shrub/core";
import { describe, expect, it } from "vitest";

import { createServices, fake } from "@common/testing";

import { ICatalogEntry, IServiceCatalogService, ServiceCatalogService } from "../src/services";

const IClockService = createService<ClockService>("clock-service");
const ILedgerService = createService<LedgerService>("ledger-service");
const IReportService = createService<ReportService>("report-service");

/** A service the report takes, registered as an instance. */
class ClockService {
}

/** A service the report takes, created from its class. */
@Singleton
class LedgerService {
}

/** A service that takes the ledger, then the clock: not alphabetical, so the catalog naming them in that order shows it keeps the constructor's. */
@Singleton
class ReportService {
    constructor(
        @ILedgerService readonly ledgerService: LedgerService,
        @IClockService readonly clockService: ClockService) {
    }
}

/** A collection holding, after @shrub/core's own services, the catalog, the clock as an instance, the ledger and the report. */
function createCollection(): IServiceCollection {
    return createServices(registration => {
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.registerInstance<ClockService, ClockService>(IClockService, new ClockService());
        registration.register<LedgerService, LedgerService>(ILedgerService, LedgerService);
        registration.register<ReportService, ReportService>(IReportService, ReportService);
    });
}

/** A collection whose own maps are the ones given, as an update to @shrub/core might keep them. */
function createOdd(members: object): IServiceCollection {
    return Object.assign(fake(ServiceMap), members);
}

/** What the catalog says of each service in the collection, by key. */
function readEntries<T>(services: IServiceCollection, read: (entry: ICatalogEntry) => T): Record<string, T> {
    const entries = services.get<IServiceCatalogService>(IServiceCatalogService).getEntries() ?? [];
    return Object.fromEntries(entries.map(entry => [entry.key, read(entry)]));
}

describe("ServiceCatalogService", () => {
    it("lists every service registered, @shrub/core's own first, in the order registered, with how long each lives", () => {
        const entries = createCollection().get<IServiceCatalogService>(IServiceCatalogService).getEntries();

        expect(entries?.map(entry => [entry.key, entry.lifetime])).toEqual([
            ["instantiation-service", "scoped"],
            ["service-collection", "scoped"],
            ["options-service", "singleton"],
            ["workbench-service-catalog-service", "scoped"],
            ["clock-service", "instance"],
            ["ledger-service", "singleton"],
            ["report-service", "singleton"]
        ]);
    });

    it("names the services each one's constructor takes, in the order it takes them", () => {
        expect(readEntries(createCollection(), entry => entry.dependencies)).toEqual({
            "clock-service": [],
            "instantiation-service": [],
            "ledger-service": [],
            "options-service": [],
            "report-service": ["ledger-service", "clock-service"],
            "service-collection": [],
            "workbench-service-catalog-service": ["service-collection"]
        });
    });

    it("says which have been created: an instance as registered, the rest as each is first asked for", () => {
        const services = createCollection();
        expect(readEntries(services, entry => entry.isCreated)).toMatchObject({ "clock-service": true, "ledger-service": false, "report-service": false, "workbench-service-catalog-service": true });

        services.get<ReportService>(IReportService);
        expect(readEntries(services, entry => entry.isCreated)).toMatchObject({ "ledger-service": true, "report-service": true });
    });

    it("answers nothing for what it can't read, as an update to @shrub/core might keep its services", () => {
        const odd = Object.assign(class {}, { __dependencies: { 0: "clock-service" } });

        expect(new ServiceCatalogService(fake(ServiceMap)).getEntries()).toBeUndefined();
        expect(new ServiceCatalogService(createOdd({ instances: new Map(), services: new Map([["odd-service", { scope: "eternal" }]]) })).getEntries()).toBeUndefined();
        expect(new ServiceCatalogService(createOdd({ instances: new Map(), services: new Map([["odd-service", { ctor: odd, scope: "singleton" }]]) })).getEntries()).toBeUndefined();
    });
});
