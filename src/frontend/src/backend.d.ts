import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Recipe {
    id: string;
    title: string;
    cookingTips: string;
    isDiabeticFriendly: boolean;
    spiceGuidance: string;
    isLowSpice: boolean;
    cookTime: bigint;
    instructions: Array<string>;
    isBeginnerFriendly: boolean;
    nutritionInfo?: string;
    coverImage?: string;
    isVegetarian: boolean;
    prepTime: bigint;
    category: Category;
    ingredients: Array<Ingredient>;
    isQuick: boolean;
}
export interface Ingredient {
    name: string;
    measurement: string;
}
export enum Category {
    desserts = "desserts",
    fish = "fish",
    meat = "meat",
    rice = "rice",
    snacks = "snacks",
    vegetarian = "vegetarian",
    traditionalDishes = "traditionalDishes"
}
export interface backendInterface {
    addRecipe(recipe: Recipe): Promise<void>;
    getCategories(): Promise<Array<Category>>;
    getRecipeById(id: string): Promise<Recipe | null>;
    getRecipes(limit: bigint, offset: bigint): Promise<Array<Recipe>>;
    searchRecipes(keyword: string, lowSpice: boolean | null, quick: boolean | null, vegetarian: boolean | null, diabeticFriendly: boolean | null, beginnerFriendly: boolean | null): Promise<Array<Recipe>>;
}
