import { IPoint } from "../models/drawing";
import { IPlace, IPlanet } from "../models/planet";

import { toRadians, toSteps } from "./numbers";
import { placePoint } from "./planet";
import { toDistance } from "./shapes";

/** How far apart the places along a coast are, in degrees, at most: near enough for it to follow the curve of the Earth. */
const coastStep = 2;

/** A place on the Earth, from its latitude and longitude, and the longitude down the middle of the side facing us, in degrees. */
export function toPlace(latitude: number, longitude: number, middleLongitude: number): IPlace {
    return { latitude: toRadians(latitude), longitude: toRadians(longitude - middleLongitude) };
}

/** The places along one of the world's coastlines, all the way round and back to the first. */
export function toCoast(coastline: ReadonlyArray<number>, middleLongitude: number): ReadonlyArray<IPlace> {
    const corners = toSteps(0, coastline.length - 2, 2).map(index => ({ latitude: coastline[index] / 100, longitude: coastline[index + 1] / 100 }));
    const places = corners.slice(1).flatMap((to, index) => {
        const from = corners[index];
        const count = Math.ceil(Math.hypot(to.latitude - from.latitude, to.longitude - from.longitude) / coastStep);
        return toSteps(1, count, 1).map(step => step / count).map(share =>
            toPlace(from.latitude + (to.latitude - from.latitude) * share, from.longitude + (to.longitude - from.longitude) * share, middleLongitude));
    });
    return [places[places.length - 1], ...places];
}

/** Outlines the land inside a coast, on the side of the Earth facing us; no points if none of it is there. What is on the far side is brought round to the edge. */
export function outlineLand(earth: IPlanet, coast: ReadonlyArray<IPlace>): ReadonlyArray<IPoint> {
    const { center, radius } = earth;
    const points = coast.map(place => placePoint(earth, place));
    if (!points.some(({ isFacing }) => isFacing)) {
        return [];
    }

    return points.map(({ isFacing, x, y }) => {
        const scale = isFacing ? 1 : radius / toDistance(center, { x, y });
        return { x: center.x + scale * (x - center.x), y: center.y + scale * (y - center.y) };
    });
}
