import React from "react";

import { Category } from "../models/category";

/** Defines the icon's props. */
export interface ICategoryIconProps {
    /** The category it stands for. */
    readonly category: Category;
}

/** Copies of a shape drawn at the top, turned evenly round the middle. */
function toRound(shape: React.JSX.Element, count: number, turn = 360): React.JSX.Element[] {
    return Array.from({ length: count }, (_, index) => <g key={index} transform={`rotate(${index * turn / count} 20 20)`}>{shape}</g>);
}

/** Each category's icon, on a square of 40: tiles, paths from one point, a ring of dots, rays, and an atom. */
const icons: Readonly<Record<Category, React.ReactNode>> = {
    "dev-tools": toRound(<ellipse cx="20" cy="20" rx="17" ry="7.5" />, 3, 180),
    "events": toRound(<path d="M20 3V13" />, 16),
    "interface": <><path d="M4 4H18V18H4ZM22 4H36V18H22ZM4 22H18V36H4Z" /><path className="category-icon__solid" d="M22 22H36V36H22Z" /></>,
    "routing": <path d="M20 4L3 36M20 4L11 36M20 4V36M20 4L29 36M20 4L37 36" />,
    "startup": toRound(<circle className="category-icon__solid" cx="20" cy="6" r="3.4" />, 8)
};

/** A category's icon, drawn inside another drawing, which places it. */
export const CategoryIcon = ({ category }: ICategoryIconProps): React.JSX.Element => (
    <g className="category-icon">{icons[category]}</g>
);
